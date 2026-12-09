/* The workshop map pairs each exported textile with its actual in-game close-up. */
(() => {
    const pieces = [
        { key:'mat', work:'remake-01_WorkMat', model:'mat-model', room:'mat-room', point:[39,93], name:'Work mat',
          made:'Coloured thread grid and soft binding.', used:'Holds the toy steady during stitching.' },
        { key:'organiser', work:'remake-02_Organizer', model:'organiser-model', room:'organiser-room', point:[84,56], name:'Tool organiser',
          made:'Felt pockets blanket-stitched to linen.', used:'Pick up the scissors and return them to the pocket.' },
        { key:'handbook', work:'remake-03_NeedleBook', model:'handbook', room:'handbook-room', point:[71,74], name:'Stitch handbook',
          made:'Linen cover, backstitched title and a burgundy strap.', used:'Open the book at the desk for five stitch lessons.' },
        { key:'curtain', work:'remake-04_Curtain', model:'curtain-model', room:'curtain-room', point:[26,37], name:'Curtain',
          made:'Red loops bind the folded cloth.', used:'Hangs to the left of the two window frames.' },
        { key:'sign', work:'remake-05_OpenSign', model:'sign-model', room:'sign-room', point:[94,78], name:'Open sign',
          made:'Knitted base with three-ply lettering.', used:'Lift it from the yellow pocket and hang it at the window.' }
    ];
    const root='assets/story-game/';
    const initialKey=new URLSearchParams(location.search).get('piece');
    let selected=pieces.findIndex(p=>p.key===initialKey);
    if(selected<0)selected=0;

    function overview() {

        const labels=pieces.map(piece=>{
            const name=piece.name;
            return `<li><a href="#prop-detail-${piece.key}"><img src="${root}${piece.model}.webp" width="100" height="70" loading="lazy" decoding="async" alt=""><span>${name}</span></a></li>`;
        }).join('');
        return `<div class="workshop-origins"><p>I made these five workshop props in my Unity textile tool.</p>
            <ul role="list">${labels}</ul></div>`;
    }

    function render(page) {

        const isGame=page==='game';
        const groupName='Choose a prop';
        const select=(piece,n,pin=false)=>{
            const location=piece.key==='sign' ? 'Open sign storage' : piece.name;
            const style=pin?`style="left:${piece.point[0]}%;top:${piece.point[1]}%"`:'';
            return `<button type="button" class="${pin?'prop-pin':'prop-choice'}" data-piece-index="${n}" ${style} aria-controls="prop-detail-${piece.key}" aria-pressed="${n===selected}" aria-label="${pin?location:piece.name}"><span class="prop-number" aria-hidden="true">${n+1}</span>${pin?'':piece.name}</button>`;
        };
        function photo(file,caption,type,showCaption=true) {
            const label=type==='model'?'Made in the studio':'At the repair desk';
            return `<figure class="prop-${type}"><span class="prop-view-label">${label}</span><button type="button" data-story-image="${root}${file}.webp" data-caption="${caption}" aria-label="Enlarge · ${caption}"><img src="${root}${file}.webp" loading="lazy" decoding="async" alt="${caption}"></button>${showCaption?`<figcaption>${caption}</figcaption>`:''}</figure>`;
        }
        const panels=pieces.map((piece,n)=>{
            const next=isGame?`toolkit.html#work-${piece.work}`:`game.html?piece=${piece.key}#workshop-pieces`;
            const isGameMat=isGame&&piece.key==='mat';
            return `<div class="prop-detail" id="prop-detail-${piece.key}" ${selected===n?'':'hidden'}>
                <h3>${piece.name}</h3>
                <div class="browse-frame browse-side-rails"><div class="prop-pair browse-slide">${photo(piece.model,piece.made,'model',!isGameMat)}${photo(piece.room,piece.used,'closeup')}</div>
                    ${window.AliceBrowse.arrows('Previous prop','Next prop','workshop-prop-gallery')}</div>
                ${isGameMat?'':`<a class="text-link" href="${next}">${isGame?'Inspect the original artwork':'Locate it in the game'}</a>`}
            </div>`;
        }).join('');
        const scene=window.ALICE_MEDIA.media.gameRoom;
        const map=isGame?`<div class="prop-map" role="group" aria-label="Prop locations in the workshop"><img width="${scene.width}" height="${scene.height}" alt="The curtain at the window, mat and book on the desk, and tool pockets on the right wall." src="${scene.thumb}" srcset="${scene.thumb} 720w, ${scene.src} ${scene.width}w" sizes="auto, (max-width: 660px) 90vw, 600px" loading="lazy">${pieces.map((piece,n)=>select(piece,n,true)).join('')}</div>`:'';
        return `<alice-prop-atlas class="prop-atlas ${isGame?'prop-at-desk':'prop-in-studio'}">
            ${map}<div class="prop-choices" role="group" aria-label="${groupName}">${pieces.map((piece,n)=>select(piece,n)).join('')}</div>
            <div class="prop-details" id="workshop-prop-gallery">${panels}</div><span class="prop-announcement" aria-live="polite"></span>
        </alice-prop-atlas>`;
    }
    class PropAtlas extends HTMLElement {
        connectedCallback() {
            this.onclick=event=>{
                const button=event.target.closest('[data-piece-index],[data-browse-step]');
                if(!button)return;
                const step=Number(button.dataset.browseStep);
                selected=step?(selected+step+pieces.length)%pieces.length:Number(button.dataset.pieceIndex);
                const piece=pieces[selected];
                this.querySelectorAll('[data-piece-index]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.pieceIndex)===selected)));
                this.querySelectorAll('.prop-detail').forEach((panel,index)=>panel.hidden=index!==selected);
                if(step)this.querySelector(`.prop-detail:not([hidden]) [data-browse-step="${step}"]`).focus({preventScroll:true});
                this.querySelector('.prop-announcement').textContent=piece.name;
                // Keep a bookmarked location accurate when another object is selected on this map.
                const url=new URL(location.href);
                if(url.searchParams.has('piece')){
                    url.searchParams.set('piece',piece.key);
                    try{history.replaceState(history.state,'',url.href);}catch{}
                }
            };
        }
    }
    customElements.define('alice-prop-atlas',PropAtlas);
    window.AliceWorkshopProps={render,overview};
})();
