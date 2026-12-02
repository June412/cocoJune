/* Unity captures document the projects. Small hand-drawn icons identify the steps. */
(() => {
'use strict';
const D=window.ALICE_MEDIA, M=D.media, W=D.works;
const page=document.body.dataset.page;
const requestedLanguage=new URLSearchParams(location.search).get('lang');
const savedLanguage=(()=>{try{return localStorage.getItem('cocojune-language') || localStorage.getItem('alice-language')}catch{return null}})();
const browserLanguage=navigator.language.toLowerCase().startsWith('zh')?'zh':'en';
let lang=[requestedLanguage,savedLanguage,browserLanguage].find(choice=>choice==='zh'||choice==='en');
const t=(zh,en)=>lang==='en'?en:zh;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const title=w=>lang==='en'?w.titleEn:w.title;
const desc=w=>lang==='en'?w.descriptionEn:w.description;
const category=w=>lang==='en'?w.categoryEn:w.category;
const work=id=>W.find(w=>w.id===id);
const sketch=(name,directory='../../illustrations/project-sketches')=>`<img class="project-sketch" src="${directory}/${name}.png" width="48" height="48" alt="" loading="lazy" decoding="async">`;
function img(a,alt,cls='',lazy=true) {
    const maxSide = Math.max(a.width,a.height);
    const thumbWidth = Math.round(720 * a.width / maxSide);
    const sources = lazy && a.thumb && a.thumb !== a.src && maxSide > 720
        ? ` srcset="${a.thumb} ${thumbWidth}w, ${a.src} ${a.width}w" sizes="auto, (max-width: 720px) 90vw, 680px"` : '';
    return `<img src="${a.src}"${sources} ${lazy?'loading="lazy"':'fetchpriority="high"'} decoding="async" width="${a.width}" height="${a.height}" alt="${esc(alt)}" class="${cls}">`;
}
const photo=(key,caption,cl='')=>`<figure class="${cl}"><button class="image-button" data-image="${key}" aria-label="${esc(t('放大：','Enlarge: ')+caption)}">${img(M[key],caption)}</button><figcaption class="caption">${caption}<span>↗</span></figcaption></figure>`;
const href=(p,hash='')=>`${p}.html?lang=${lang}${hash?'#'+hash:''}`;
function section(id,zh,en,subzh,suben,body) {
    return `<section id="${id}" data-thread-chapter class="section chapter-start" aria-labelledby="${id}-title"><header class="section-head">
        <h2 class="chapter-name" id="${id}-title">${t(zh,en)}</h2></header>
        <div class="section-body">${subzh?`<div class="prose"><p>${t(subzh,suben)}</p></div>`:''}${body}</div></section>`;
}
const compare=(a,b,zh,en)=>`<figure class="study"><div class="compare" style="--split:50%">${img(M[b],t(zh,en)+' · '+t('调整后','After'))}<div class="compare-top">${img(M[a],t(zh,en)+' · '+t('调整前','Before'))}</div><span class="compare-line"></span><span class="compare-handle">↔</span><span class="compare-label before">${t('调整前','Before')}</span><span class="compare-label after">${t('调整后','After')}</span><input type="range" min="0" max="100" value="50" aria-label="${esc(t('拖动比较：','Compare: ')+t(zh,en))}"></div><figcaption class="caption">${t(zh,en)}<span>${t('拖动分界线','Drag to compare')}</span></figcaption></figure>`;
const sectionOrder = page === 'game'
    ? ['overview','arrival','play','doll','mechanics','accessibility','demo','project-results']
    : ['overview','workflow','cushion','cases','works','bridge','trial','results','project-results'];
const legacyViews = {design:'overview', interaction:'play', technology:'doll', guide:'workflow', archive:'trial'};
const projectName = page === 'game' ? 'Alice, Mending Workshop' : 'Textile Studio';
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
    main.querySelectorAll('.opening-media video, #demo video').forEach(film =>
        window.AliceAdmissions.addOpeningCaptions(film, lang, page));
    if (page === 'toolkit') main.insertAdjacentHTML('beforeend', `<footer class="reader-footer"><button type="button" class="case-print" data-print>${t('打印项目 / PDF','Print project / PDF')}</button></footer>`);
    unmountThread = window.ProjectThread.mount(document.querySelector('.thread-host'), main, lang);
}

function resultSection(title, context, body) {
    return `<section id="project-results" data-thread-chapter class="case-results" aria-labelledby="results-heading">
        <h2 id="results-heading">${title}</h2><p class="result-context">${context}</p>${body}</section>`;
}

function resultPhoto(src, width, height, caption, alt) {
    return `<figure class="result-figure"><button type="button" class="image-button" data-story-image="${src}" data-caption="${esc(alt)}" aria-label="${esc(t('放大','Enlarge')+' · '+caption)}">
        ${img({src,width,height},alt)}</button><figcaption><strong>${caption}</strong></figcaption></figure>`;
}

function keyboardResults() {
    const caption = t('两份委托的键盘操作结果','Keyboard results in both commissions');
    const actions = [
        [t('入针后取消','Cancel a pending stitch'), t('保持 3 针','Stays at 3 stitches')],
        [t('依次确认入针、出针','Confirm entry, then exit'), t('从 3 针增至 4 针','Advances from 3 to 4')],
        [t('查看反馈后回到修补','Open feedback, then return'), t('保留第 4 针','Keeps the fourth stitch')]
    ];
    return resultSection(t('键盘修补验证','Keyboard repair test'),
        t('用键盘分别完成两份委托中的一针，检查取消、确认以及返回工位时的针数。','Using only the keyboard, I checked when a stitch counts and whether it survives a trip to the feedback screen.'),
        `<div class="result-images">
        ${resultPhoto('assets/results/alice-button-eye.webp',1280,720,t('Alice 的纽扣眼 · 3 / 8 针','Alice’s button eye · 3/8 stitches'),t('Alice 的纽扣眼修补画面，界面显示已完成 8 针中的 3 针。','Alice’s button-eye repair screen shows three of eight stitches complete.'))}
        ${resultPhoto('assets/results/panda-ear-seam.webp',1280,720,t('熊猫的耳缝 · 4 / 6 针','Panda’s ear seam · 4/6 stitches'),t('熊猫的耳缝修补画面，界面显示已完成 6 针中的 4 针。','The panda’s ear seam shows four of six stitches complete.'))}</div>
        <div class="result-table" role="region" aria-label="${caption}" tabindex="0"><table>
        <caption>${caption}</caption><thead><tr><th scope="col">${t('操作','Action')}</th><th scope="col">${t('针数变化','Observed count')}</th></tr></thead>
        <tbody>${actions.map(([action,count])=>`<tr><th scope="row">${action}</th><td>${count}</td></tr>`).join('')}</tbody></table></div>`);
}

function shell(){return `<div class="thread-layout">
    <div class="thread-host" data-project="${page === 'game' ? 'alice' : 'textile-toolkit'}"></div>
    <div class="reader-column thread-copy"><main class="main" id="main" tabindex="-1"></main></div>
</div><dialog class="lightbox" aria-labelledby="dialog-title"><div class="dialog-bar"><span id="dialog-kind"></span><div class="image-tools" role="group" aria-label="${t('图片缩放','Image zoom')}"><button type="button" data-inspect="out" aria-label="${t('缩小','Zoom out')}">−</button><output data-zoom-level aria-live="off">100%</output><button type="button" data-inspect="in" aria-label="${t('放大','Zoom in')}">+</button><button type="button" data-inspect="fit">${t('适应窗口','Fit')}</button></div><button autofocus class="dialog-close" aria-label="${t('关闭','Close')}">×</button></div><div class="dialog-layout"><div class="dialog-view browse-frame"><div class="inspection-stage" tabindex="0" role="group" aria-label="${t('查看图片细节','Inspect image details')}"><img id="dialog-image" alt="" draggable="false"></div><button type="button" class="dialog-arrow dialog-prev browse-arrow browse-prev" aria-controls="dialog-image" aria-label="${t('上一张','Previous image')}"></button><button type="button" class="dialog-arrow dialog-next browse-arrow browse-next" aria-controls="dialog-image" aria-label="${t('下一张','Next image')}"></button></div><div class="dialog-info"><h2 id="dialog-title"></h2><p id="dialog-description"></p><p id="dialog-provenance"></p><div class="view-count" id="dialog-count" aria-live="polite" aria-atomic="true"></div><div class="dialog-thumbs"></div><a class="text-link" id="dialog-original" target="_blank" rel="noopener">${t('打开大图','Open full image')} ↗</a></div></div></dialog>`;}

const para=(zh,en)=>`<p>${t(zh,en)}</p>`;
const wfig=(id,zh,en,index=0)=>{const w=work(id);return `<figure><button class="image-button" data-work="${id}" aria-label="${esc(t(zh,en))}">${img(w.images[index]||w.images[0],t(zh,en))}</button><figcaption class="caption">${t(zh,en)}</figcaption></figure>`};
const pair=(a,b)=>`<div class="figure-pair">${a}${b}</div>`;
// Both plates keep their original registration while the divider reveals the left plate.
function captureWipe(before, after, leftLabel, rightLabel, ratio) {
    const label = t('拖动对比','Compare') + ' · ' + leftLabel + ' / ' + rightLabel;
    return `<figure class="capture-comparison"><div class="capture-wipe" style="--capture-ratio:${ratio};--split:50%">
        <div class="capture-after">${after}</div><div class="capture-before">${before}</div>
        <span class="capture-divider" aria-hidden="true"><b>↔</b></span>
        <input type="range" min="0" max="100" value="50" aria-label="${esc(label)}">
        </div><figcaption><span>${esc(leftLabel)}</span><span>${esc(rightLabel)}</span></figcaption></figure>`;
}
function cheekComparison() {
    const left = t('填棉前','Before stuffing'), right = t('填入四团棉后','After four tufts');
    const detail = (state,label,eyeY) => `<img src="assets/story-game/eye-${state}.webp" width="456" height="291" alt="${esc(label)}" loading="lazy" decoding="async"><svg viewBox="213 86 171 109" aria-hidden="true"><g class="cheek-pointer"><path d="M290 ${eyeY-2} 313 104h43"/><circle cx="285" cy="${eyeY}" r="5.5"/></g></svg>`;
    return `<div class="cheek-study"><h4>${t('眼旁的布面','Cloth beside the eye')}</h4>
        ${captureWipe(detail('before',left,125),detail('after',right,121),left,right,'171/109')}
        ${para('圆圈标出同一机位的裂口边缘。填入四团棉后，眼旁的布面微微隆起。','The circle marks the edge of the tear in the same camera view. Four tufts lift the cloth beside the eye.')}</div>`;
}
function gameSound(file, zh, en) {
    const label = esc(t(zh,en));
    return `<audio-waveform data-zh="${esc(zh)}" data-en="${esc(en)}"><audio controls preload="none" aria-label="${label}" src="assets/story-game/${file}.m4a"></audio></audio-waveform>`;
}
const passage=(id,zh,en,text,visual='')=>`<article class="case-study" id="${id}"><h3>${t(zh,en)}</h3><div class="prose">${text}</div>${visual}</article>`;
const commissionStep=(zh,en,text,visual)=>`<article class="process-row"><div class="prose"><h4>${t(zh,en)}</h4>${text}</div>${visual}</article>`;
const craftRow=(zh,en,text,controls,result)=>`<article class="process-row craft-step"><div class="prose"><h3>${t(zh,en)}</h3>${text}</div><div class="craft-evidence">${controls}${result}</div></article>`;
const table=(heads,rows)=>`<div class="table-scroll"><table class="content-table"><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>i?`<td>${v}</td>`:`<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;

function openingMedia(kind, name, artwork) {
    const clip = 'assets/admissions/' + kind + '-overview';
    const label = t(name + ' 项目短片', name + ' project film');
    return `<div class="project-title-row"><h1 lang="en">${name}</h1><img src="../../illustrations/${artwork}.webp" width="152" height="152" alt=""></div>
        <figure class="opening-media"><video width="1280" height="720" controls playsinline preload="none" poster="${clip}.webp" aria-label="${label}"><source src="${clip}.mp4" type="video/mp4"><a href="${clip}.mp4">${label}</a></video></figure>`;
}

function cushionWorkflow() {
    const steps = [
        ['model',1,t('准备模型','Set up the model'),t('导入工作副本，选择要加工的网格区域。','Import a working copy and select a mesh region.')],
        ['fabric',3,t('铺设织物','Build the fabric'),t('选择织物，调节织纹比例与方向。','Choose a fabric and set its weave scale and direction.')],
        ['applique',4,t('裁出贴布','Cut an appliqué'),t('在曲面上画出闭合轮廓，为贴布选材。','Trace a closed patch and give it its own fabric.')],
        ['embroidery',5,t('绣出枝叶','Embroider the motif'),t('沿布面画线，调整线径和针距。','Draw the stem and leaves. Set the thread size and stitch spacing.')],
        ['edge',6,t('处理布边','Finish the edge'),t('缝合内外两道边，可在图层中返回修改。','Bind both edges, then use Layers to revise individual seams.')],
        ['export',8,t('保存与导出','Save and export'),t('保存可编辑外观，将成品导出为 Unity 包、OBJ 或 PNG。','Save an editable Look and export the result as a Unity package, OBJ or PNG.')]
    ];
    return `<nav class="portfolio-stages" aria-label="${t('从白模到道具','From a blank mesh to a game prop')}"><h3>${t('从白模到道具','From blank mesh to game prop')}</h3><ol>${steps.map(([image,step,title,note]) =>
        `<li><a href="#cushion-step-${step}"><img src="assets/portfolio/workflow-${image}.webp" width="656" height="195" loading="lazy" alt=""><strong>${title}</strong></a><p>${note}</p></li>`
    ).join('')}</ol></nav>`;
}

function gameDemo() {
    const frames = [
        ['收到包裹','The parcel arrives'],['检查熊猫的耳朵','Inspect Panda’s ear'],['翻开藏针教程','Open the ladder-stitch guide'],
        ['挑选缝线颜色','Choose a thread colour'],['准备填充棉','Prepare the stuffing'],['缝回旧皇冠','Refit the original crown'],
        ['检查修好的 Alice','Inspect the mended Alice'],['核对委托清单','Read the repair checklist'],['固定脸颊亮片','Secure the cheek sequin'],
        ['检查脸颊裂口','Inspect the torn cheek'],['回到工作垫','Return to the work mat'],['在窗前挂牌','Hang the open sign']
    ];
    const videoLabel = t('Alice 与小国王熊猫实机演示','Alice and Little King Panda gameplay');
    return `<portfolio-demo-gallery lang="${lang}" heading="external">${frames.map(([zh,en],i) => {
        const src = 'assets/portfolio/game-demo-' + String(i+1).padStart(2,'0') + '.webp';
        const label = t(zh,en);
        return `<figure slot="frame"><button type="button" class="image-button" data-story-image="${src}" data-caption="${esc(label)}" data-image-group="game-demo" data-image-index="${i}" aria-label="${esc(t('放大','Enlarge')+' · '+label)}"><img src="${src}" width="856" height="482" loading="lazy" decoding="async" alt="${esc(label)}"></button><figcaption>${label}</figcaption></figure>`;
      }).join('')}
      <figure slot="video"><div><video controls playsinline preload="none" width="1280" height="720" poster="assets/admissions/alice-overview.webp" aria-label="${videoLabel}"><source src="assets/admissions/alice-overview.mp4" type="video/mp4"><a href="assets/admissions/alice-overview.mp4">${videoLabel}</a></video></div><figcaption>${videoLabel}</figcaption></figure>
      </portfolio-demo-gallery>${window.AliceAdmissions.download(lang)}`;
}

function toolkit(){return `
<header id="overview" data-thread-chapter data-thread-start class="project-opening">${openingMedia('textile','Textile Studio','textile-toolkit-line-v3')}<div class="hero-intro opening-copy"><h2 class="project-overview-title">${t('项目概览','Overview')}</h2>
<p class="lead">${t('我想让道具制作者能直接在 Unity 模型上缝纫。这个工作台把贴布、绣线和包边留在各自的图层，成品可以导出给游戏使用。','I wanted prop artists to be able to sew directly on a Unity model. This workbench keeps felt, embroidery and binding on editable layers and exports the finished piece.')}</p>
<p class="project-connection">${t(
    `我从自己的手缝玩偶 Alice 开始设计这套工具。我想试试，能否在 Unity 中保留布面手作的质感。我负责工具流程、织物材质与几何，并把<a href="#bridge">五件成品</a>放进了<a href="${href('game')}">《Alice 修补工坊》</a>。`,
    `I started with Alice, the doll I sewed by hand. Could a Unity prop keep the feel of handmade cloth? I designed the workbench, textile materials and geometry, then furnished <a href="${href('game')}">Alice, Mending Workshop</a> with <a href="#bridge">five finished pieces</a>.`
)}</p>
${window.AliceAdmissions.film(lang,'toolkit')}
</div>

</header>

${section('workflow','工作台','Workbench','','',`
${window.AliceWorkbenchGuide.render(lang)}
${cushionWorkflow()}
<section class="project-notes" id="workbench-notes"><h3>${t('针迹绘制','Stitch paths')}</h3>
<ol class="ts-path-flow">
<li><b class="sketched-label">${sketch('set-scale')}${t('标定尺寸','Set the scale')}</b><span>${t('导入模型副本，按实物毫米数标定。','Import a working copy and set its size in millimetres.')}</span></li>
<li><b class="sketched-label">${sketch('cloth-region')}${t('指定布面','Choose the cloth')}</b><span>${t('选中材质槽，或逐面圈出局部。','Choose a material region or select individual faces.')}</span></li>
<li><b class="sketched-label">${sketch('stitch-path')}${t('沿曲面绘制','Draw on the surface')}</b><span>${t('自由绘制松手收笔；逐点绘制按 Enter。','Release a freehand stroke, or press Enter to finish a point path.')}</span></li></ol>
${window.AliceToolStory.ellipse(lang)}
</section>
`)}

${section('cushion','刺绣抱枕','Cushion study','','',(() => {
    function capture(name,width,height,zh,en,fullKey) {
        const caption = t(zh,en);
        const source = 'assets/story-tool/botanical-'+name+'.webp';
        const full = fullKey ? M[fullKey].src : source;
        return `<figure class="botanical-capture"><button class="image-button" data-story-image="${full}" data-caption="${esc(caption)}" aria-label="${esc(t('放大图片','Enlarge image')+' · '+caption)}">${img({src:source,width,height},caption)}</button><figcaption class="caption">${caption}<span aria-hidden="true">↗</span></figcaption></figure>`;
    }
    return `
${window.AliceToolStory.cushionRoute(lang,sketch)}
${craftRow('导入抱枕白模','Import the blank cushion',
    para('在 Tools › Textile Studio 打开工作台。把模型拖进模型资源框，命名后导入工作副本。铺布前核对材质槽与子网格数量。','Open Tools › Textile Studio. Drop the model into Model asset, name it and import a working copy. Before applying fabric, check that each submesh has a material slot.'),
    capture('import',656,189,'模型资源与名称。','Model asset and name.'),
    capture('input',1440,1125,'原始抱枕网格。','Original cushion mesh.'))}
${craftRow('按毫米确定尺寸','Set the physical size',
    para('选择高度 280 mm，勾选「保持针脚和饰边尺寸」。','Set the height to 280 mm. Enable Keep stitch and trim size.'),
    capture('scale',659,242,'高度 280 mm。','Height 280 mm.','uiImportDetail'),
    capture('undyed',862,748,'320 × 280 × 65 mm。','320 × 280 × 65 mm.'))}
${craftRow('为底布织出纹理','Weave the base fabric',
    para('在正面铺灰绿色梭织布，选中等织纹。','Apply a medium sage weave to the front region.'),
    capture('weave',642,555,'织纹 2.5 mm · 0° · 起伏 0.42 mm。','2.5 mm weave · 0° · 0.42 mm relief.'),
    photo('cushionBase',t('织纹沿着抱枕的鼓面铺开。','The green weave follows the curve of the cushion.')))}
${craftRow('铺一块椭圆毛毡','Lay the oval felt patch',
    para('从对角拖出椭圆，再将贴片换成米色羊毛毡。','Drag between opposite corners to draw an ellipse. Choose cream wool felt.'),
    capture('patch',642,352,'156 × 194 mm · 厚 1.4 mm · 织纹 0.6 mm。','156 × 194 mm · 1.4 mm thick · 0.6 mm weave.','uiPatchDetail'),
    photo('cushionPatch',t('米色椭圆贴在绿色底布上，留给枝叶的区域有了边界。','The cream oval defines the area for the sprig.')))}
${craftRow('绣一根枝茎和五片叶','Stitch the stem and five leaves',
    para('用滚绳画枝茎，用缎面绣填五片叶。六层都附在毛毡上。','Draw the stem with cord piping and the five leaves with satin fill. Attach all six to the felt.'),
    capture('satin',640,383,'中叶：针距 0.6 mm · 线径 0.54 mm · 方向 58°。','Centre leaf · 0.6 mm spacing · 0.54 mm yarn · 58°.','uiLeafDetail'),
    photo('cushionEmbroidery',t('五片缎面绣叶分别成层，可以单独转动绣线方向。','Each satin leaf is a separate layer with its own thread direction.')))}
<figure class="ts-gesture-film"><video controls playsinline preload="none" width="950" height="680" data-poster="assets/story-tool/botanical-leaf-gesture.webp" aria-describedby="leaf-gesture-caption"><source src="assets/story-tool/botanical-leaf-gesture.mp4" type="video/mp4"><a href="assets/story-tool/botanical-leaf-gesture.mp4">${t('播放绣叶过程','Play the embroidery clip')}</a></video>
<figcaption id="leaf-gesture-caption">${t('描出叶形，松手生成一层缎面绣。工作台实录，3 倍速。','Trace a leaf and release to create a satin-stitch layer. Workbench recording at 3× speed.')}</figcaption></figure>
${craftRow('缝好内外两道边','Finish the felt and cushion edges',
    para('在毛毡边缝锁边针，再沿抱枕外圈铺布条包边。','Blanket-stitch the felt, then bind the cushion edge with a fabric strip.'),
    capture('edging',656,275,'毛毡针距 4.5 mm · 外包边宽 4.5 mm、厚 1 mm。','4.5 mm stitch spacing · outer binding 4.5 × 1 mm.'),
    photo('cushionComplete',t('锁边绕着米色毛毡，绿色布条沿抱枕的轮廓收口。','Blanket stitches surround the cream felt while a green band finishes the cushion itself.')))}
${pair(photo('cushionEdgeDetail',t('针脚跨过毛毡边缘，落在下面的织物上。','The stitches cross from the felt edge onto the weave.')),photo('cushionBindingDetail',t('布条绕过抱枕转角，封住外侧边缘。','The binding follows the rounded outside corner.')))}
${craftRow('保存可编辑的作品','Save the editable work',
    para('保存场景与外观方案。','Save the scene and an editable Look.')+
    `<p id="cushion-attachments">${t('九个图层重开后仍可编辑，七层随毛毡移动。','Nine editable layers reopen. Seven follow the felt.')}</p>`,
    capture('save',644,316,'保存当前场景与外观。','Scene and Look controls.'),
    capture('layers',594,734,'重开后保留九个图层。','Nine layers after reopening.'))}
${craftRow('导出并重新打开成品','Export and reopen the cushion',
    para('将抱枕导出为 Unity 资源包，再载入静态预制体检查外观。','Export the cushion as a Unity package and reopen its static prefab to check the finish.'),
    capture('formats',650,483,'Unity 包、OBJ 或 PNG。','Unity package, OBJ or PNG.'),
    photo('cushionExport',t('从导出资源重新打开的静态预制体，保留了叶片、毛毡和两道封边。','The exported static prefab reopened with its leaves, felt and both finished edges.')))}
<section id="delivery" class="tool-substudy"><h3>${t('资产导出','Asset export')}</h3>
<div class="ts-export-images">
${photo('uiExportDetail',t('工作台里的可编辑场景。','Editable scene in the workbench.'))}
${photo('cushionExport',t('从资源包载入的静态抱枕。','Static cushion reloaded from the package.'))}</div>
${table([t('用途','Goal'),t('保存或导出','Format'),t('保留内容','Saved content')],[
[t('下次继续缝','Resume sewing'),t('场景','Scene'),t('控制点、针脚、图层与依附关系。','Control points, stitches, layers and attachments.')],
[t('换一张布复用','Reuse on another surface'),t('组合 / 外观','Motif / Look'),t('组合重投图案；外观恢复指定区域的材质。','Motif projects the pattern. Look restores mapped materials.')],
[t('导入游戏','Use in a game'),'Unity package',t('静态 Prefab、网格、材质、贴图和着色器。','Static prefab, meshes, materials, textures and shaders.')],
[t('交给建模软件','Share geometry'),'OBJ + MTL',t('网格与基础色。','Mesh and base colours.')],
[t('展示成品','Show the finished piece'),'PNG',t('可选透明背景，1200–4096 px。','Optional transparency, 1200–4096 px.')]])}
<article id="export-implementation" class="ts-pack-flow"><h3>${t('独立资源包','Unity package')}</h3><ol class="ts-path-flow">
<li><b class="sketched-label">${sketch('clone-mesh')}${t('复制静态模型','Clone the mesh')}</b></li><li><b class="sketched-label">${sketch('group-assets')}${t('收集材质与依赖','Collect dependencies')}</b></li><li><b class="sketched-label">${sketch('reopen-check')}${t('重开核对外观','Reopen and verify')}</b></li></ol></article>
</section>
`;
})())}

${section('cases','细节设计','Detail design','','',`
${window.AliceToolStory.design(lang,sketch)}
<div class="ts-craft-samples">
${passage('case-stitches','曲面针脚与区域刺绣','Surface stitches and filled embroidery',para('回针沿布面勾出房屋。调针距改变疏密；调线径改变笔画粗细。','Backstitch traces the houses. Stitch spacing sets the gaps and yarn diameter sets the line weight.'),pair(wfig('reference-1','蓝棉布：回针沿房屋轮廓贴合布面。','Blue cotton: backstitch follows the house outlines across the fabric.'),photo('threadAfter',t('线材细节：三股绞合与表面细纤维。','Thread detail: three-ply construction and fine surface fibres.'))))}
${passage('case-patches','贴布、共享缝边与图层依附','Patchwork, shared seams and attached layers',para('六片衣物贴在同一件 T 恤上，各有自己的厚度。相邻布片可以共用一条缝。','Six appliqués share one shirt. Each has its own thickness. Neighbouring patches can share a seam.'),pair(wfig('reference-2','短袖上的六片晾衣绳布贴。','Six washing-line patches on the shirt.'),wfig('edging','封边样板：逐项比较跨边、环线与连接方式。','Edging sampler: comparing edge crossings, loops and connections.')))}
${passage('case-accessories','纽扣、亮片与连续串珠','Buttons, sequins and continuous beadwork',para('库里有 22 款纽扣。固定线穿过双孔或四孔，珠串则沿一条可编辑的路径连续穿线。','The library has 22 button designs. Thread passes through two or four holes; a bead strand follows one editable path.'),pair(wfig('craft-10','材料卡：真实孔道、配件表面与固定针线。','Sample card: physical holes, accessory surfaces and securing threads.'),wfig('motif-0','珠绣花环：路径排珠与连续穿线。','Bead wreath: a path-based array with continuous thread.')))}

${passage('case-yarn','绒线体积与参数化缎带','Yarn volume and parametric ribbons',para('点一下生成绒簇，拖出路径排一行。蝴蝶结两条尾带可以分别画，花形结可用 3–16 个结环。','Click for a tuft or drag to plant a row. Draw each bow tail separately. Rosettes use 3–16 loops.'),pair(wfig('craft-8','绒线溪谷：多种成簇与成排绒线结构。','Yarn valley: clustered and path-based yarn structures.'),wfig('ribbon-0','缎面蝴蝶结：结环与尾带分别可调，点击查看侧面。','Satin bow: editable loops and tails; open to inspect the oblique view.')))}</div>
${window.AliceToolStory.suzanne(lang)}
<section id="materials" class="tool-substudy"><h3 data-project-icon="woven-swatch">${t('织物材质','Fabric materials')}</h3>
<p class="ts-copy">${t('用两侧箭头换布，拖动样球看织纹和反光。','Use the arrows to change fabrics. Drag the sphere to inspect the weave and sheen.')}</p>
<div class="material-layout"><div><div class="material-view"><div class="material-stage" id="material-stage"></div>
    <div class="material-nav browse-frame">${window.AliceBrowse.arrows(t('上一种材质','Previous fabric'), t('下一种材质','Next fabric'),'material-stage')}</div>
    </div><h3 class="material-name" aria-live="polite" aria-atomic="true"><span id="material-name"></span> <span class="material-position"></span></h3></div><div><div class="material-buttons" aria-label="${t('材质样本','Material samples')}">${D.materials.map((m,i)=>`<button class="material-btn" data-material="${i}" aria-pressed="${i===0}">${img({...m.image,src:m.image.thumb},materialNames[i][lang==='en'?1:0])}${materialNames[i][lang==='en'?1:0]}</button>`).join('')}</div></div></div>
${window.AliceToolStory.fabricBreakdown(lang)}
<div class="fold-study"><div><h4>${t('布面褶皱','Cloth folds')}</h4><p>${t('拖动分界线，对照褶皱前后的针脚与配件。','Slide the divider to follow the stitches and trims across the fold.')}</p></div>
${compare('wrinkleBefore','wrinkleAfter','褶皱带动贴布与针脚。刚性配件随表面转向。','The patch and stitches follow the crease. Rigid trims rotate with the surface.')}</div>
</section>
`)}

${section('works','作品集','Gallery','','',`
${window.AliceToolStory.featuredWorks(lang)}
<h3 class="ts-catalogue-title">${t('作品与工艺研究档案','Catalogue of works and studies')}</h3>
<p class="ts-catalogue-note">${t('48 个条目中有 6 件参考重建、5 件工坊道具和 11 项基于游戏原网格的布料研究。每项附制作来源。','The 48 entries include six reference reconstructions, five workshop props and eleven fabric studies on existing game meshes. Each entry credits its source.')}</p>
<div class="works-catalogue">
<div class="gallery-toolbar"><div class="filter-row" aria-label="${t('作品类别','Work categories')}"><button class="filter" data-filter="all" aria-pressed="true">${t('全部','All')}</button>${[...new Set(W.map(w=>w.category))].map(c=>`<button class="filter" data-filter="${esc(c)}" aria-pressed="false">${esc(category(W.find(w=>w.category===c)))}</button>`).join('')}</div><div class="search-row"><input type="search" id="work-search" placeholder="${t('搜索作品或工艺','Search works or crafts')}" aria-label="${t('搜索作品','Search works')}"><span class="gallery-count" aria-live="polite"></span></div></div><div class="gallery" id="work-gallery"></div><nav class="gallery-pager" aria-label="${t('目录翻页','Catalogue pages')}"></nav></div>
`)}

${section('trial','用户测试','User testing','','',window.AliceToolStory.trial(lang))}

${section('results','工具对照与验证','Tool comparison and validation','','',window.AliceToolStory.results(lang)+`
<h3 class="ts-history-title">${t('工具的演变','Tool development')}</h3>
<ol class="ts-path-flow"><li><b>2026.04–06</b><span>${t('Alice 的材料与针脚实验','Fabric and seam studies for Alice')}</span></li>
<li><b>2026.09–10</b><span>${t('把工艺做成独立工作台','Craft tools become a standalone workbench')}</span></li>
<li><b>2026.11</b><span>${t('1.0.1 版通过跨项目道具导入验证','Version 1.0.1 tested with cross-project prop imports')}</span></li></ol>
<p class="ts-input-note">${t('验证环境：macOS，Unity 6.3 / URP 17.3 与 Unity 6.5 / URP 17.5。','Tested on macOS with Unity 6.3 / URP 17.3 and Unity 6.5 / URP 17.5.')}</p>
`)}

${section('bridge','游戏道具','Game props','','',`
${window.AliceWorkshopProps.render('toolkit',lang)}
<p class="prop-more"><a class="text-link" href="#work-gamecraft-1">${t('角色布料研究 · Alice','Character textile study · Alice')}</a></p>
`)}
${resultSection(t('串珠性能验证','Bead performance test'),
    t('同一块珠板上，将逐颗绘制与合批绘制作对照。Unity 编辑器预览为 900 × 650，预热 4 帧后，测量拖动一行珠子时的 20 帧。','The same bead board was drawn individually and in batches in a 900 × 650 Unity Editor preview. After four warm-up frames, I measured 20 frames while dragging a row.'),
    window.AliceToolStory.beadResults(lang,resultPhoto))}
`}

function game(){
const story = window.AliceGameStory.forLanguage(lang,sketch,captureWipe,gameSound);
const workshop = workshopAtmosphere();
const points=(...items)=>`<ul class="mending-points">${items.map(([zh,en])=>`<li>${t(zh,en)}</li>`).join('')}</ul>`;
return `
<header id="overview" data-thread-chapter data-thread-start class="project-opening">${openingMedia('alice','Alice, Mending Workshop','alice-line-v7')}<div class="hero-intro opening-copy"><h2 class="project-overview-title">${t('项目概览','Overview')}</h2><p class="lead">${t('这是一个从手缝玩偶 Alice 开始的修补游戏。玩家在同一张工作台上完成两份委托。','A repair game inspired by Alice, the doll I sewed by hand. Two commissions share one work mat.')}</p>
${para('我负责修补玩法和声音交互。两份委托都从同一个问题开始：修心爱的旧玩具时，哪些地方应该留下？','I designed the repair gameplay and audio interactions. Both commissions start with one question: when you mend a much-loved toy, which details should stay?')}
<p class="project-connection">${t(
    `玩家在同一张桌旁使用<a href="#workshop-pieces">工作垫、工具袋、针法手册、窗帘和营业挂牌</a>。五件道具都出自我的 Unity 布艺工具 <a href="${href('toolkit')}">Textile Studio</a>。`,
    `The <a href="#workshop-pieces">mat, tool organiser, stitch handbook, curtain and open sign</a> all came from <a href="${href('toolkit')}">Textile Studio</a>, my Unity workbench.`
)}</p>
<p class="project-connection"><a href="#demo">${t('查看实机画面与下载 Mac 试玩版','View gameplay captures and download the Mac demo')} ↓</a></p>
</div><div class="overview-exhibits">
${story.overview(`<div class="craft-origins">${photo('alicePhysical',t('手缝原作','Hand-sewn Alice'))}${photo('aliceCurrent',t('游戏模型','Game model'))}</div>`)}
${window.AliceDollOrbit.gallery(lang)}
${story.props()}</div></header>

${section('arrival','游戏玩法 <small>两份委托</small>','Gameplay <small>The two commissions</small>','','',`
${story.arrival()}
<section class="section commission-case" id="alice" aria-labelledby="alice-title"><h3 id="alice-title">${t('1. Mina 的布偶 Alice','1. Mina’s doll, Alice')}</h3>
<div class="section-body">
${story.route('alice')}
${commissionStep("1. 补回脸颊","1. Pack the cheek",points(["填入四小团棉花。","Add four tufts of cotton."],["用填充棒轻压到两边脸颊对称。","Press gently until the cheeks match."]),photo("fill100",t("整理后的脸颊","Cheek after packing")))}
${photo('aliceFill',t('棉花袋与填充棒','Cotton bag and packing stick'))}
${commissionStep("2. 缝合裂口","2. Close the tear",points(["沿同一侧的布褶入针、出针。","Enter and exit through one fold."],["交替换边，完成六组藏针。","Alternate sides for six ladder stitches."]),photo("aliceSew",t("沿布褶落针","Needle placement along the fold")))}
${commissionStep("3. 收线打结","3. Tie off the seam",points(["剪出线尾，慢拉到蓝色张力区。","Cut a working tail and pull into the blue tension band."],["稳住后松手。打结，剪短余线。","Hold, release, knot and trim."]),photo("aliceTension",t("慢拉时的张力条","The tension band while pulling")))}
${commissionStep("4. 挑一只新眼睛","4. Fit a new eye",points(["从盒里选纽扣，放到脸颊上。","Choose a button and place it on the cheek."],["按扣孔数量翻开手册。","Open the handbook to its hole pattern."]),story.figure("button-tin","桌上的纽扣盒","The button tin"))}
${commissionStep("5. 缝上纽扣","5. Sew on the button",points(["每对孔缝四次。四孔扣依次缝两对。","Sew each pair four times. A four-hole button takes two pairs."],["收线打结，轻拉试一试。","Knot the thread and gently tug."]),photo("aliceButton",t("固定后的四孔纽扣","Secured four-hole button")))}
${commissionStep("6. 送 Alice 回家","6. Send Alice home",points(["修补通过检查后，Alice 坐起来挥手。","Alice sits up and waves once the repair passes its check."],["把玩偶装盒，封口寄回。","Pack the doll, seal the box and send her home."]),photo("aliceComplete",t("修好后的 Alice","Alice after repair")))}
${photo('aliceSend',t('寄回前的确认','Ready for dispatch'))}
</div></section>
<section class="section commission-case" id="panda" aria-labelledby="panda-title"><h3 id="panda-title">${t('2. 面包店的小国王熊猫','2. The bakery’s Little King Panda')}</h3>
<div class="section-body">
${story.route('panda')}
${commissionStep("1. 逐行挑回线圈","1. Recover the loops",points(["用两个针目扣稳住活线圈。","Secure the live loops with two markers."],["对准钩尖，逐行挑回六行。失误只重试当前行。","Align the hook and recover six rows. A miss repeats one row."]),photo("pandaLoops",t("耳朵边的钩针","Hook at the edge of the ear")))}
${commissionStep("2. 补棉、闭耳","2. Close the ear",points(["补三团棉花，轻压两次。","Add three tufts and press twice."],["用六组藏针合拢耳朵，收紧、回结、藏尾。","Close with six ladder stitches. Tension, knot and hide the tail."]),photo("pandaEar",t("耳部的缝口","The ear seam")))}
${commissionStep("3. 缝回旧皇冠","3. Anchor the crown",points(["摆正帽边。每针先穿皇冠，再进头顶布面。","Align the hem. Pass through the crown, then the head fabric."],["缝四次，两侧锁结。","Make four loops and secure both sides."]),photo("pandaCrown",t("皇冠底边","The crown hem")))}
${commissionStep("4. 固定旧亮片","4. Secure the sequin",points(["放平亮片，从中心孔穿入，从外缘布面穿回。","Lay the sequin flat. Pierce the centre and return just outside the rim."],["缝三道固定针，藏结修线。","Secure with three stitches and bury the knot."]),story.figure("cheek-sequin","从中心孔到外缘","Centre-to-rim stitch"))}
${commissionStep("5. 轻拉三处","5. Test three repairs",points(["依次轻拉耳朵、皇冠和亮片。","Tug the ear, crown and cheek sequin in turn."],["三处都牢固后，小国王动动耳朵。","When all three hold, Panda wiggles its ears."]),story.figure("return-check","轻拉亮片","Testing the sequin"))}
${commissionStep("6. 寄回面包店","6. Return to the bakery",points(["三处轻拉检查都通过后，玩偶就能装盒。","The parcel is ready once all three repairs pass their tug checks."],["合上盒盖，封好寄回。","Close and seal the parcel."]),story.figure("bakery-parcel","寄回的包裹","The return parcel"))}
</div></section>
${story.transfer()}`)}

${section('play','游戏玩法 <small>工具与针法</small>','Gameplay <small>Tools and stitches</small>','','',`
${story.preparation(repairMethod(mechanics[2],2))}
<div class="repair-methods">${[0,1,3].map(i=>repairMethod(mechanics[i],i)).join('')}${story.tieOff()}</div>
${story.finishing(repairMethod(mechanics[4],4))}
`)}

${section('doll','技术设计','Technical Design','','',story.technical(cheekComparison(),workshop.comparison))}
${section('mechanics','反馈','Feedback','','',story.feedback(workshop.recording))}
${section('accessibility','无障碍','Accessibility','','',story.accessibility(
    captureWipe(
        img(M.clothEntry,t('等待确认入针','Entry pending')),img(M.clothExit,t('出针后记入针数','Exit confirms the stitch')),
        t('等待确认入针','Entry pending'),t('出针后记入针数','Exit confirms the stitch'),M.clothEntry.width+'/'+M.clothEntry.height),
    photo('accessibility',t('两份委托共用的辅助设置','Comfort settings for both commissions'))
))}
${section('demo','游戏演示','Game demo','','',gameDemo())}
${keyboardResults()}
`}

const materialNames=[['细棉','Fine cotton'],['粗麻','Coarse linen'],['平针','Jersey'],['罗纹','Rib knit'],['粗毛线','Bulky yarn'],['毛毡','Felt'],['短绒','Short pile'],['缎面','Satin'],['Alice 身体','Alice body'],['Alice 包边','Alice binding'],['游戏头发','Game hair'],['金色头发','Golden hair']];
const mechanics=[
    {id:'stitch',sketch:'ladder-entry',foley:'needle',still:'aliceSew',name:['缝合裂口','Sew the tear'],actions:[['入针','Enter'],['出针','Exit'],['换边','Cross sides']],sound:['入针时轻响，随后是线穿布声。','A prick on entry, then the thread sliding through.']},
    {id:'tension',sketch:'return-check',foley:'scissors',still:'aliceTension',name:['拉紧缝口','Draw the seam closed'],actions:[['慢拉','Pull slowly'],['在蓝区稳住','Hold in blue'],['松手','Release']],sound:['听剪线声和松手时短促的抽线声。','A snip, then a short slide as the thread settles.']},
    {id:'fill',sketch:'fill-cheek',foley:'packing',still:'aliceFill',name:['补回脸颊','Pack the cheek'],actions:[['取棉','Take a tuft'],['塞入','Fill'],['轻压','Press']],sound:['工具碰桌轻响，压进棉花时变沉。','A tap on the desk, a muffled press into cotton.']},
    {id:'loops',foley:'loop-recovery',sketch:'loop-check',still:'pandaLoops',name:['挑回脱落的线圈','Pick up a dropped loop'],actions:[['固定活线圈','Clip the loops'],['W / S 对准','Align with W / S'],['空格转钩','Turn with Space']],sound:['竹钩拿起时轻响，每行收好后线轻轻滑动。','A click as the hook lifts, then yarn sliding at each row.']},
    {id:'button',foley:'button-sewing',sketch:'button-set',still:'aliceButton',name:['检查针脚','Check the stitches'],actions:[['穿过一对孔','Sew the pair'],['打结','Knot'],['轻拉检查','Tug to test']],sound:['听针入孔和拉线穿出的两个声音。','Listen for the needle entering and the thread pulling through.']}
];
let galleryFilter='all', query='', activeModal=null, modalIndex=0, lastFocus=null, galleryPage=0;
const worksPerPage=9;
function render(){

document.documentElement.lang=lang==='en'?'en':'zh-CN';
mountView();
if(document.getElementById('material-stage'))showMaterial(0);
if(document.getElementById('work-gallery'))renderGallery();
document.querySelectorAll('[data-print]').forEach(b=>b.onclick=printPage);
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
window.AliceSequences?.mount(document.getElementById('main'), lang);
mountReader();
}
function switchLanguage(nextLanguage) {
    if (lang === nextLanguage) return;
    const nextUrl = new URL(location.href);
    nextUrl.searchParams.set('lang',nextLanguage);
    const activeLink = document.querySelector('.thread-nav a[aria-current="location"]');
    const chapter = activeLink && document.getElementById(activeLink.hash.slice(1));
    // Follow the same reading line as the chapter rail, including on the compact layout.
    const line = Math.min(128, document.documentElement.clientHeight * .18);
    const hit = document.elementFromPoint(innerWidth/2, Math.ceil(line))?.closest('main [id]');
    const oldAnchor = chapter?.contains(hit) ? hit : chapter;
    const rect = oldAnchor?.getBoundingClientRect();
    const fraction = rect?.height ? (line-rect.top)/rect.height : 0;
    const atStart = window.scrollY < 2;
    if (!nextUrl.hash && !atStart && chapter) nextUrl.hash=chapter.id;
    try { localStorage.setItem('alice-language', nextLanguage); } catch {}
    try { history.replaceState(history.state, '', nextUrl.href); }
    catch { location.replace(nextUrl.href); return; }
    const material = document.querySelector('[data-material][aria-pressed="true"]')?.dataset.material;
    const demoIndex = document.querySelector('portfolio-demo-gallery')?.index;
    lang = nextLanguage;
    render();
    if(Number(material)>0)showMaterial(Number(material));
    if (demoIndex > 0) document.querySelector('portfolio-demo-gallery')?.show(demoIndex, false);
    // The site chrome restores its back link after this dispatch. Measure the rebuilt page afterwards.
    requestAnimationFrame(() => {
        if (lang !== nextLanguage || location.hash !== nextUrl.hash) return;
        if (atStart) { window.scrollTo({top:0, behavior:'instant'}); return; }
        const anchor = oldAnchor && document.getElementById(oldAnchor.id);
        if (!anchor) return;
        const translated = anchor.getBoundingClientRect();
        window.scrollBy({top:translated.top+fraction*translated.height-line, behavior:'instant'});
    });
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

async function printPage(){
    preparePrint();
    const images=[...document.querySelectorAll('main img[src]')];
    await Promise.all(images.map(img=>img.decode().catch(()=>{})));
    window.print();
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
    const label = materialNames[index][lang === 'en' ? 1 : 0];
    window.AliceMaterialOrbit.mount(document.getElementById('material-stage'), material, label, lang);
    document.getElementById('material-name').textContent=label;
    document.querySelector('.material-position').textContent=(index+1)+' / '+D.materials.length;
    document.querySelectorAll('[data-material]').forEach((button,i) => button.setAttribute('aria-pressed', i === index));
}
function renderGallery(){
    const matches=W.filter(w=>(galleryFilter==='all'||w.category===galleryFilter)&&(!query||[w.title,w.titleEn,w.description,w.descriptionEn,w.category].join(' ').toLowerCase().includes(query)));
    const pages=Math.ceil(matches.length/worksPerPage);
    galleryPage=Math.max(0,Math.min(galleryPage,pages-1));
    document.getElementById('work-gallery').innerHTML=matches.length?matches.map((w,index)=>{
        const pageClass = Math.floor(index/worksPerPage) === galleryPage ? '' : ' off-page';
        return `<button class="work-card${pageClass}" data-work="${w.id}" id="work-${w.id}"><div class="work-image">${img({...w.images[0],src:w.images[0].thumb},title(w))}</div><div class="work-info"><div><h3>${esc(title(w))}</h3><p>${esc(category(w))}${w.status==='historical'?' · '+t('开发档案','Archive'):''}</p></div><span>${w.images.length>1?String(w.images.length).padStart(2,'0')+' ↗':'↗'}</span></div></button>`;
    }).join(''):`<p class="empty-results">${t('没有匹配的作品，试试另一个关键词。','No matching works. Try another search.')}</p>`;
    document.querySelector('.gallery-count').textContent=`${matches.length} / ${W.length} ${t('件作品','works')}`;
    const pager=document.querySelector('.gallery-pager');
    pager.innerHTML=pages<2?'':Array.from({length:pages},(_,i)=>`<button data-catalogue-page="${i}" aria-label="${t('第 ','Page ')}${i+1}" ${galleryPage===i?'aria-current="page"':''}>${i+1}</button>`).join('');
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
    const clip=D.clips[id], label=t(...name);
    const visual=clip
        ? `<video controls playsinline preload="none" width="${M[clip.poster].width}" height="${M[clip.poster].height}" data-poster="${M[clip.poster].src}" aria-label="${esc(label)}" aria-describedby="sound-${id}"><source src="${clip.src}" type="video/mp4"><a href="${clip.src}">${label}</a></video><div class="print-only">${img(M[still],label)}</div>`
        : `<button class="image-button" data-image="${still}" aria-label="${esc(label)}">${img(M[still],label)}</button>`;
    return `<article class="repair-method" id="repair-${id}" aria-labelledby="mechanic-${index}">
        <h3 id="mechanic-${index}" class="sketched-label">${sketch(mechanic.sketch,'assets/repair-sketches')}${label}</h3><div class="video-layout"><div class="video-copy">
            <ol class="repair-actions">${actions.map(words=>`<li>${t(...words)}</li>`).join('')}</ol>
            ${clip?`<div class="repair-listening"><p class="repair-sound" id="sound-${id}">${t(...sound)}</p>
                ${foley?gameSound(foley,mechanic.name[0]+' · 实机原声',mechanic.name[1]+' · game audio'):''}</div>`:''}
        </div><div>${visual}</div></div></article>`;
}
function workshopAtmosphere() {
    const {film, comparisons} = window.ALICE_WORKSHOP_MEDIA;
    const cues = film.cues.map(({seconds, label}) => {
        const time = '0:' + String(seconds).padStart(2, '0');
        const listen = t('试听', 'Play');
        return `<button type="button" data-window-cue="${seconds}" aria-controls="window-video" aria-label="${esc(listen+' · '+time+' · '+label[lang])}"><span class="cue-time">${time}</span> ${label[lang]}</button>`;
    }).join('');
    const [weather,timeOfDay]=comparisons.groups;
    const baseline=weather.images[0], baseLabel=t('晴天 14:00','Clear · 14:00');
    const presets=[
        [weather.images[1],t('阴天 14:00','Overcast · 14:00')],
        [weather.images[2],t('雨天 14:00','Rain · 14:00')],
        [timeOfDay.images[1],t('晴天 17:00','Clear · 17:00')],
        [timeOfDay.images[2],t('晴天 22:00','Clear · 22:00')]
    ];
    const [first,firstLabel]=presets[1];
    const controls=presets.map(([view,label],i)=>`<button type="button" data-climate-choice="${i}" data-src="${view.src}" data-label="${esc(label)}" aria-controls="weather-plate" aria-pressed="${i===1}">${label}</button>`).join('');
    const zoom=(side,view,label)=>`<button type="button" data-climate-side="${side}" data-workshop-src="${view.src}" data-caption="${esc(label)}" aria-label="${esc(t('放大','Enlarge')+' · '+label)}"><span>${label}</span><span aria-hidden="true"> ↗</span></button>`;
    const printViews=[[baseline,baseLabel],...presets].map(([view,label])=>`<figure><img width="1440" height="1000" src="${view.src}" alt="${esc(label)}" loading="lazy"><figcaption>${label}</figcaption></figure>`).join('');
    const comparison=`<section id="workshop-weather" class="workshop-comparisons"><h3>${comparisons.title[lang]}</h3>
        <p>${t('同一机位、双窗敞开。选一种天气或时刻，拖动分界线比较街面反光。','Same camera, both windows open. Choose a view and drag the divider to compare the street reflections.')}</p>
        <alice-weather-comparison data-climate-lang="${lang}">
            <div class="climate-choices" role="group" aria-label="${t('选择对照画面','Choose comparison view')}">${controls}</div>
            <div class="climate-wipe browse-frame" id="weather-plate" style="--weather-split:50%">
                <img class="climate-alternative" src="${first.src}" width="1440" height="1000" decoding="async" loading="lazy" alt="${firstLabel}">
                <img class="climate-base" src="${baseline.src}" width="1440" height="1000" decoding="async" loading="lazy" alt="${baseLabel}">
                <i aria-hidden="true"></i>
                <input type="range" min="0" max="100" value="50" aria-label="${t('左侧晴天画面的显示比例','Width of the clear afternoon view')}" aria-describedby="climate-views">
                ${window.AliceBrowse.arrows(t('上一种天气或时段','Previous weather or time'),t('下一种天气或时段','Next weather or time'),'weather-plate')}
            </div>
            <div class="climate-views" id="climate-views">${zoom('base',baseline,baseLabel)}${zoom('view',first,firstLabel)}</div>
            <span class="climate-status" aria-live="polite"></span>
            <p class="climate-note">${t('游戏中的挂钟每次可调 15 分钟。','The workshop clock advances in 15-minute steps.')}</p>
        </alice-weather-comparison>
        <div class="climate-print">${printViews}</div></section>`;
    const recording = `<section id="window-recording" class="window-study"><h3>${film.title[lang]}</h3>
            <p id="window-sound">${t('雨天 13:00，游戏原声。双窗敞开时雨声清亮，合上玻璃后变闷。','13:00, rain, game audio only. Open both windows for a brighter patter. Close the glass to muffle it.')}</p>
            <figure class="window-film"><video id="window-video" controls playsinline preload="none" width="1280" height="720" data-poster="${film.poster.src}" aria-label="${esc(film.title[lang])}" aria-describedby="window-sound">
                <source src="${film.src}" type="video/mp4"><a href="${film.src}">${film.title[lang]}</a></video>
                <img class="window-print" src="${film.poster.src}" loading="lazy" alt="${esc(film.title[lang])}">
                <figcaption><div class="window-cues" role="group" aria-label="${t('按窗扇状态试听','Listen by window position')}">${cues}</div></figcaption></figure></section>`;
    return {recording, comparison};

}
function bindImages(){document.querySelectorAll('[data-work]').forEach(b=>b.onclick=()=>{const w=work(b.dataset.work);openModal({title:title(w),description:desc(w),provenance:lang==='en'?w.provenance:w.provenanceZh,images:w.images,kind:category(w)})});document.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{const key=b.dataset.image;if(!M[key])return;const fig=b.closest('figure');let caption=fig?.querySelector('figcaption')?.textContent?.replace('↗','').trim()||b.dataset.caption||b.querySelector('img')?.alt||t('Unity 项目截图','Unity project capture');openModal({title:caption,description:'',provenance:'',images:[M[key]],kind:page==='toolkit'?'Textile Studio':'Alice · Game'})})}
function openWorkshopView(button) {
    const caption = button.dataset.caption;
    const view = {src: button.dataset.workshopSrc, thumb: button.dataset.workshopSrc};
    openModal({title:caption, description:'', provenance:'', images:[view], kind:t('工坊','Workshop')});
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
        const name=view.caption || t('视图 ','View ')+(i+1);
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
        const aside = target.closest('details');
        if (aside) aside.open = true;
        const hiddenPanel = target.closest('[hidden][data-ts-panel], .prop-detail[hidden]');
        if (hiddenPanel) document.querySelector('button[aria-controls="' + CSS.escape(hiddenPanel.id) + '"]')?.click();
        const needsReveal=!!target.closest('.sequence-panel[hidden]');
        window.AliceSequences?.reveal(target);
        if(initial||aside||needsReveal||hiddenPanel||deepWork)target.scrollIntoView({block:'start',behavior:'instant'});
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
        const kind=page==='game'?'Alice · Mending Workshop':'Textile Studio';
        openModal({title:images[start].caption,description:'',provenance:'',images,kind},start);
    }
});
document.addEventListener('portfolio-language-change', event => {
    if (event.detail === 'en' || event.detail === 'zh') switchLanguage(event.detail);
});
render();
openFragment(true);
})();
