/* Unity captures document the projects. Small hand-drawn icons identify the steps. */
(() => {
'use strict';
const D=window.ALICE_MEDIA, M=D.media, W=D.works;
const page=document.body.dataset.page;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const title=w=>w.title;
const desc=w=>w.description;
const category=w=>w.category;
const work=id=>W.find(w=>w.id===id);
const sketch=(name,directory='../../illustrations/project-sketches')=>`<img class="project-sketch" src="${directory}/${name}.png" width="48" height="48" alt="" loading="lazy" decoding="async">`;
function img(a,alt,cls='',lazy=true) {
    const maxSide = Math.max(a.width,a.height);
    const thumbWidth = Math.round(720 * a.width / maxSide);
    const sources = lazy && a.thumb && a.thumb !== a.src && maxSide > 720
        ? ` srcset="${a.thumb} ${thumbWidth}w, ${a.src} ${a.width}w" sizes="auto, (max-width: 720px) 90vw, 680px"` : '';
    return `<img src="${a.src}"${sources} ${lazy?'loading="lazy"':'fetchpriority="high"'} decoding="async" width="${a.width}" height="${a.height}" alt="${esc(alt)}" class="${cls}">`;
}
const photo=(key,caption,cl='')=>`<figure class="${cl}"><button class="image-button" data-image="${key}" aria-label="${esc('Enlarge: '+caption)}">${img(M[key],caption)}</button><figcaption class="caption">${caption}<span>↗</span></figcaption></figure>`;
const href=(p,hash='')=>`${p}.html${hash?'#'+hash:''}`;
function overviewFacts(format, period, role, tools) {
  return `<dl class="overview-facts"><div><dt>Format</dt><dd>${format}</dd></div>
    <div><dt>Period</dt><dd>${period}</dd></div>
    <div><dt>My role</dt><dd>${role}</dd></div>
    <div><dt>Tools</dt><dd>${tools}</dd></div></dl>`;
}

function projectResources(relatedPage, icon, label) {
    return `<nav class="project-resources" aria-labelledby="project-resources-title">
        <h3 id="project-resources-title">Project resources</h3>
        <div class="project-resource-links">
            <a class="project-resource-link" data-project-icon="${icon}" href="${href(relatedPage)}"><span>${label}</span></a>
        </div>
    </nav>`;
}

function section(id, en, suben, body) {
    return `<section id="${id}" data-thread-chapter class="section chapter-start" aria-labelledby="${id}-title"><header class="section-head">
        <h2 class="chapter-name" id="${id}-title">${en}</h2></header>
        <div class="section-body">${suben?`<div class="prose"><p>${suben}</p></div>`:''}${body}</div></section>`;
}
const compare=(a, b, en)=>`<figure class="study"><div class="compare" style="--split:50%">${img(M[b],en+' · '+'After')}<div class="compare-top">${img(M[a],en+' · '+'Before')}</div><span class="compare-line"></span><span class="compare-handle">↔</span><span class="compare-label before">Before</span><span class="compare-label after">After</span><input type="range" min="0" max="100" value="50" aria-label="${esc('Compare: '+en)}"></div><figcaption class="caption">${en}<span>Drag to compare</span></figcaption></figure>`;
const sectionOrder = page === 'game'
    ? ['overview','arrival','play','doll','mechanics','accessibility','demo','project-results']
    : ['overview','workflow','cushion','cases','works','bridge','trial','results','project-results'];
const legacyViews = {design:'overview', interaction:'play', technology:'doll', guide:'workflow', archive:'trial'};
const projectName = page === 'game' ? 'Alice' : 'Textile Studio';
let unmountThread;

function mountView() {
    const url = new URL(location.href);
    const oldView = url.searchParams.get('view');
    if (oldView || url.hash.startsWith('#view-')) {
        if (!url.hash || url.hash.startsWith('#view-')) url.hash = legacyViews[url.hash.slice(6) || oldView] || 'overview';
        url.searchParams.delete('view');
        try { history.replaceState(history.state, '', url); } catch { /* File URLs can still open the project. */ }
    }
    const source = document.createElement('template');
    source.innerHTML = page === 'game' ? game() : toolkit();
    const sections = new Map([...source.content.children].map(node => [node.id, node]));
    unmountThread?.();
    document.title = projectName + ' — Junyan He';
    document.getElementById('app').innerHTML = shell();
    const main = document.getElementById('main');
    main.append(...sectionOrder.map(id => sections.get(id)));
    if (page === 'game') {
        main.querySelectorAll('.opening-media video, #demo video').forEach(film =>
            window.AliceAdmissions.addOpeningCaptions(film, page));
    } else {
        // The technical art film already contains its English labels.
        bindTextileFilm(main.querySelector('.opening-media'));
    }
    main.dispatchEvent(new Event('portfolio-view-mounted', { bubbles: true }));
    unmountThread = window.ProjectThread.mount(document.querySelector('.thread-host'), main);
}

function resultSection(title, context, body) {
    return `<section id="project-results" data-thread-chapter class="case-results" aria-labelledby="results-heading">
        <h2 id="results-heading">${title}</h2><p class="result-context">${context}</p>${body}</section>`;
}

function resultPhoto(src, width, height, caption, alt) {
    return `<figure class="result-figure"><button type="button" class="image-button" data-story-image="${src}" data-caption="${esc(alt)}" aria-label="${esc('Enlarge'+' · '+caption)}">
        ${img({src,width,height},alt)}</button><figcaption><strong>${caption}</strong></figcaption></figure>`;
}

function keyboardResults() {
    const caption = 'Keyboard results in both commissions';
    const actions = [
        ['Cancel a pending stitch', 'Stays at 3 stitches'],
        ['Confirm entry, then exit', 'Advances from 3 to 4'],
        ['Open feedback, then return', 'Keeps the fourth stitch']
    ];
    return resultSection('Keyboard repair test',
        'Using only the keyboard, I checked when a stitch counts and whether it survives a trip to the feedback screen.',
        `<div class="result-images">
        ${resultPhoto('assets/results/alice-button-eye.webp',1280,720,'Alice’s button eye · 3/8 stitches','Alice’s button-eye repair screen shows three of eight stitches complete.')}
        ${resultPhoto('assets/results/panda-ear-seam.webp',1280,720,'Panda’s ear seam · 4/6 stitches','The panda’s ear seam shows four of six stitches complete.')}</div>
        <div class="result-table" role="region" aria-label="${caption}" tabindex="0"><table>
        <caption>${caption}</caption><thead><tr><th scope="col">Action</th><th scope="col">Observed count</th></tr></thead>
        <tbody>${actions.map(([action,count])=>`<tr><th scope="row">${action}</th><td>${count}</td></tr>`).join('')}</tbody></table></div>`);
}

function shell(){return `<div class="thread-layout">
    <div class="thread-host" data-project="${page === 'game' ? 'alice' : 'textile-toolkit'}"></div>
    <div class="reader-column thread-copy"><main class="main" id="main" tabindex="-1"></main></div>
</div><dialog class="lightbox" aria-labelledby="dialog-title"><div class="dialog-bar"><span id="dialog-kind"></span><div class="image-tools" role="group" aria-label="Image zoom"><button type="button" data-inspect="out" aria-label="Zoom out">−</button><output data-zoom-level aria-live="off">100%</output><button type="button" data-inspect="in" aria-label="Zoom in">+</button><button type="button" data-inspect="fit">Fit</button></div><button autofocus class="dialog-close" aria-label="Close">×</button></div><div class="dialog-layout"><div class="dialog-view browse-frame browse-side-rails"><div class="inspection-stage browse-slide" tabindex="0" role="group" aria-label="Inspect image details"><img id="dialog-image" alt="" draggable="false"></div><button type="button" class="dialog-arrow dialog-prev browse-arrow browse-prev" aria-controls="dialog-image" aria-label="Previous image"></button><button type="button" class="dialog-arrow dialog-next browse-arrow browse-next" aria-controls="dialog-image" aria-label="Next image"></button></div><div class="dialog-info"><h2 id="dialog-title"></h2><p id="dialog-description"></p><p id="dialog-provenance"></p><div class="view-count" id="dialog-count" aria-live="polite" aria-atomic="true"></div><div class="dialog-thumbs"></div><a class="text-link" id="dialog-original" target="_blank" rel="noopener">Open full image ↗</a></div></div></dialog>`;}

const para=(en)=>`<p>${en}</p>`;
const wfig=(id, en, index=0)=>{const w=work(id);return `<figure><button class="image-button" data-work="${id}" aria-label="${esc(en)}">${img(w.images[index]||w.images[0],en)}</button><figcaption class="caption">${en}</figcaption></figure>`};
const pair=(a,b)=>`<div class="figure-pair">${a}${b}</div>`;
// Both plates keep their original registration while the divider reveals the left plate.
function captureWipe(before, after, leftLabel, rightLabel, ratio) {
    const label = 'Compare' + ' · ' + leftLabel + ' / ' + rightLabel;
    return `<figure class="capture-comparison"><div class="capture-wipe" style="--capture-ratio:${ratio};--split:50%">
        <div class="capture-after">${after}</div><div class="capture-before">${before}</div>
        <span class="capture-divider" aria-hidden="true"><b>↔</b></span>
        <input type="range" min="0" max="100" value="50" aria-label="${esc(label)}">
        </div><figcaption><span>${esc(leftLabel)}</span><span>${esc(rightLabel)}</span></figcaption></figure>`;
}
function cheekComparison() {
    const left = 'Before stuffing', right = 'After four tufts';
    const detail = (state,label,eyeY) => `<img src="assets/story-game/eye-${state}.webp" width="456" height="291" alt="${esc(label)}" loading="lazy" decoding="async"><svg viewBox="213 86 171 109" aria-hidden="true"><g class="cheek-pointer"><path d="M290 ${eyeY-2} 313 104h43"/><circle cx="285" cy="${eyeY}" r="5.5"/></g></svg>`;
    return `<div class="cheek-study"><h4>Cloth beside the eye</h4>
        ${captureWipe(detail('before',left,125),detail('after',right,121),left,right,'171/109')}
        ${para('The circle marks the edge of the tear in the same camera view. Four tufts lift the cloth beside the eye.')}</div>`;
}
function gameSound(file, en) {
    const label = esc(en);
    return `<audio-waveform data-label="${label}"><audio controls preload="none" aria-label="${label}" src="assets/story-game/${file}.m4a"></audio></audio-waveform>`;
}
const passage=(id, en, text, visual='')=>`<article class="case-study" id="${id}"><h3>${en}</h3><div class="prose">${text}</div>${visual}</article>`;
const commissionStep=(en, text, visual)=>`<article class="process-row"><div class="prose"><h4>${en}</h4>${text}</div>${visual}</article>`;
const craftRow=(en, text, controls, result)=>`<article class="process-row craft-step"><div class="prose"><h3>${en}</h3>${text}</div><div class="craft-evidence">${controls}${result}</div></article>`;
const table=(heads,rows)=>`<div class="table-scroll"><table class="content-table"><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>i?`<td>${v}</td>`:`<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const textileFilm = 'assets/admissions/textile-20261214';
const textileChapters = [
    [0, 'Surface stitches'],
    [25, 'Motif transfer'],
    [43, 'Textile shaders'],
    [60, 'Patchwork'],
    [75, 'Pixel loom'],
    [93, 'Viewport performance'],
    [105, 'Unity export']
];

function textilePlayer() {
    const chapters = textileChapters.map(([seconds, title]) => {
        const time = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
        return `<button type="button" data-film-seek="${seconds}">
            <img src="${textileFilm}/cue-${seconds}.webp" alt="" width="192" height="108" loading="lazy">
            <span><time datetime="PT${seconds}S">${time}</time> ${title}</span></button>`;
    }).join('');
    return `<figure class="opening-media chapter-film">
        <video width="1920" height="1080" controls muted playsinline preload="none" poster="${textileFilm}/poster.webp" aria-label="Textile Studio technical art demo">
            <source src="${textileFilm}/studio-1080.mp4" media="(min-width: 761px)" type="video/mp4">
            <source src="${textileFilm}/studio-720.mp4" type="video/mp4">
            <a href="${textileFilm}/studio-1080.mp4">Textile Studio technical art demo</a>
        </video>
        <div class="alice-video-cues" role="group" aria-label="Jump to a chapter in the technical art demo">${chapters}</div>
        <figcaption>Technical art demo · 2:00 · Silent with English captions</figcaption>
    </figure>`;
}

function bindTextileFilm(figure) {
    const video = figure.querySelector('video');
    const buttons = [...figure.querySelectorAll('[data-film-seek]')];
    let pending = null;
    let current;
    function highlight() {
        const time = pending ?? video.currentTime;
        const active = buttons.reduce((last, button) => Number(button.dataset.filmSeek) <= time ? button : last);
        if (active === current) return;
        current?.removeAttribute('aria-current');
        active?.setAttribute('aria-current', 'time');
        current = active;
    }
    video.addEventListener('loadedmetadata', () => {
        if (pending !== null) video.currentTime = pending;
        pending = null;
    });
    video.addEventListener('timeupdate', highlight);
    buttons.forEach(button => button.addEventListener('click', () => {
        const time = Number(button.dataset.filmSeek);
        if (video.readyState >= HTMLMediaElement.HAVE_METADATA) video.currentTime = time;
        else pending = time;
        highlight();
        video.play().catch(() => { video.controls = true; });
        video.scrollIntoView({block: 'nearest'});
    }));
}

function openingMedia(kind, artwork) {
    const clip = 'assets/admissions/' + kind + '-overview';
    const label = projectName + ' project film';
    const player = kind === 'textile' ? textilePlayer() :
        `<figure class="opening-media"><video width="1280" height="720" controls playsinline preload="none" poster="${clip}.webp" aria-label="${label}"><source src="${clip}.mp4" type="video/mp4"><a href="${clip}.mp4">${label}</a></video></figure>`;
    return `<div class="project-title-row"><h1 lang="en">${projectName}</h1><img src="../../illustrations/${artwork}.webp" width="152" height="152" alt=""></div>
        ${player}`;
}

function cushionWorkflow() {
    const steps = [
        ['model',1,'Set up the model','Import a working copy and select a mesh region.'],
        ['fabric',3,'Build the fabric','Choose a fabric and set its weave scale and direction.'],
        ['applique',4,'Cut an appliqué','Trace a closed patch and give it its own fabric.'],
        ['embroidery',5,'Embroider the motif','Draw the stem and leaves. Set the thread size and stitch spacing.'],
        ['edge',6,'Finish the edge','Bind both edges, then use Layers to revise individual seams.'],
        ['export',8,'Save and export','Save an editable Look and export the result as a Unity package, OBJ or PNG.']
    ];
    return `<nav class="portfolio-stages" aria-label="From a blank mesh to a game prop"><h3>From blank mesh to game prop</h3><ol>${steps.map(([image,step,title,note]) =>
        `<li><a href="#cushion-step-${step}"><img src="assets/portfolio/workflow-${image}.webp" width="656" height="195" loading="lazy" alt=""><strong>${title}</strong></a><p>${note}</p></li>`
    ).join('')}</ol></nav>`;
}

function gameDemo() {
    const frames = [
        'The parcel arrives','Inspect Panda’s ear','Open the ladder-stitch guide',
        'Choose a thread colour','Prepare the stuffing','Refit the original crown',
        'Inspect the mended Alice','Read the repair checklist','Secure the cheek sequin',
        'Inspect the torn cheek','Return to the work mat','Hang the open sign'
    ];
    const videoLabel = 'Alice and Little King Panda gameplay';
    return `<portfolio-demo-gallery lang="en" heading="external">${frames.map((label,i) => {
        const src = 'assets/portfolio/game-demo-' + String(i+1).padStart(2,'0') + '.webp';
        return `<figure slot="frame"><button type="button" class="image-button" data-story-image="${src}" data-caption="${esc(label)}" data-image-group="game-demo" data-image-index="${i}" aria-label="${esc('Enlarge'+' · '+label)}"><img src="${src}" width="856" height="482" loading="lazy" decoding="async" alt="${esc(label)}"></button><figcaption>${label}</figcaption></figure>`;
      }).join('')}
      <figure slot="video"><div><video controls playsinline preload="none" width="1280" height="720" poster="assets/admissions/alice-overview.webp" aria-label="${videoLabel}"><source src="assets/admissions/alice-overview.mp4" type="video/mp4"><a href="assets/admissions/alice-overview.mp4">${videoLabel}</a></video></div><figcaption>${videoLabel}</figcaption></figure>
      </portfolio-demo-gallery>${window.AliceAdmissions.download()}`;
}

function toolkit(){return `
<header id="overview" data-thread-chapter data-thread-start class="project-opening">${openingMedia('textile','textile-toolkit-line-v3')}<div class="hero-intro opening-copy"><h2 class="project-overview-title">Overview</h2>
<p class="lead">I built a Unity workbench that lets prop artists sew directly on a mesh. Stitches follow the fabric as it changes shape. In the film, I transfer an embroidered leaf from a cushion to a tote, turn a pixel pattern into yarn and beads, and export the cushion to a clean URP project.</p>
${overviewFacts('Textile authoring tool · Unity','Mar 2026 — Jul 2026','Technical art, tool design and graphics programming','Unity URP · HLSL · ShaderLab · C#')}
</div><div class="project-resource-pair">
<p class="project-connection">${`I started with Alice, the doll I sewed by hand. Could a Unity prop keep the feel of handmade cloth? I designed the workbench, textile materials and geometry, then used <a href="#bridge">five finished pieces</a> as props in Alice.`}</p>
${projectResources('game','alice-game','Explore the Alice game')}
</div>

</header>

${section('workflow', 'Workbench', '', `
${window.AliceWorkbenchGuide.render()}
${cushionWorkflow()}
<section class="project-notes" id="workbench-notes"><h3>Stitch paths</h3>
<ol class="ts-path-flow">
<li><b class="sketched-label">${sketch('set-scale')}Set the scale</b><span>Import a working copy and set its size in millimetres.</span></li>
<li><b class="sketched-label">${sketch('cloth-region')}Choose the cloth</b><span>Choose a material region or select individual faces.</span></li>
<li><b class="sketched-label">${sketch('stitch-path')}Draw on the surface</b><span>Release a freehand stroke, or press Enter to finish a point path.</span></li></ol>
${window.AliceToolStory.ellipse()}
</section>
`)}

${section('cushion', 'Cushion study', '', (() => {
    function capture(name, width, height, en, fullKey) {
        const caption = en;
        const source = 'assets/story-tool/botanical-'+name+'.webp';
        const full = fullKey ? M[fullKey].src : source;
        return `<figure class="botanical-capture"><button class="image-button" data-story-image="${full}" data-caption="${esc(caption)}" aria-label="${esc('Enlarge image'+' · '+caption)}">${img({src:source,width,height},caption)}</button><figcaption class="caption">${caption}<span aria-hidden="true">↗</span></figcaption></figure>`;
    }
    return `
${window.AliceToolStory.cushionRoute(sketch)}
${craftRow('Import the blank cushion', para('Open Tools › Textile Studio. Drop the model into Model asset, name it and import a working copy. Before applying fabric, check that each submesh has a material slot.'), capture('import', 656, 189, 'Model asset and name.'), capture('input', 1440, 1125, 'Original cushion mesh.'))}
${craftRow('Set the physical size', para('Set the height to 280 mm. Enable Keep stitch and trim size.'), capture('scale', 659, 242, 'Height 280 mm.', 'uiImportDetail'), capture('undyed', 862, 748, '320 × 280 × 65 mm.'))}
${craftRow('Weave the base fabric', para('Apply a medium sage weave to the front region.'), capture('weave', 642, 555, '2.5 mm weave · 0° · 0.42 mm relief.'), photo('cushionBase','The green weave follows the curve of the cushion.'))}
${craftRow('Lay the oval felt patch', para('Drag between opposite corners to draw an ellipse. Choose cream wool felt.'), capture('patch', 642, 352, '156 × 194 mm · 1.4 mm thick · 0.6 mm weave.', 'uiPatchDetail'), photo('cushionPatch','The cream oval defines the area for the sprig.'))}
${craftRow('Stitch the stem and five leaves', para('Draw the stem with cord piping and the five leaves with satin fill. Attach all six to the felt.'), capture('satin', 640, 383, 'Centre leaf · 0.6 mm spacing · 0.54 mm yarn · 58°.', 'uiLeafDetail'), photo('cushionEmbroidery','Each satin leaf is a separate layer with its own thread direction.'))}
<figure class="ts-gesture-film"><video controls playsinline preload="none" width="950" height="680" data-poster="assets/story-tool/botanical-leaf-gesture.webp" aria-describedby="leaf-gesture-caption"><source src="assets/story-tool/botanical-leaf-gesture.mp4" type="video/mp4"><a href="assets/story-tool/botanical-leaf-gesture.mp4">Play the embroidery clip</a></video>
<figcaption id="leaf-gesture-caption">Trace a leaf and release to create a satin-stitch layer. Workbench recording at 3× speed.</figcaption></figure>
${craftRow('Finish the felt and cushion edges', para('Blanket-stitch the felt, then bind the cushion edge with a fabric strip.'), capture('edging', 656, 275, '4.5 mm stitch spacing · outer binding 4.5 × 1 mm.'), photo('cushionComplete','Blanket stitches surround the cream felt while a green band finishes the cushion itself.'))}
${pair(photo('cushionEdgeDetail','The stitches cross from the felt edge onto the weave.'),photo('cushionBindingDetail','The binding follows the rounded outside corner.'))}
${craftRow('Save the editable work', para('Save the scene and an editable Look.')+
    `<p id="cushion-attachments">Nine editable layers reopen. Seven follow the felt.</p>`, capture('save', 644, 316, 'Scene and Look controls.'), capture('layers', 594, 734, 'Nine layers after reopening.'))}
${craftRow('Export and reopen the cushion', para('Export the cushion as a Unity package and reopen its static prefab to check the finish.'), capture('formats', 650, 483, 'Unity package, OBJ or PNG.'), photo('cushionExport','The exported static prefab reopened with its leaves, felt and both finished edges.'))}
<section id="delivery" class="tool-substudy"><h3>Asset export</h3>
<div class="ts-export-images">
${photo('uiExportDetail','Editable scene in the workbench.')}
${photo('cushionExport','Static cushion reloaded from the package.')}</div>
${table(['Goal','Format','Saved content'],[
['Resume sewing','Scene','Control points, stitches, layers and attachments.'],
['Reuse on another surface','Motif / Look','Motif projects the pattern. Look restores mapped materials.'],
['Use in a game','Unity package','Static prefab, meshes, materials, textures and shaders.'],
['Share geometry','OBJ + MTL','Mesh and base colours.'],
['Show the finished piece','PNG','Optional transparency, 1200–4096 px.']])}
<article id="export-implementation" class="ts-pack-flow"><h3>Unity package</h3><ol class="ts-path-flow">
<li><b class="sketched-label">${sketch('clone-mesh')}Clone the mesh</b></li><li><b class="sketched-label">${sketch('group-assets')}Collect dependencies</b></li><li><b class="sketched-label">${sketch('reopen-check')}Reopen and verify</b></li></ol></article>
</section>
`;
})())}

${section('cases', 'Detail design', '', `
${window.AliceToolStory.design(sketch)}
<div class="ts-craft-samples">
${passage('case-stitches', 'Surface stitches and filled embroidery', para('Backstitch traces the houses. Stitch spacing sets the gaps and yarn diameter sets the line weight.'), pair(wfig('reference-1', 'Blue cotton: backstitch follows the house outlines across the fabric.'),photo('threadAfter','Thread detail: three-ply construction and fine surface fibres.')))}
${passage('case-patches', 'Patchwork, shared seams and attached layers', para('Six appliqués share one shirt. Each has its own thickness. Neighbouring patches can share a seam.'), pair(wfig('reference-2', 'Six washing-line patches on the shirt.'),wfig('edging', 'Edging sampler: comparing edge crossings, loops and connections.')))}
${passage('case-accessories', 'Buttons, sequins and continuous beadwork', para('The library has 22 button designs. Thread passes through two or four holes; a bead strand follows one editable path.'), pair(wfig('craft-10', 'Sample card: physical holes, accessory surfaces and securing threads.'),wfig('motif-0', 'Bead wreath: a path-based array with continuous thread.')))}

${passage('case-yarn', 'Yarn volume and parametric ribbons', para('Click for a tuft or drag to plant a row. Draw each bow tail separately. Rosettes use 3–16 loops.'), pair(wfig('craft-8', 'Yarn valley: clustered and path-based yarn structures.'),wfig('ribbon-0', 'Satin bow: editable loops and tails; open to inspect the oblique view.')))}</div>
<section id="materials" class="tool-substudy"><h3 data-project-icon="woven-swatch">Fabric materials</h3>
<p class="ts-copy">Use the arrows to change fabrics. Drag the sphere to inspect the weave and sheen.</p>
<div class="material-layout"><div><div class="material-view material-nav browse-frame browse-side-rails"><div class="material-stage browse-slide" id="material-stage"></div>
    ${window.AliceBrowse.arrows('Previous fabric', 'Next fabric','material-stage')}
    </div><h3 class="material-name" aria-live="polite" aria-atomic="true"><span id="material-name"></span> <span class="material-position"></span></h3></div><div><div class="material-buttons" aria-label="Material samples">${D.materials.map((m,i)=>`<button class="material-btn" data-material="${i}" aria-pressed="${i===0}">${img({...m.image,src:m.image.thumb},materialNames[i])}${materialNames[i]}</button>`).join('')}</div></div></div>
${window.AliceToolStory.fabricBreakdown()}
<div class="fold-study"><div><h4>Cloth folds</h4><p>Slide the divider to follow the stitches and trims across the fold.</p></div>
${compare('wrinkleBefore', 'wrinkleAfter', 'The patch and stitches follow the crease. Rigid trims rotate with the surface.')}</div>
</section>
`)}

${section('works', 'Gallery', '', `
${window.AliceToolStory.featuredWorks()}
<h3 class="ts-catalogue-title">Catalogue of works and studies</h3>
<p class="ts-catalogue-note">The 48 entries include six reference reconstructions, five workshop props and eleven fabric studies on existing game meshes. Each entry credits its source.</p>
<div class="works-catalogue">
<div class="gallery-toolbar"><div class="filter-row" aria-label="Work categories"><button class="filter" data-filter="all" aria-pressed="true">All</button>${[...new Set(W.map(w=>w.category))].map(c=>`<button class="filter" data-filter="${esc(c)}" aria-pressed="false">${esc(category(W.find(w=>w.category===c)))}</button>`).join('')}</div><div class="search-row"><input type="search" id="work-search" placeholder="Search works or crafts" aria-label="Search works"><span class="gallery-count" aria-live="polite"></span></div></div><div class="gallery" id="work-gallery"></div><nav class="gallery-pager" aria-label="Catalogue pages"></nav></div>
`)}

${section('trial', 'User testing', '', window.AliceToolStory.trial())}

${section('results', 'Tool comparison and validation', '', window.AliceToolStory.results())}

${section('bridge', 'Game props', '', `
${window.AliceWorkshopProps.render('toolkit')}
<p class="prop-more"><a class="text-link" href="#work-gamecraft-1">Character textile study · Alice</a></p>
`)}
${resultSection('Bead performance test',
    'I compared individual and batched rendering for 1,000 beads in a 900 × 650 Unity Editor preview. After four warm-ups, I timed 20 drag updates. The table shows the original run. In the separate run shown at 1:33 in the film, batching reduced median drag time from 65.67 to 7.41 ms.',
    window.AliceToolStory.beadResults(resultPhoto))}
`}

function game(){
const story = window.AliceGameStory.createStory(sketch, captureWipe, gameSound);
const workshop = workshopAtmosphere();
const points=(...items)=>`<ul class="mending-points">${items.map((label)=>`<li>${label}</li>`).join('')}</ul>`;
return `
<header id="overview" data-thread-chapter data-thread-start class="project-opening">${openingMedia('alice','alice-line-v7')}<div class="hero-intro opening-copy"><h2 class="project-overview-title">Overview</h2><p class="lead">A repair game inspired by Alice, the doll I sewed by hand. Two commissions share one work mat.</p>
${overviewFacts('Toy repair game · Unity','Jun 2026 — Sep 2026','Game development, repair mechanics and audio interaction','Unity · C# · Blender · HLSL')}
</div>
<div class="project-resource-pair">
<div>
${para('I developed the game and designed its repair mechanics and audio interactions. Both commissions start with one question: which details of a much-loved toy should a repair preserve?')}
${window.AliceWorkshopProps.overview()}
</div>
${projectResources('toolkit','textile-studio','Explore Textile Studio')}
</div>
<div class="overview-exhibits">
${story.overview(`<div class="craft-origins">${photo('alicePhysical','Hand-sewn Alice')}${photo('aliceCurrent','Game model')}</div>`)}
${window.AliceDollOrbit.gallery()}
${story.props()}</div></header>

${section('arrival', 'Gameplay <small>The two commissions</small>', '', `
${story.arrival()}
<section class="section commission-case" id="alice" aria-labelledby="alice-title"><h3 id="alice-title">1. Mina’s doll, Alice</h3>
<div class="section-body">
${story.route('alice')}
${commissionStep("1. Pack the cheek", points("Add four tufts of cotton.","Press gently until the cheeks match."), photo("fill100","Cheek after packing"))}
${commissionStep("2. Close the tear", points("Enter and exit through one fold.","Alternate sides for six ladder stitches."), photo("aliceSew","Needle placement along the fold"))}
${commissionStep("3. Tie off the seam", points("Cut a working tail and pull into the blue tension band.","Hold, release, knot and trim."), photo("aliceTension","The tension band while pulling"))}
${commissionStep("4. Fit a new eye", points("Choose a button and place it on the cheek.","Open the handbook to its hole pattern."), story.figure("button-tin", "The button tin"))}
${commissionStep("5. Sew on the button", points("Sew each pair four times. A four-hole button takes two pairs.","Knot the thread and gently tug."), photo("aliceButton","Secured four-hole button"))}
${commissionStep("6. Send Alice home", points("Alice sits up and waves once the repair passes its check.","Pack the doll, seal the box and send her home."), photo("aliceComplete","Alice after repair"))}
${photo('aliceSend','Ready for dispatch')}
</div></section>
<section class="section commission-case" id="panda" aria-labelledby="panda-title"><h3 id="panda-title">2. The bakery’s Little King Panda</h3>
<div class="section-body">
${story.route('panda')}
${commissionStep("1. Recover the loops", points("Secure the live loops with two markers.","Align the hook and recover six rows. A miss repeats one row."), photo("pandaLoops","Hook at the edge of the ear"))}
${commissionStep("2. Close the ear", points("Add three tufts and press twice.","Close with six ladder stitches. Tension, knot and hide the tail."), photo("pandaEar","The ear seam"))}
${commissionStep("3. Anchor the crown", points("Align the hem. Pass through the crown, then the head fabric.","Make four loops and secure both sides."), photo("pandaCrown","The crown hem"))}
${commissionStep("4. Secure the sequin", points("Lay the sequin flat. Pierce the centre and return just outside the rim.","Secure with three stitches and bury the knot."), story.figure("cheek-sequin", "Centre-to-rim stitch"))}
${commissionStep("5. Test three repairs", points("Tug the ear, crown and cheek sequin in turn.","When all three hold, Panda wiggles its ears."), story.figure("return-check", "Testing the sequin"))}
${commissionStep("6. Return to the bakery", points("The parcel is ready once all three repairs pass their tug checks.","Close and seal the parcel."), story.figure("bakery-parcel", "The return parcel"))}
</div></section>
${story.transfer()}`)}

${section('play', 'Gameplay <small>Tools and stitches</small>', '', `
${story.preparation(repairMethod(mechanics[2],2))}
<div class="repair-methods">${[0,1,3].map(i=>repairMethod(mechanics[i],i)).join('')}${story.tieOff()}</div>
${story.finishing(repairMethod(mechanics[4],4))}
`)}

${section('doll', 'Technical design', '', story.technical(cheekComparison(),workshop.comparison))}
${section('mechanics', 'Feedback', '', story.feedback(workshop.recording))}
${section('accessibility', 'Accessibility', '', story.accessibility(
    captureWipe(
        img(M.clothEntry,'Entry pending'),img(M.clothExit,'Exit confirms the stitch'),
        'Entry pending','Exit confirms the stitch',M.clothEntry.width+'/'+M.clothEntry.height),
    photo('accessibility','Comfort settings for both commissions')
))}
${section('demo', 'Game demo', '', gameDemo())}
${keyboardResults()}
`}

const materialNames=['Fine cotton','Coarse linen','Jersey','Rib knit','Bulky yarn','Felt','Short pile','Satin','Alice body','Alice binding','Game hair','Golden hair'];
const mechanics=[
    {id:'stitch',sketch:'ladder-entry',foley:'needle',still:'aliceSew',name:'Sew the tear',actions:['Enter','Exit','Cross sides'],sound:'A prick on entry, then the thread sliding through.'},
    {id:'tension',sketch:'return-check',foley:'scissors',still:'aliceTension',name:'Draw the seam closed',actions:['Pull slowly','Hold in blue','Release'],sound:'A snip, then a short slide as the thread settles.'},
    {id:'fill',sketch:'fill-cheek',foley:'packing',still:'aliceFill',name:'Pack the cheek',actions:['Take a tuft','Fill','Press'],sound:'A tap on the desk, a muffled press into cotton.'},
    {id:'loops',foley:'loop-recovery',sketch:'loop-check',still:'pandaLoops',name:'Pick up a dropped loop',actions:['Clip the loops','Align with W / S','Turn with Space'],sound:'A click as the hook lifts, then yarn sliding at each row.'},
    {id:'button',foley:'button-sewing',sketch:'button-set',still:'aliceButton',name:'Check the stitches',actions:['Sew the pair','Knot','Tug to test'],sound:'Listen for the needle entering and the thread pulling through.'}
];
let galleryFilter='all', query='', activeModal=null, modalIndex=0, lastFocus=null, galleryPage=0;
const worksPerPage=9;
function render(){

mountView();
if(document.getElementById('material-stage'))showMaterial(0);
if(document.getElementById('work-gallery'))renderGallery();
document.querySelectorAll('.compare input, .capture-wipe input').forEach(input => {
    input.oninput = () => input.parentElement.style.setProperty('--split', input.value + '%');
});
document.querySelectorAll('[data-hotspot]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-hotspot]').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('[data-note]').forEach(x=>x.classList.toggle('selected',x.dataset.note===b.dataset.hotspot))});
document.querySelectorAll('[data-material]').forEach(b=>b.onclick=()=>showMaterial(+b.dataset.material));
const materialNav=document.querySelector('.material-nav');
if(materialNav){
    materialNav.addEventListener('click',event=>{
        const button=event.target.closest('[data-browse-step]');
        if(button)changeFabric(Number(button.dataset.browseStep));
    });
    materialNav.addEventListener('keydown',event=>{
        if(!event.target.closest('[data-browse-step]'))return;
        if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
        event.preventDefault();
        changeFabric(event.key==='ArrowLeft'?-1:1);
    });
}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{galleryPage=0;galleryFilter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));renderGallery()});
const search=document.querySelector('#work-search');if(search)search.value=query;if(search)search.oninput=()=>{galleryPage=0;query=search.value.toLowerCase().trim();renderGallery()};
document.querySelector('.dialog-close').onclick=closeModal;document.querySelector('.dialog-prev').onclick=()=>moveModal(-1);document.querySelector('.dialog-next').onclick=()=>moveModal(1);
const dialog=document.querySelector('.lightbox');
window.AliceImageInspection.mount(dialog);
dialog.addEventListener('click',e=>{if(e.target===dialog)closeModal()});dialog.addEventListener('close',()=>{document.body.style.overflow='';lastFocus?.focus({preventScroll:true})});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();moveModal(1)}if(e.key==='ArrowLeft'){e.preventDefault();moveModal(-1)}});
document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===galleryFilter));
document.querySelectorAll('[data-workshop-src]').forEach(button=>button.onclick=()=>openWorkshopView(button));
bindImages();
window.AliceSequences?.mount(document.getElementById('main'));
mountReader();
}
let printState=null;
function preparePrint(){
    if(printState)return;
    printState={galleryFilter,query,galleryPage};
    if(document.getElementById('work-gallery')){
        galleryFilter='all';query='';renderGallery();
    }
    document.querySelectorAll('main img[src]').forEach(img=>img.loading='eager');
}

function finishPrint(){
    if(!printState)return;
    if(document.getElementById('work-gallery')){
        ({galleryFilter,query,galleryPage}=printState);
        renderGallery();
    }
    printState=null;
}

window.addEventListener('beforeprint',preparePrint);
window.addEventListener('afterprint',finishPrint);
function changeFabric(direction) {
    const active=document.querySelector('[data-material][aria-pressed="true"]');
    const next=(Number(active.dataset.material)+direction+D.materials.length)%D.materials.length;
    showMaterial(next);
}
function showMaterial(index) {
    const material = D.materials[index];
    const label = materialNames[index];
    window.AliceMaterialOrbit.mount(document.getElementById('material-stage'), material, label);
    document.getElementById('material-name').textContent=label;
    document.querySelector('.material-position').textContent=(index+1)+' / '+D.materials.length;
    document.querySelectorAll('[data-material]').forEach((button,i) => button.setAttribute('aria-pressed', i === index));
}
function renderGallery(){
    const matches=W.filter(w=>(galleryFilter==='all'||w.category===galleryFilter)&&(!query||[w.title,w.description,w.category].join(' ').toLowerCase().includes(query)));
    const pages=Math.ceil(matches.length/worksPerPage);
    galleryPage=Math.max(0,Math.min(galleryPage,pages-1));
    document.getElementById('work-gallery').innerHTML=matches.length?matches.map((w,index)=>{
        const pageClass = Math.floor(index/worksPerPage) === galleryPage ? '' : ' off-page';
        return `<button class="work-card${pageClass}" data-work="${w.id}" id="work-${w.id}"><div class="work-image">${img({...w.images[0],src:w.images[0].thumb},title(w))}</div><div class="work-info"><div><h3>${esc(title(w))}</h3><p>${esc(category(w))}${w.status==='historical'?' · '+'Archive':''}</p></div><span>${w.images.length>1?String(w.images.length).padStart(2,'0')+' ↗':'↗'}</span></div></button>`;
    }).join(''):`<p class="empty-results">No matching works. Try another search.</p>`;
    document.querySelector('.gallery-count').textContent=`${matches.length} / ${W.length} works`;
    const pager=document.querySelector('.gallery-pager');
    pager.innerHTML=pages<2?'':Array.from({length:pages},(_,i)=>`<button data-catalogue-page="${i}" aria-label="Page ${i+1}" ${galleryPage===i?'aria-current="page"':''}>${i+1}</button>`).join('');
    pager.querySelectorAll('button').forEach(button=>button.onclick=()=>{
        galleryPage=Number(button.dataset.cataloguePage);
        renderGallery();
        const first=document.querySelector('#work-gallery .work-card:not(.off-page)');
        first?.focus({preventScroll:true});
        first?.scrollIntoView({behavior:'instant',block:'start'});
    });
    bindImages();
}

function repairMethod(mechanic, index) {
    const {id,still,name,actions,sound,foley}=mechanic;
    const clip=D.clips[id], label=name;
    const visual=clip
        ? `<video controls playsinline preload="none" width="${M[clip.poster].width}" height="${M[clip.poster].height}" data-poster="${M[clip.poster].src}" aria-label="${esc(label)}" aria-describedby="sound-${id}"><source src="${clip.src}" type="video/mp4"><a href="${clip.src}">${label}</a></video><div class="print-only">${img(M[still],label)}</div>`
        : `<button class="image-button" data-image="${still}" aria-label="${esc(label)}">${img(M[still],label)}</button>`;
    return `<article class="repair-method" id="repair-${id}" aria-labelledby="mechanic-${index}">
        <h3 id="mechanic-${index}" class="sketched-label">${sketch(mechanic.sketch,'assets/repair-sketches')}${label}</h3><div class="video-layout"><div class="video-copy">
            <ol class="repair-actions">${actions.map(words=>`<li>${words}</li>`).join('')}</ol>
            ${clip?`<div class="repair-listening"><p class="repair-sound" id="sound-${id}">${sound}</p>
                ${foley?gameSound(foley, mechanic.name+' · game audio'):''}</div>`:''}
        </div><div>${visual}</div></div></article>`;
}
function workshopAtmosphere() {
    const {film, comparisons} = window.ALICE_WORKSHOP_MEDIA;
    const cues = film.cues.map(({seconds, label}) => {
        const time = '0:' + String(seconds).padStart(2, '0');
        const listen = 'Play';
        return `<button type="button" data-window-cue="${seconds}" aria-controls="window-video" aria-label="${esc(listen+' · '+time+' · '+label)}"><span class="cue-time">${time}</span> ${label}</button>`;
    }).join('');
    const [weather,timeOfDay]=comparisons.groups;
    const baseline=weather.images[0], baseLabel='Clear · 14:00';
    const presets=[
        [weather.images[1],'Overcast · 14:00'],
        [weather.images[2],'Rain · 14:00'],
        [timeOfDay.images[1],'Clear · 17:00'],
        [timeOfDay.images[2],'Clear · 22:00']
    ];
    const [first,firstLabel]=presets[1];
    const controls=presets.map(([view,label],i)=>`<button type="button" data-climate-choice="${i}" data-src="${view.src}" data-label="${esc(label)}" aria-controls="weather-plate" aria-pressed="${i===1}">${label}</button>`).join('');
    const zoom=(side,view,label)=>`<button type="button" data-climate-side="${side}" data-workshop-src="${view.src}" data-caption="${esc(label)}" aria-label="${esc('Enlarge'+' · '+label)}"><span>${label}</span><span aria-hidden="true"> ↗</span></button>`;
    const printViews=[[baseline,baseLabel],...presets].map(([view,label])=>`<figure><img width="1440" height="1000" src="${view.src}" alt="${esc(label)}" loading="lazy"><figcaption>${label}</figcaption></figure>`).join('');
    const comparison=`<section id="workshop-weather" class="workshop-comparisons"><h3>${comparisons.title}</h3>
        <p>Same camera, both windows open. Choose a view and drag the divider to compare the street reflections.</p>
        <alice-weather-comparison>
            <div class="climate-choices" role="group" aria-label="Choose comparison view">${controls}</div>
            <div class="browse-frame browse-side-rails"><div class="climate-wipe browse-slide" id="weather-plate" style="--weather-split:50%">
                <img class="climate-alternative" src="${first.src}" width="1440" height="1000" decoding="async" loading="lazy" alt="${firstLabel}">
                <img class="climate-base" src="${baseline.src}" width="1440" height="1000" decoding="async" loading="lazy" alt="${baseLabel}">
                <i aria-hidden="true"></i>
                <input type="range" min="0" max="100" value="50" aria-label="Width of the clear afternoon view" aria-describedby="climate-views">
                </div>${window.AliceBrowse.arrows('Previous weather or time','Next weather or time','weather-plate')}
            </div>
            <div class="climate-views" id="climate-views">${zoom('base',baseline,baseLabel)}${zoom('view',first,firstLabel)}</div>
            <span class="climate-status" aria-live="polite"></span>
            <p class="climate-note">The workshop clock advances in 15-minute steps.</p>
        </alice-weather-comparison>
        <div class="climate-print">${printViews}</div></section>`;
    const recording = `<section id="window-recording" class="window-study"><h3>${film.title}</h3>
            <p id="window-sound">13:00, rain, game audio only. Open both windows for a brighter patter. Close the glass to muffle it.</p>
            <figure class="window-film"><video id="window-video" controls playsinline preload="none" width="1280" height="720" data-poster="${film.poster.src}" aria-label="${esc(film.title)}" aria-describedby="window-sound">
                <source src="${film.src}" type="video/mp4"><a href="${film.src}">${film.title}</a></video>
                <img class="window-print" src="${film.poster.src}" loading="lazy" alt="${esc(film.title)}">
                <figcaption><div class="window-cues" role="group" aria-label="Listen by window position">${cues}</div></figcaption></figure></section>`;
    return {recording, comparison};

}
function bindImages(){document.querySelectorAll('[data-work]').forEach(b=>b.onclick=()=>{const w=work(b.dataset.work);openModal({title:title(w),description:desc(w),provenance:w.provenance,images:w.images,kind:category(w)})});document.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{const key=b.dataset.image;if(!M[key])return;const fig=b.closest('figure');let caption=fig?.querySelector('figcaption')?.textContent?.replace('↗','').trim()||b.dataset.caption||b.querySelector('img')?.alt||'Unity project capture';openModal({title:caption,description:'',provenance:'',images:[M[key]],kind:page==='toolkit'?'Textile Studio':'Alice · Game'})})}
function openWorkshopView(button) {
    const caption = button.dataset.caption;
    const view = {src: button.dataset.workshopSrc, thumb: button.dataset.workshopSrc};
    openModal({title:caption, description:'', provenance:'', images:[view], kind:'Workshop'});
}
function openModal(data, startIndex=0) {
    activeModal=data;
    modalIndex=startIndex;
    lastFocus=document.activeElement;
    const dialog=document.querySelector('.lightbox');
    dialog.querySelector('#dialog-kind').textContent=data.kind;
    dialog.querySelector('#dialog-description').textContent=data.description;
    dialog.querySelector('#dialog-provenance').textContent=data.provenance;
    const thumbnails=dialog.querySelector('.dialog-thumbs');
    thumbnails.replaceChildren();
    if(data.images.length>1)data.images.forEach((view,i)=>{
        const name=view.caption || 'View '+(i+1);
        const button=document.createElement('button');
        button.type='button';
        button.dataset.view=i;
        button.setAttribute('aria-label',name);
        const preview=document.createElement('img');
        preview.src=view.thumb || view.src;
        preview.alt='';
        button.append(preview);
        button.onclick=()=>{modalIndex=i;drawModal();};
        thumbnails.append(button);
    });
    drawModal();
    dialog.showModal();
    document.body.style.overflow='hidden';
}
function drawModal() {
    window.AliceImageInspection.reset();
    const {images,title}=activeModal;
    const view=images[modalIndex];
    const caption=view.caption || title;
    document.getElementById('dialog-title').textContent=caption;
    const image=document.getElementById('dialog-image');
    image.src=view.src;
    image.alt=caption;
    document.getElementById('dialog-original').href=view.src;
    document.getElementById('dialog-count').textContent=images.length>1?(modalIndex+1)+' / '+images.length:'';
    for(const arrow of document.querySelectorAll('.dialog-arrow'))arrow.hidden=images.length<2;
    document.querySelectorAll('.dialog-thumbs button').forEach((button,index)=>{
        button.setAttribute('aria-pressed',String(index===modalIndex));
    });
}
function moveModal(delta){if(!activeModal)return;modalIndex=(modalIndex+delta+activeModal.images.length)%activeModal.images.length;drawModal()}
function closeModal(){document.querySelector('.lightbox').close()}
let mediaVisibilityObserver;
function mountReader(){
    mediaVisibilityObserver?.disconnect();
    document.documentElement.style.setProperty('--reader-head', '16px');
    // Keep the player and its cues active while they are still on screen.
    mediaVisibilityObserver=new IntersectionObserver(entries=>{
        for(const entry of entries){
            if(entry.isIntersecting)continue;
            entry.target.querySelectorAll('video,audio').forEach(clip=>{if(!clip.paused)clip.pause();});
        }
    });
    for(const section of document.querySelectorAll('main > header, main > section')){
        if(section.querySelector('video,audio'))mediaVisibilityObserver.observe(section);
    }
}

// Older links into the retired appendix now open the corresponding case-study chapter.
const gameReportChapters = {
    overview:'overview', 'game-design':'arrival', commissions:'arrival', interaction:'play',
    character:'doll', rendering:'doll', 'window-sound':'feedback-room', 'window-video':'window-recording', validation:'thread-state'
};
const toolkitReportChapters = {
    overview:'overview', design:'cases', workflow:'workflow', 'technical-art':'materials',
    'craft-library':'cases', 'reuse-delivery':'delivery', validation:'results'
};
function openFragment(initial=false){
    let id=location.hash.slice(1);
    if (page === 'toolkit' && id === 'making-credits') {
        id = 'trial';
        try { history.replaceState(history.state, '', '#' + id); } catch {}
        initial = true;
    }
    if (page === 'toolkit' && id === 'ts-design-0') id = 'editing-sewn-piece';
    if (id === 'technical-report' || id.startsWith('report-')) {
        const chapters = page === 'game' ? gameReportChapters : toolkitReportChapters;
        id = chapters[id.replace(/^report-(heading-)?/, '')] || (page === 'game' ? 'doll' : 'workflow');
        try { history.replaceState(history.state, '', '#' + id); } catch { /* Some file readers restrict history. */ }
        initial = true;
    }
    if (page === 'game') {
        const oldTargets = {history:'mechanics', 'making-credits':'mechanics', 'trim-a-tail':'repair-tension', 'alice-ribbon':'alice', future:'mechanics'};
        if (Object.hasOwn(oldTargets,id)) {
            id = oldTargets[id];
            try { history.replaceState(history.state, '', '#' + id); } catch {}
            initial = true;
        }
    }
    const dialog=document.querySelector('.lightbox');
    if(dialog.open)closeModal();
    const deepWork=page==='toolkit'&&id.startsWith('work-')?work(id.slice(5)):null;
    if(deepWork){
        galleryFilter='all';query='';galleryPage=Math.floor(W.indexOf(deepWork)/worksPerPage);
        document.querySelector('#work-search').value='';
        document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter==='all'));
        renderGallery();
    }
    const target=document.getElementById(id);
    if(target){
        const hiddenPanel = target.closest('[hidden][data-ts-panel], .prop-detail[hidden]');
        if (hiddenPanel) document.querySelector('button[aria-controls="' + CSS.escape(hiddenPanel.id) + '"]')?.click();
        const needsReveal=!!target.closest('.sequence-panel[hidden]');
        window.AliceSequences?.reveal(target);
        if(initial||needsReveal||hiddenPanel||deepWork)target.scrollIntoView({block:'start',behavior:'instant'});
        if(deepWork){target.focus({preventScroll:true});target.click();}
    }
}
window.addEventListener('hashchange',()=>openFragment());
document.addEventListener('play',event=>{
    if(!event.target.matches('main video, main audio'))return;
    document.querySelectorAll('main video, main audio').forEach(clip=>{
        if(clip!==event.target && !clip.paused)clip.pause();
    });
},true);
document.addEventListener('click',event=>{
    const button=event.target.closest('[data-story-image]');
    if(button){
        const group=button.dataset.imageGroup;
        let items=[button];
        if(group){
            // Workbench hotspots and their text labels can open the same detail.
            const unique=new Map();
            for(const other of document.querySelectorAll('[data-story-image][data-image-group]')){
                if(other.dataset.imageGroup===group)unique.set(Number(other.dataset.imageIndex),other);
            }
            items=[...unique.keys()].sort((a,b)=>a-b).map(index=>unique.get(index));
        }
        const images=items.map(item=>({
            src:item.dataset.storyImage,
            thumb:item.querySelector('img')?.getAttribute('src') || item.dataset.storyImage,
            caption:item.dataset.caption || item.querySelector('img')?.alt || ''
        }));
        const start=group?items.findIndex(item=>item.dataset.imageIndex===button.dataset.imageIndex):0;
        openModal({title:images[start].caption,description:'',provenance:'',images,kind:projectName},start);
    }
});
render();
openFragment(true);
})();
