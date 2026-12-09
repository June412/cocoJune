/* All comparison images are Unity captures of the authored models. */
(() => {
  'use strict';
  const directory = 'assets/story-tool/';
  const selected = { design: 0, night: 0, timing: 0, loom: 0, fabric: 0 };
  const splits = [50, 50, 50, 50, 50];

  const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const path = name => directory + name + '.webp';
  const image = (name, alt) => `<img src="${path(name)}" alt="${escape(alt)}" loading="lazy" decoding="async">`;
  function zoom(name, caption, group='', index=0) {
    const series=group?` data-image-group="${group}" data-image-index="${index}"`:'';
    return `<button type="button" class="ts-image" data-story-image="${path(name)}"${series} data-caption="${escape(caption)}" aria-label="${escape(caption)}"> ${image(name, caption)}</button>`;
  }
  function buttons(key, words, label) {
    return `<div class="ts-choices" role="group" aria-label="${escape(label)}">${words.map((word, i) =>
      `<button type="button" data-ts-choice="${key}" data-ts-index="${i}" aria-controls="ts-${key}-${i}" aria-pressed="${selected[key] === i}">${escape(word)}</button>`).join('')}</div>`;
  }
  function panel(key, i, content, word) {
    const name = 'View';
    return `<div id="ts-${key}-${i}" class="ts-panel" data-ts-panel="${key}" data-ts-index="${i}" role="region" aria-label="${escape(word || name)}" ${selected[key] === i ? '' : 'hidden'}>${content}</div>`;
  }
  function browseImage(key, index, labels, controls, visual, protectSurface=false) {
    const previous = labels[(index + labels.length - 1) % labels.length];
    const next = labels[(index + 1) % labels.length];
    const arrows = window.AliceBrowse.arrows('Previous'+' · '+previous, 'Next'+' · '+next, controls);
    const current=escape(`${labels[index]} · ${index+1} / ${labels.length}`);
    return `<div class="browse-frame browse-side-rails ts-browse-frame${protectSurface?' ts-browse-gutters':''}" data-ts-browse="${key}" role="group" aria-label="${current}"><div class="browse-slide">${visual}</div>${arrows}</div>`;
  }

  function plateFigure(asset,caption) {
    return `<figure>${zoom(asset,caption)}<figcaption>${escape(caption)}</figcaption></figure>`;
  }
  function fabricBreakdown() {

    const stages=[
      ['shaderBase','Base colour','Base colour follows the curved cloth.'],
      ['shaderWeave','Weave','Crossing yarns introduce a pattern of light and dark.'],
      ['shaderNormal','Relief','Tilting the surface normal gives the yarn edges relief.'],
      ['shaderFinal','Fibre sheen','Fibre sheen softens the highlights while the weave stays visible.']
    ];
    return `<article class="ts-fabric-breakdown" id="fabric-breakdown"><div><h3>Weave shading</h3><p>One swatch under the same light. Switch stages to follow the weave.</p>
      ${buttons('fabric',stages.map(stage=>stage[1]),'Choose a rendering stage')}</div>
      <div id="ts-fabric-views">${stages.map(([key,label,caption],i)=>{
        const asset=window.ALICE_MEDIA.media[key];
        const visual=`<button type="button" class="ts-cloth-crop" data-story-image="${asset.src}" data-image-group="ts-fabric" data-image-index="${i}" data-caption="${caption}" aria-label="View the full Unity capture · ${label}"><img src="${asset.src}" width="${asset.width}" height="${asset.height}" alt="${caption}" loading="lazy"></button>`;
        return panel('fabric', i, `<figure>${browseImage('fabric', i, stages.map(stage=>stage[1]), 'ts-fabric-views', visual)}<figcaption>${caption}</figcaption></figure>`, label);
      }).join('')}</div></article>`;
  }

  function ellipse() {

    return `<article class="ts-ellipse-study" id="ellipse-input"><div><h3>Ellipse input</h3><p>A sustained press is optional. Try drawing from the first marker to the second.</p></div>
      <alice-ellipse-demo><div class="ts-choices" role="group" aria-label="Choose an input method">
      <button type="button" data-ellipse-mode="drag" aria-pressed="true">Hold and drag</button>
      <button type="button" data-ellipse-mode="points" aria-pressed="false">Two clicks</button></div>
      <div class="ts-ellipse-board" role="group" aria-label="Oval gesture diagram">
      <i class="ts-target" aria-hidden="true"></i><i class="ts-drawn" hidden aria-hidden="true"></i>
      <button type="button" data-corner="start" class="ts-corner" aria-label="Set the first corner">1</button>
      <button type="button" data-corner="end" class="ts-corner" aria-label="Set the opposite corner">2</button></div>
      <div class="ts-ellipse-tools"><output aria-live="polite"></output><div><button type="button" data-ellipse-finish hidden>Confirm</button><button type="button" data-ellipse-reset>Clear</button></div></div>
      </alice-ellipse-demo></article>`;
  }

  class EllipseDemo extends HTMLElement {
    connectedCallback() {
      if(this.querySelector('.ts-ellipse-board')) this.setup();
    }
    setup() {

      const board=this.querySelector('.ts-ellipse-board'), shape=this.querySelector('.ts-drawn');
      const finish=this.querySelector('[data-ellipse-finish]'), reset=this.querySelector('[data-ellipse-reset]');
      const output=this.querySelector('output'), modes=[...this.querySelectorAll('[data-ellipse-mode]')];
      const start=this.querySelector('[data-corner=start]'), end=this.querySelector('[data-corner=end]');
      const first=[24,24],second=[76,76];
      let mode='drag', phase='idle', pointer=null;
      const messages={
        idleDrag:'Hold 1, drag to 2 and release.',
        idlePoints:'Choose 1, then 2.',
        start:'First corner set. Choose the opposite corner.',
        ready:'Press Enter or choose Confirm.',
        done:'Oval patch complete.'
      };
      function stage(next) {
        phase=next;
        board.dataset.phase=phase;
        shape.hidden=phase==='idle' || phase==='start';
        finish.hidden=mode!=='points';
        finish.disabled=phase!=='ready';
        reset.disabled=phase==='idle';
        start.setAttribute('aria-pressed',String(phase!=='idle'));
        end.setAttribute('aria-pressed',String(phase==='ready'||phase==='done'));
        output.textContent=messages[phase==='idle'?(mode==='drag'?'idleDrag':'idlePoints'):phase] || '';
      }
      function draw(x,y) {
        shape.style.left=Math.min(first[0],x)+'%';
        shape.style.top=Math.min(first[1],y)+'%';
        shape.style.width=Math.abs(first[0]-x)+'%';
        shape.style.height=Math.abs(first[1]-y)+'%';
      }
      function release() {
        if(pointer!==null && board.hasPointerCapture(pointer)) board.releasePointerCapture(pointer);
        pointer=null;
      }
      modes.forEach(button=>button.onclick=()=>{
        release(); mode=button.dataset.ellipseMode;
        modes.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
        stage('idle');
      });
      function locate(event) {
        const r=board.getBoundingClientRect();
        return [Math.max(0,Math.min(100,(event.clientX-r.left)*100/r.width)), Math.max(0,Math.min(100,(event.clientY-r.top)*100/r.height))];
      }
      start.onpointerdown=event=>{
        if(mode!=='drag'||!event.isPrimary||event.button!==0)return;
        pointer=event.pointerId;
        board.setPointerCapture(pointer);
        draw(...first); stage('dragging');
        output.textContent=messages.idleDrag;
      };
      board.onpointermove=event=>{if(pointer===event.pointerId)draw(...locate(event));};
      board.onpointerup=event=>{
        if(pointer!==event.pointerId)return;
        const [x,y]=locate(event);
        release();
        if(Math.abs(x-first[0])<3 || Math.abs(y-first[1])<3) {stage('idle');return;}
        // Match the guide exactly when released on its second marker.
        const bounds=end.getBoundingClientRect();
        const onEnd=event.clientX>=bounds.left && event.clientX<=bounds.right && event.clientY>=bounds.top && event.clientY<=bounds.bottom;
        draw(...(onEnd?second:[x,y]));stage('done');
      };
      board.onpointercancel=()=>{release();stage('idle');};
      board.onclick=event=>{
        const button=event.target.closest('[data-corner]');
        if(!button || (mode==='drag'&&event.detail!==0))return;
        if(button===start)stage('start');
        else if(phase==='start'||phase==='ready'){draw(...second);stage(mode==='drag'?'done':'ready');}
      };
      this.onkeydown=event=>{
        if(event.key==='Escape'){event.preventDefault();release();stage('idle');}
        if(event.key==='Backspace'&&mode==='points'&&phase==='ready'){event.preventDefault();stage('start');end.focus();}
        if(event.key==='Enter'&&mode==='points'&&phase==='ready'&&board.contains(event.target)){event.preventDefault();stage('done');}
      };
      finish.onclick=()=>{if(phase==='ready'){stage('done');reset.focus();}};
      reset.onclick=()=>{release();stage('idle');start.focus();};
      stage('idle');
    }
  }
  customElements.define('alice-ellipse-demo',EllipseDemo);

  function cushionRoute(sketch) {

    const groups=[
      ['Building the cushion', [
        ['blank-cushion','Import the mesh'], ['set-scale','Set its size'],
        ['woven-swatch','Weave the base'], ['felt-patch','Lay the felt']
      ]],
      ['Stitching and export', [
        ['embroidered-sprig','Stitch the sprig'], ['bound-edge','Finish both edges'],
        ['save-layers','Save the layers'], ['export-sheet','Export the prop']
      ]]
    ];
    return `<nav class="ts-route" aria-label="Cushion making steps">${groups.map(([title,steps],group)=>{
      const asset=window.ALICE_MEDIA.media[group?'cushionComplete':'cushionPatch'];
      const links=steps.map(([icon,label],i)=>`<li><a href="#cushion-step-${group*4+i+1}">${sketch(icon)}${label}</a></li>`).join('');
      return `<div><h3>${title}</h3><div class="ts-route-phase"><button type="button" class="ts-image" data-story-image="${asset.src}" data-caption="${escape(title)}" aria-label="${escape('Enlarge'+' · '+title)}"><img loading="lazy" width="${asset.width}" height="${asset.height}" src="${asset.thumb||asset.src}" alt="${escape(title)}"></button><ol start="${group*4+1}">${links}</ol></div></div>`;
    }).join('')}</nav>`;
  }
  function construction() {

    const gestures=[
      ['Freeform patch','Release to sew along the freehand edge.',[
        ['gesture-trace','Trace while holding'],['gesture-close','Approach the start'],['gesture-release','Release to sew']]],
      ['Loop snapping','Pause at the start for 0.7 s to snap the loop to a circle.',[
        ['circle-draw','Draw the loop'],['circle-hold','Hold to snap'],['circle-release','Release the circle']]],
      ['Straight edging','Hold Shift to snap the line in 45° steps.',[
        ['line-draw','Drag freely'],['line-constrain','Hold Shift'],['line-release','Commit the binding']]],
      ['Shared seam','Edges within 0.8 mm share a seam. Separate the patches to restore both edges.',[
        ['seam-approach','2 mm apart'],['seam-shared','A shared seam'],['seam-apart','6 mm apart']]]
    ];
    return gestures.map(([title,copy,steps])=>designItem(title,copy,
      `<div class="ts-filmstrip">${steps.map(([asset,caption])=>plateFigure(asset,caption)).join('')}</div>`)).join('');
  }

  function designItem(title, copy, visual, id='') {
    return `<li class="ts-design-item"${id ? ` id="${id}"` : ''}><h3>${title}</h3><p>${copy}</p>${visual}</li>`;
  }

  function reuse() {

    return designItem('Motif reuse',
      'Rotate the 15-layer motif −12°, scale it to 0.83× and project it onto a second cushion. Each layer stays editable.',
      `<div class="ts-filmstrip">${plateFigure('motif-source','Original motif')}${plateFigure('motif-reused','Second cushion')}</div>`);
  }

  function wipe(i, v) {

    const visual=`<div class="ts-wipe"><div class="ts-wipe-image ts-after">${image(v.after,v.alt2)}</div><div class="ts-wipe-image ts-before">${image(v.before,v.alt1)}</div><i aria-hidden="true"></i>
          <input type="range" min="0" max="100" value="${splits[i]}" aria-label="${escape('Drag the comparison divider'+' · '+v.tab)}"></div>`;
    const captureStyle = v.ratio ? `; --capture-ratio:${v.ratio}; --capture-width:${v.width}` : '';
    return `<div class="ts-comparison" style="--ts-split:${splits[i]}%${captureStyle}" data-ts-diff="${i}">
        ${visual}
        <div class="ts-wipe-labels">${[[v.before,v.a,v.alt1],[v.after,v.b,v.alt2]].map(([src,label,alt],j)=>`<button type="button" data-story-image="${path(src)}" data-image-group="ts-wipe-${i}" data-image-index="${j}" data-caption="${escape(alt)}" aria-label="${escape('Enlarge'+' · '+label)}">${label} <span aria-hidden="true">↗</span></button>`).join('')}</div></div>`;
  }

  function design(sketch) {

    const items = [
      {
        tab: 'Move the felt',
        title: 'Patch attachments',
        body: 'Seven layers travel 12 mm with the felt. The outer binding’s 96 points stay put.',
        ratio: '1486 / 1300', width: '436px',
        before: 'felt-before', after: 'felt-after', a: 'Original position', b: '12 mm left',
        alt1: 'Botanical cushion before moving the felt', alt2: 'Same view after the felt and leaves move left, with the outer binding in its original position'
      },
      {
        tab: 'Lift a bead',
        title: 'Bead movement',
        body: 'Raise the middle bead 3 mm. The thread follows through its opening, with both ends fixed.',
        ratio: '1550 / 794', width: '740px',
        before:'bead-before', after:'bead-after', a:'Straight strand', b:'Middle bead raised 3 mm',
        alt1:'Three green beads threaded in a straight line',alt2:'The thread angles upwards to pass through the raised middle bead'
      },
      {
        tab:'Change stitch detail',
        title:'Stitch detail',
        body:'One 15-stitch path. Close-up uses 87,236 vertices, the editor 11,928 and the game 3,240.',
        ratio: '630 / 350', width: '630px',
        before:'stitch-near',after:'stitch-game',a:'Three plies',b:'Game mesh',
        alt1:'Twisted orange plies at the crossing of two stitches',alt2:'Smooth tubular yarn follows the same stitch path'
      }
    ];
    const comparison=(i,id='')=>designItem(items[i].title,items[i].body,wipe(i, items[i]),id);
    return `<ol class="ts-design-list" id="development" role="list">
      ${construction()}${comparison(1,'ts-design-1')}${comparison(0,'editing-sewn-piece')}${reuse()}${comparison(2,'ts-design-2')}
      <li class="ts-design-item ts-pattern-study" id="case-pattern"><h3>Colour charts</h3>${pattern(sketch)}</li>
    </ol>
    <div class="ts-iterations"><div><h4>Drag preview</h4><p>The outline moves during a drag. Adjacent seams rebuild on release.</p></div><div><h4>Mesh reuse</h4><p>Reusing meshes after a colour edit cut save time for a 26-layer piece from 8.63 s to 0.51 s.</p></div></div>`;
  }

  function trial() {

    const parts = [
      { short:'Sails', pos:[26,45], img:'crossing-sails', title:'Cut the sails separately', body:'Move or reshape one sail independently of the other.' },
      { short:'Stars', pos:[76,19], img:'crossing-stars', title:'Repeat the stars across the linen', body:'The repeating stars stay on the linen when a sail moves.' },
      { short:'Portholes', pos:[64,64], img:'crossing-portholes', title:'Thread four pearl portholes', body:'Attach the strand to the hull and all four portholes travel with it.' }
    ];
    const checkpoints = [
      ['crossing-blank','Import the blank','Two meshes, two material slots.'],
      ['crossing-linen','Lay the linen','Sea-blue base.'],
      ['crossing-trace','Trace the hull','Hold → trace → release.'],
      ['crossing-sails','Cut the sails','Gold and coral layers.'],
      ['crossing-stitches','Stitch the water','One mast, two waves.'],
      ['crossing-stars','Repeat the stars','24 × 24 tile, 68 mm repeat.'],
      ['crossing-portholes','Thread the portholes','9 mm pearls, 26 mm apart.'],
      ['crossing-layers','Reopen the scene','Seven editable craft layers.']
    ];
    return `<div class="sequence-spread crossing-study"><section class="ts-session"><div><h3 data-project-icon="night-moon">Night Crossing</h3><p>A classmate who uses Unity designed a cushion with a sailboat under a starry sky. She saved and reopened the scene, then moved one sail on its own.</p>
      <h4>Changes to the tutorial</h4><ul><li>Check both material slots first.</li><li>Demonstrate hold, trace and release.</li></ul></div>${plateFigure('crossing-session','The Night Crossing cushion test session')}</section>
      <section class="ts-trial-process"><h3>Night Crossing workflow</h3><p>These eight views were reconstructed in Unity after the session, following the classmate’s design and sequence.</p>
       <ol class="illustrated-steps" role="list">${checkpoints.map(([asset,name,copy])=>`<li>${zoom(asset,name)}<div><h4>${name}</h4><p>${copy}</p></div></li>`).join('')}</ol></section>
      <section class="ts-night" aria-label="Explore the cushion by craft">
        <div class="ts-night-hero"><div class="ts-night-figure" role="group" aria-label="Choose a part of the cushion">
          ${image('crossing-reopened','A low red hull, two sails and four pearl portholes on a field of blue-green linen and stars')}
          ${parts.map((v,i)=>`<button type="button" class="ts-pin" style="--x:${v.pos[0]}%;--y:${v.pos[1]}%" data-ts-choice="night" data-ts-index="${i}" aria-controls="ts-night-${i}" aria-pressed="${i===selected.night}">${v.short}</button>`).join('')}
        </div></div>
        <div class="ts-night-details" id="ts-night-details">${parts.map((v,i)=>panel('night', i, `<h3>${v.title}</h3><p>${v.body}</p>${browseImage('night', i, parts.map(part=>part.short), 'ts-night-details', zoom(v.img,v.title,'ts-night',i))}`, v.title)).join('')}</div></section></div>
      `;
  }

  function resultsComparison() {

    const rows=[
      ['Adobe Substance 3D Painter','A paint path on a 3D mesh','Move path points to reshape strokes.','https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/painting/path-tools/path'],
      ['CLO','A topstitch on a 2D pattern','Adjust spacing and thickness, export texture or OBJ.','https://support.clo3d.com/hc/en-us/articles/115002752908-Edit-Topstitch'],
      ['Stitch Meshes','Stitch types on garment faces','Relax connected yarn curves into shape.','https://www.cs.cornell.edu/projects/stitchmeshes/'],
      ['Textile Studio','Colour cells on a Unity prop','One loop or bead per cell. Move a bead and the thread follows.']
    ];
    return `<article class="ts-research"><h3>Editable parameters</h3><table><thead><tr>${['Tool','Starting point','Editable result'].map(l=>`<th scope="col">${l}</th>`).join('')}</tr></thead><tbody>${rows.map(([tool,start,edit,url])=>`<tr><th scope="row">${url?`<a href="${url}">${tool}</a>`:tool}</th><td>${start}</td><td>${edit}</td></tr>`).join('')}</tbody></table></article>`;
  }

  function beadResults(resultPhoto) {

    const metrics=[
      {name:'Drag frame (median)',unit:'ms', left:'49.97', right:'12.46', note:'Median drag time fell by 37.51 ms. Strands remain selectable.'},
      {name:'Drag frame (95th percentile)',unit:'ms',left:'71.99',right:'46.22',note:'The 95th percentile includes rendering and GPU wait time.'},
      {name:'First sync',unit:'ms',left:'32.89',right:'48.04',note:'Preparing the batches cost 15.15 ms upfront. Later drags reuse them.'},
      {name:'Renderers',unit:'',left:'1,001',right:'6',note:'Six renderers draw the preview. Each strand stays editable.'}
    ];
    const readings='Rendering 1,000 beads';
    return `<div class="ts-results">
       <div class="result-images result-beads">
       ${resultPhoto('assets/results/benchmark-board.webp',800,252,'Timing test board · 5 rows of 200','Five coloured rows across the Unity board contain 1,000 beads in total.')}
       ${resultPhoto(path('bead-edges'),1000,800,'Separate outline test · 24 beads','Coloured beads in the outline test approach and overlap.')}</div>
       <div class="result-table" role="region" aria-label="${readings}" tabindex="0"><table class="ts-readings"><caption><span data-project-icon="thread-bead">${readings}</span></caption><thead><tr><th scope="col">Measure</th><th scope="col">Individual</th><th scope="col">Batched</th></tr></thead><tbody>${metrics.map((v,i)=>`<tr><th scope="row"><button type="button" data-ts-choice="timing" data-ts-index="${i}" aria-controls="ts-timing-${i}" aria-pressed="${selected.timing===i}">${v.name}</button></th><td>${v.left} ${v.unit}</td><td>${v.right} ${v.unit}</td></tr>`).join('')}</tbody></table></div>
       ${metrics.map((v,i)=>{const nums=[v.left,v.right].map(n=>Number(n.replaceAll(',','')));return panel('timing', i, `<div class="ts-metric"><h4>${v.name}</h4>${['Individual','Batched'].map((label,j)=>`<div class="ts-bar"><span>${label}</span><div aria-hidden="true"><i style="width:${Math.max(.5,100*nums[j]/Math.max(...nums))}%"></i></div><b>${[v.left,v.right][j]}${v.unit?' '+v.unit:''}</b></div>`).join('')}<p>${v.note}</p></div>`, v.name)}).join('')}
       <p class="result-note">In the 24-bead outline test, nine of ten views matched pixel for pixel. In the remaining distant view, 0.0275% of pixels differed by more than three levels in any RGB channel.</p></div>`;
  }

  function results() {

    return `<div class="ts-results">${resultsComparison()}
       <section class="ts-review"><h3>Prop validation</h3><p class="ts-copy">The cloth cover kept its elastic and 15 backstitched title paths. Five stitch guides replaced the storage pages for players at the repair desk.</p>
       <div class="ts-book">${[['book-early','The original needle case'],['book-revised','The revised stitch handbook'],['book-on-desk','Open the stitch guide at the desk']].map(([k,c])=>`<figure>${zoom(k,c)}<figcaption>${c}</figcaption></figure>`).join('')}</div></section></div>`;
  }

  // One index per cell, transcribed from the two original Unity colour charts.
  const loomCharts = {
    strawberry: {
      palette: [
        ["#c95b8d", "Ground"],
        ["#b61d35", "Fruit"],
        ["#225b2c", "Leaves"],
        ["#f2cc39", "Seeds"]
      ],
      rows: [
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000220000000000000000",
        "0000000000000000220000000000000000",
        "0000000000002222222222000000000000",
        "0000000000222222222222220000000000",
        "0000000001122211222211221000000000",
        "0000000011121111121111211100000000",
        "0000000111111111111111111110000000",
        "0000000111311111111111311110000000",
        "0000000111111111111111111110000000",
        "0000000111111111311111111110000000",
        "0000000011111111111111111100000000",
        "0000000011131111111113111100000000",
        "0000000001111111111111111000000000",
        "0000000001111111111111111000000000",
        "0000000000111111131111110000000000",
        "0000000000011111111111100000000000",
        "0000000000001113111111000000000000",
        "0000000000000111111110000000000000",
        "0000000000000011111100000000000000",
        "0000000000000001111000000000000000",
        "0000000000000000110000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000",
        "0000000000000000000000000000000000"
      ]
    },
    sheep: {
      palette: [
        ["#101077", "Navy"],
        ["#ffffff", "White"],
        ["#bdbfbb", "Grey"],
        ["#078319", "Green"],
        ["#f65cb2", "Pink"],
        ["#940e13", "Red"],
        ["#f9d929", "Yellow"],
        ["#090d09", "Black"]
      ],
      rows: [
        "00000000000000000000000000000000000000000000000000000000000000",
        "00000000000000000000000000000000000000000000000000000000000000",
        "00100010001000100010001000100010001000100010001000100010001000",
        "01010101010101010101010101010101010101010101010101010101010100",
        "00100010001000100010001000100010001000100010001000100010001000",
        "00001000100010001000100010001000100010001000100010001000100000",
        "00100000000000000000000000000000000000000000000000000000001000",
        "01010000000430000011111000000000000011111000000000300000010100",
        "00100000304643001111111110000000001111111110000304000300001000",
        "00001030003400015111111151000000015111111151000046430000100000",
        "00100003400030155111111151000000015111111155100004304030001000",
        "01010004640000011117111100004000000111171111000030046400010100",
        "00100000430300000111115100046400000151111100000003032000001000",
        "00001003000000000111111000004300000011111100000000000300100000",
        "00100030000000011111110000000344000001111111000000000000001000",
        "01010000000000111111200000400046400002111111100000000000010100",
        "00100000001111111111220004640004000022111111111110000000001000",
        "00001000021111111111120000400003003021111111111112000000100000",
        "00100000211111111111220330300003033022111111111111200000001000",
        "01010002211111111111200003303303300002111111111111220000010100",
        "00100022211111111111200000330033000002111111111111222000001000",
        "00001020211111221112200000030030000002211111111111202000100000",
        "00100020211222001110220030030030030022011100222111202000001000",
        "01010000212220000110220003303303300022011000022212200000010100",
        "00100000222220000110022000030030000220011000002222200000001000",
        "00001003220220000110022000030030000220011000002202230000100000",
        "00100033220222000111022200000000002220111000022202233000001000",
        "01010000020022000011000000000000000000110000022002000000010100",
        "00100000000000000000000000000000000000000000000000000000001000",
        "00001000000010001000100010001000100010001000100010001000100000",
        "00100010001000100010001000100010001000100010001000100010001000",
        "01010101010101010101010101010101010101010101010101010101010100",
        "00100010001000100010001000100010001000100010001000100010001000",
        "00000000000000000000000000000000000000000000000000000000000000",
        "00000000000000000000000000000000000000000000000000000000000000"
      ]
    },
  };

  function pattern(sketch) {

    const crafts=[
      {key:'strawberry',title:'Strawberry knit',element:'Seven points form one V-shaped loop.',source:'knit-cells',detail:'knit-detail',result:'strawberry-finished',label:'Knitted loop'},
      {key:'sheep',title:'Sheep beadwork',element:'Each glass bead has an opening for the thread.',source:'bead-cells',detail:'bead-detail',result:'sheep-finished',label:'Bead opening'}
    ];
    const labels=crafts.map(c=>c.title);
    return `<div class="ts-loom" id="ts-loom-patterns">
      <p class="ts-loom-intro">Pick a cell to identify its yarn or bead, then isolate that colour across the pattern.</p>
      ${buttons('loom',labels,'Choose a pattern')}
      ${crafts.map((craft,i)=>{
        const chart=loomCharts[craft.key];
        const cell='Cells';
        const detailComparison=wipe(3+i, {
          before:craft.source, after:craft.detail, a:cell, b:craft.label, tab:craft.title,
          alt1:craft.title+' · '+cell, alt2:craft.title+' · '+craft.label
        });
        const units=[['sample-cell', 'Sample the cell'], ['map-cloth','Project onto cloth'], [craft.key==='strawberry'?'knit-loop':'thread-bead',craft.label]];
        const route=`<ol class="ts-unit-flow">${units.map(([icon,label])=>`<li>${sketch(icon)}<span>${label}</span></li>`).join('')}</ol>`;
        const canvas=`<div class="ts-chart-frame"><canvas tabindex="0" role="group" aria-label="Inspect cells using the arrow keys · ${craft.title}"></canvas></div>`;
        return panel('loom', i, `
          ${route}<div class="ts-chart-study">
          <alice-loom-chart data-chart="${craft.key}">
            ${browseImage('loom', i, labels, 'ts-loom-patterns', canvas, true)}
            <div class="ts-colour-keys" role="group" aria-label="Select a pattern colour">${chart.palette.map(([rgb,en],index)=>`<button type="button" data-tone="${index}" style="--tone:${rgb}" aria-label="${en}" title="${en}" aria-pressed="false"><i></i></button>`).join('')}</div>
            <label class="ts-isolate"><input type="checkbox"> Isolate this colour</label>
            <output class="loom-cell-reading" aria-live="polite" aria-atomic="true"></output>
          </alice-loom-chart>
          <div class="ts-chart-build"><div class="ts-chart-pictures">
            ${detailComparison}${plateFigure(craft.result,craft.title)}
          </div><p>${craft.element} ${i?'62 × 35 cells make 2,170 beads at 4.9 mm pitch on both axes. Each ring has 16 segments around its opening and 12 around its cross-section.':'34 × 42 cells make 1,428 stitches at a pitch of 4.9 mm across and 4.85 mm vertically. Each loop reaches into the next row to interlock the Vs.'}</p>
          <section class="loom-build-notes"><h4>How a cell becomes geometry</h4><ol>
            <li>Sample the centre of the cell, round each RGB channel to 16 levels and skip cells at or below 10% opacity.</li>
            <li>Measure from the chart centre, counting rows from the bottom. Cast along the model depth axis to find the cloth, then lift the element along the surface normal.</li>
            <li>Group up to 180 same-colour cells per mesh. The strawberry’s 1,428 stitches fit in 11 meshes. An edit rebuilds the pattern. If a point misses the cloth, the previous pattern stays in place.</li>
          </ol></section>
          </div></div>`, craft.title);
      }).join('')}</div>`;
  }

  class LoomChart extends HTMLElement {
    connectedCallback() {
      queueMicrotask(()=>{ if(this.isConnected && !this.events && this.querySelector('canvas')) this.bindChart(); });
    }
    bindChart() {
      this.events=new AbortController();
      const on=(target,event,handler)=>target.addEventListener(event,handler,{signal:this.events.signal});
      const {rows,palette}=loomCharts[this.dataset.chart];
      const canvas=this.querySelector('canvas');
      const ctx=canvas.getContext('2d');
      const isolation=this.querySelector('input');
      const keys=[...this.querySelectorAll('[data-tone]')];
      const width=rows[0].length,height=rows.length,cell=12;
      canvas.width=width*cell;
      canvas.height=height*cell;
      const isKnit=this.dataset.chart==='strawberry';

      const reading=this.querySelector('.loom-cell-reading');
      let col=isKnit?10:Math.floor(width/2),row=isKnit?height-28:Math.floor(height/2);
      function draw() {
        const tone=Number(rows[row][col]);
        ctx.fillStyle='#f1f1e9';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        for(let y=0;y<height;y++){
          for(let x=0;x<width;x++){
            const part=Number(rows[y][x]);
            if(isolation.checked && part!==tone)continue;
            ctx.fillStyle=palette[part][0];
            ctx.fillRect(x*cell,y*cell,cell,cell);
          }
        }
        const x=col*cell,y=row*cell;
        ctx.strokeStyle='#162b21';ctx.lineWidth=3;ctx.strokeRect(x+.5,y+.5,cell-1,cell-1);
        ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.strokeRect(x+2.5,y+2.5,cell-5,cell-5);
        keys.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===tone)));
        const column=col+1, bottomRow=height-row;
        const mm=(number)=>Number(number.toFixed(3)).toString();
        const xMm=mm((column-(width+1)/2)*4.9);
        const yMm=mm((bottomRow-(height+1)/2)*(isKnit?4.85:4.9));
        reading.textContent=(`Column ${column}, row ${bottomRow}`) +
          ` · ${palette[tone][1]} · X ${xMm} mm · Y ${yMm} mm`;
      }
      on(canvas,'click',event=>{
        const rect=canvas.getBoundingClientRect();
        col=Math.min(width-1,Math.max(0,Math.floor((event.clientX-rect.left)*width/rect.width)));
        row=Math.min(height-1,Math.max(0,Math.floor((event.clientY-rect.top)*height/rect.height)));
        draw();
      });
      on(canvas,'keydown',event=>{
        const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
        if(!delta)return;
        event.preventDefault();
        col=Math.max(0,Math.min(width-1,col+delta[0]));
        row=Math.max(0,Math.min(height-1,row+delta[1]));
        draw();
      });
      keys.forEach((button,i)=>on(button,'click',()=>{
        row=rows.findIndex(line=>line.includes(String(i)));
        col=rows[row].indexOf(String(i));
        draw();
      }));
      on(isolation,'change',draw);
      draw();
    }
    disconnectedCallback(){this.events?.abort();this.events=null;}
  }
  customElements.define('alice-loom-chart',LoomChart);

  function featuredWorks() {

    const labels=['Starting surface','Layout','Finishing','Result'];
    const works=[
      ['landscape','Yarn landscape',[
        '180 × 260 mm flat canvas.','22 piping strands, 0.75 mm wide.','Pom-poms, loops, knots and beads.','Pale stream between raised banks.']],
      ['organiser','Tool organiser',[
        'Panel with two hanging sleeves.','Folded pockets, 6.3 mm stitch spacing.','4.7 mm blanket-stitch width.','Tools within reach at the desk.']],
      ['mat','Work mat',[
        'Softly folded linen.','Crossed bands with couching.','Tufts and four rows at 15 mm pitch.','A red border frames the work area.']]
    ];
    return `<div class="ts-showcase"><div class="ts-showcase-head" aria-hidden="true">${labels.map(x=>`<span>${x}</span>`).join('')}</div>${works.map(([prefix,name,notes])=>`<article><header><h3>${name}</h3></header><div class="ts-work-phases">${['surface','layout','finish','result'].map((phase,i)=>`<figure>${zoom(prefix+'-'+phase,name+' · '+labels[i])}<figcaption><b>${labels[i]}</b>${notes[i]}</figcaption></figure>`).join('')}</div></article>`).join('')}</div>`;
  }

  function selectView(key, index) {
    selected[key] = index;
    document.querySelectorAll('[data-ts-choice="'+key+'"]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.tsIndex)===index)));
    document.querySelectorAll('[data-ts-panel="'+key+'"]').forEach(el=>{el.hidden=Number(el.dataset.tsIndex)!==index;});
  }
  function browseFrom(control, direction) {
    const frame = control.closest('[data-ts-browse]');
    const key = frame?.dataset.tsBrowse || control.dataset.tsChoice;
    const choices = document.querySelectorAll('[data-ts-choice="'+key+'"]');
    const index = (selected[key] + direction + choices.length) % choices.length;
    selectView(key,index);
    const panel = document.getElementById('ts-'+key+'-'+index);
    const focus = frame ? panel.querySelector('[data-browse-step="'+direction+'"]') : choices[index];
    focus.focus({preventScroll:true});
  }

  document.addEventListener('click', event => {
    const arrow=event.target.closest('[data-ts-browse] .browse-arrow');
    if (arrow) {
      browseFrom(arrow,Number(arrow.dataset.browseStep));
      return;
    }
    const stepLink = event.target.closest('.ts-route a');
    if (stepLink && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      window.AliceSequences?.reveal(document.getElementById(stepLink.hash.slice(1)));
    }
    const choice = event.target.closest('[data-ts-choice]');
    if (!choice) return;
    selectView(choice.dataset.tsChoice,Number(choice.dataset.tsIndex));
  });
  document.addEventListener('keydown', event => {
    if (event.key!=='ArrowLeft' && event.key!=='ArrowRight') return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const control=event.target.closest('[data-ts-browse] .browse-arrow, [data-ts-choice]');
    if (!control || (control.dataset.tsChoice && !document.querySelector('[data-ts-browse="'+control.dataset.tsChoice+'"]'))) return;
    event.preventDefault();
    browseFrom(control,event.key==='ArrowRight'?1:-1);
  });
  document.addEventListener('input', event => {
    const group = event.target.closest('[data-ts-diff]');
    if (!group || event.target.type !== 'range') return;
    splits[Number(group.dataset.tsDiff)] = Number(event.target.value);
    group.style.setProperty('--ts-split',event.target.value+'%');
  });
  window.AliceToolStory = { ellipse, fabricBreakdown, cushionRoute, design, trial, results, beadResults, pattern, featuredWorks };
})();
