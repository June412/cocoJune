/* Game captures from the project presentation, paired with their uncropped views. */
(() => {
    'use strict';
    const root = 'assets/story-game/';
    const pictures = {
        "torn-cheek": [608, 342, "torn-cheek-full"],
        "loose-ear": [1260, 708, "loose-ear-full"],
        "unwrap": [840, 469, "unwrap-full"],
        "mina-note": [840, 503, "mina-note-full"],
        "cotton-bag": [685, 715, "cotton-bag"],
        "packing-stick": [755, 238, "packing-stick"],
        "handbook": [773, 1050, "handbook"],
        "spool": [865, 390, "spool"],
        "pincushion": [655, 432, "pincushion"],
        "thread-eye": [1000, 588, "thread-eye"],
        "thread-align": [990, 464, "thread-align-full"],
        "crown": [840, 499, "crown-full"],
        "cheek-sequin": [423, 260, "cheek-sequin-full"],
        "ear-surface": [348, 198, "ear-surface-full"],
        "ear-shells": [348, 198, "ear-shells-full"],
        "dress-grid": [555, 351, "dress-grid-full"],
        "dress-knit": [555, 351, "dress-knit-full"],
        "seam-thread": [488, 290, "seam-thread-full"],
        "seam-cut": [488, 290, "seam-cut-full"],
        "seam-closed": [488, 290, "seam-closed-full"],
        "pane-closed": [730, 440, "pane-closed-full"],
        "pane-turned": [730, 440, "pane-turned-full"],
        "cheek-before": [145, 80, "cheek-before-full"],
        "cheek-after": [145, 80, "cheek-after-full"],
        "hole-entry": [248, 166, "hole-entry-full"],
        "hole-exit": [248, 166, "hole-exit-full"],
        "hole-route": [348, 303, "hole-route-full"],
        "prompt-upper": [765, 361, "prompt-upper-full"],
        "prompt-lower": [840, 347, "prompt-upper-full"],
        "controller-a": [342, 116, "controller-a-full"],
        "controller-cross": [342, 116, "controller-cross-full"],
        "feedback-log": [725, 145, "feedback-log-full"],
        "felt-prick": [788, 308, "felt-prick-full"],
        "press-sound": [1024, 451, "press-sound-full"],
        "snip-sound": [738, 290, "snip-sound-full"],
        "scissor-pocket": [1920, 1080, "scissor-pocket"],
        "window-sound": [1920, 1080, "window-sound"],
        "speaker": [1920, 1080, "speaker"],
        "knit-near": [750, 375, "dress-knit-full"],
        "knit-far": [192, 96, "knit-far-full"],
        "toy-alice": [495, 865, "toy-alice"],
        "toy-panda": [830, 696, "toy-panda"],
        "mat-model": [1050, 845, "mat-model"],
        "organiser-model": [711, 1050, "organiser-model"],
        "curtain-model": [663, 1050, "curtain-model"],
        "sign-model": [1050, 950, "sign-model"],
        "mat-room": [1200, 754, "mat-room"],
        "organiser-room": [1200, 754, "organiser-room"],
        "handbook-room": [1200, 754, "handbook-room"],
        "curtain-room": [1200, 754, "curtain-room"],
        "sign-room": [1200, 754, "sign-room"],
        "fill-cheek": [880, 434, "fill-cheek"],
        "ladder-entry": [480, 312, "ladder-entry"],
        "tension-band": [997, 539, "tension-band"],
        "working-snip": [464, 302, "working-snip"],
        "button-tin": [847, 854, "button-tin"],
        "button-set": [608, 342, "button-set"],
        "alice-reply": [880, 538, "alice-reply"],
        "loop-check": [880, 527, "loop-check"],
        "ear-seam": [672, 410, "ear-seam"],
        "return-check": [840, 389, "return-check"],
        "bakery-parcel": [840, 473, "bakery-parcel"],
        "hook-tip": [280, 116, "hook-tip"],
        "manual-two-holes": [1600, 1072, "manual-two-holes"],
        "manual-four-holes": [1600, 1072, "manual-four-holes"],
        "manual-two-holes-en": [1600, 1072, "manual-two-holes-en"],
        "manual-four-holes-en": [1600, 1072, "manual-four-holes-en"],
        "ear-desk-off": [652, 318, "ear-desk-off"],
        "ear-desk-on": [652, 318, "ear-desk-on"],
        "needle-unlit": [312, 202, "needle-unlit-full"],
        "needle-bounce": [312, 202, "needle-bounce-full"]
    };
    const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

    function createStory(sketch, captureWipe, gameSound) {

        const image = (id, description) => {
            const [width,height,full] = pictures[id];
            const caption = escape(description);
            return `<button type="button" class="story-image" data-story-image="${root}${full}.webp" data-caption="${caption}" aria-label="${escape('Enlarge image')} · ${caption}"><img src="${root}${id}.webp" width="${width}" height="${height}" alt="${caption}" loading="lazy" decoding="async"></button>`;
        };
        const figure = (id, en) => {
            const caption=en;
            return `<figure class="story-figure">${image(id,caption)}<figcaption>${escape(caption)}</figcaption></figure>`;
        };
        const figures = (...group) => `<div class="story-figures" style="--views:${group.length}">${group.join('')}</div>`;
        const compare = (before, after, left, right) => {
            const [width, height] = pictures[before];
            const plate = (id,label) => `<img src="${root}${id}.webp" width="${pictures[id][0]}" height="${pictures[id][1]}" alt="${escape(label)}" loading="lazy" decoding="async">`;
            return captureWipe(plate(before,left),plate(after,right),left,right,width+'/'+height);
        };
        const bullets = (...items) => `<ul class="mending-points">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
        const row = (id,title,body,media) => `<article class="story-row" id="${id}"><div class="story-description"><h3>${title}</h3>${Array.isArray(body) ? bullets(...body) : `<p>${body}</p>`}</div><div class="story-evidence">${media}</div></article>`;
        const settingsTable = (headings, rows) => `<table class="mending-table"><thead><tr>${headings.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead><tbody>${rows.map(([key,value]) => `<tr><th scope="row">${key}</th><td>${value}</td></tr>`).join('')}</tbody></table>`;

        function overview(originals) {
            const refs = [
                ['ref-restory','ReStory','© Mandragora','The damage sets the order of work.'],
                ['ref-assemble','Assemble with Care','© ustwo games','The owner gives the object its history.'],
                ['../portfolio/coraline-reference','Coraline','© LAIKA, LLC.','The miniature sets informed the scale of the room. From one chair, a single needle or button can fill the view.']
            ];
            return `<div class="overview-context"><div><h3>Commission 1 · Mina’s doll, Alice</h3><p>Mend the torn cheek and sew on a new button eye, keeping the doll’s smile and ribbon.</p>
                <h3>Commission 2 · Birthday Panda</h3><p>Repair the dropped stitches in the ear and secure the old crown and cheek sequin.</p>${originals}</div>
                <section class="game-references"><h3 data-project-icon="research-paper">Design references</h3><div>${refs.map(([id,title,credit,note])=>`<figure><img src="${root}${id}.webp" width="180" height="132" alt="${escape(title)}" loading="lazy"><figcaption><strong>${title}</strong> ${note}<small>${credit}</small></figcaption></figure>`).join('')}</div></section></div>`;
        }

        function props() {
            return `<section class="story-props" id="workshop-pieces"><h3>Five Toolkit pieces in the game</h3>${window.AliceWorkshopProps.render('game')}</section>`;
        }

        function arrival() {
            const cards=[
                [image('sign-room','The Open sign at the workshop window'),'Open the shop'],
                [image('unwrap','Peeling the parcel tape'),'Unwrap the parcel'],
                [image('mina-note','Mina’s letter to the mender'),'Pin the request'],
                [`<div class="story-damage-pair">${image('torn-cheek','Alice’s missing eye')}${image('loose-ear','Panda’s unravelling ear')}</div>`,'Inspect the damage']
            ];
            return `<div class="story-arrival"><h3>From parcel to repair list</h3><ol class="illustrated-steps" role="list">${cards.map(([visual,title],i)=>`<li${i===2?' id="mina-letter"':''}>${visual}<h4>${title}</h4></li>`).join('')}</ol></div>`;
        }

        function transfer() {
            const rows=[
                ['Damage','A lost button eye and a torn cheek.','Dropped ear loops and loose trimmings.'],
                ['Shared repair','Add stuffing and ladder-stitch the cheek.','Refill the ear and close it with the same stitch.'],
                ['New skill','Pair the holes and fasten a new eye.','Hook up each dropped row and resew the trimmings.'],
            ];
            return `<section class="mending-transfer" id="commission-skills"><h3>Skill progression</h3><table><thead><tr><th scope="col">Commission</th><th scope="col">Alice</th><th scope="col">Panda</th></tr></thead><tbody>${rows.map(([key,a,b])=>`<tr><th scope="row">${key}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></section>`;
        }

        function keyboardCheck() {
            const checks=[
                ['needle-entry','Three stitches','Enter the next hole. The entry is pending.'],
                ['undo-stitch','Cancel · still three','Withdraw and try the hole again.'],
                ['set-stitch','Exit · four','Enter again and exit to commit the fourth stitch.'],
                ['pause-thread','Pause · still four','Open the cue log, return and continue.']
            ];
            return `<ol class="mending-flow">${checks.map(([icon,name,result])=>`<li>${sketch(icon)}<div><strong>${name}</strong><span>${result}</span></div></li>`).join('')}</ol>`;
        }

        function route(toy) {
            const entries=toy==='alice' ? [
                ['fill-cheek','Pack the cheek'],['ladder-entry','Close the tear'],['working-snip','Tie off the seam'],
                ['button-tin','Fit a new eye'],['button-set','Sew on the button'],['alice-reply','Send Alice home']
            ] : [
                ['loop-check','Recover the loops'],['ear-seam','Close the ear'],['crown','Anchor the crown'],
                ['cheek-sequin','Secure the sequin'],['return-check','Test three repairs'],['bakery-parcel','Return to the bakery']
            ];
            return `<alice-commission-route aria-label="Commission steps"><ol>${entries.map(([id,title],i)=>`<li><button type="button" data-commission-step="${i}" aria-controls="${toy}-steps" aria-pressed="${i===0}"><img class="repair-sketch" src="assets/repair-sketches/${id}.png" width="192" height="192" loading="lazy" alt=""><span>${title}</span></button></li>`).join('')}</ol></alice-commission-route>`;
        }

        function preparation(filling) {
            const steps=[
                ['cotton',image('cotton-bag','Bag of cotton')+image('packing-stick','Wooden packing stick'),'Pack the cheek',"Press a tuft of cotton into the cheek."],
                ['book',image('handbook','The stitch handbook'),'Read the stitch guide',"Open the ladder-stitch page."],
                ['rack',image('spool','Spools on the thread rack'),'Choose a thread',"Pick a colour from the rack."],
                ['needle',image('pincushion','Hedgehog pincushion'),'Pick up the needle','Lift a needle from the hedgehog’s back.'],
                ['eye',image('thread-eye','Thread tip at the eye'),'Thread the eye','Align twice. A miss on the second pass keeps the first.']
            ];
            return `<div class="story-workmat"><section class="story-prep" id="before-first-stitch"><h3>Before the first stitch</h3><ol class="tool-thread">${steps.map(([key,visual,title,body])=>`<li class="prep-${key}"><div class="prep-object">${visual}</div><div class="prep-description"><h4>${title}</h4>${key==='eye'?image('thread-align','Confirm when the thread aligns'):''}<p>${body}</p></div></li>`).join('')}</ol></section><div class="story-at-mat">${filling}</div></div>`;
        }

        function tieOff() {
            return row('tie-off','Tie off the working thread','Leave enough thread for the knot. Tie against the cloth and trim the tail.',figure('working-snip', 'Cutting the working strand'));
        }

        function finishing(buttonFilm) {
            const makeButton = crossed => `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="29" fill="#f4dfab" stroke="#946e34" stroke-width="1.5"/><circle cx="32" cy="32" r="24" fill="none" stroke="#b99051"/>${[[22,22],[42,22],[22,42],[42,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.7" fill="#493f30"/>`).join('')}<path d="${crossed?'M22 22L42 42 M42 22L22 42':'M22 22L22 42 M42 22L42 42'}" fill="none" stroke="#95422e" stroke-width="3.3" stroke-linecap="round"/></svg>`;
            const pairing = `<figure class="story-figure"><div class="story-button-options"><div>${makeButton(true)}<small>Opposite holes</small></div><div>${makeButton(false)}<small>Adjacent holes</small></div></div><figcaption>The first pair sets a cross or parallel bars.</figcaption></figure>`;
            const edition = '-en';
            return `<section class="story-finishing"><h3>Button eyes</h3>
                <div class="story-buttons">${figure('button-tin', 'Pick a button')}${pairing}${figure('button-set', 'Check the stitches after four passes per pair')}</div>
                <div class="manual-spreads"><h4>Mending Notes</h4>
                ${figure('manual-two-holes'+edition, 'Two-hole button · Four passes through one pair.')}
                ${figure('manual-four-holes'+edition, 'Four-hole button · Four passes per pair, crossed or parallel.')}</div>
                ${buttonFilm}
                ${row('repair-fasteners','Refit Panda’s crown and sequin','Loop the crown hem four times. Sew three centre-to-rim stitches on the sequin, then tug each repair.',
                    figures(figure('crown', 'Crown hem against the head fabric'),figure('cheek-sequin', 'Sequin centre and outer fabric')))}</section>`;
        }

        function technical(cheek, weather) {
            const timing = `<table class="story-metrics"><caption>Unity Editor · 1920 × 1080 · median frame time</caption>
                 <thead><tr>${['Fixed camera','Shells off','Shells on','Shells drawn'].map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>
                 <tr><th scope="row">Sewing close-up</th><td>21.0 ms</td><td>25.9 ms</td><td>17</td></tr>
                 <tr><th scope="row">Desk view</th><td>47.1 ms</td><td>47.9 ms</td><td>0</td></tr></tbody></table>
                 <p>In the sewing close-up, drawing 17 shells across two surfaces added 4.9 ms to the median frame time. Each row uses one fixed camera.</p>`;
            const closeEar = compare('ear-surface', 'ear-shells', 'Close, surface shading', 'Close, yarn breaks the outline');
            const deskEar = compare('ear-desk-off', 'ear-desk-on', 'Desk, shells disabled', 'Desk, shells enabled');
            const knit = compare('dress-grid', 'dress-knit', 'Square weave', 'Interlocking V stitches');
            const reflection = compare('pane-closed', 'pane-turned', 'Closed pane', 'Turned pane');
            const hatching = compare('cheek-before', 'cheek-after', 'Before, soft shadow', 'After, pencil strokes');
            const needle = compare('needle-unlit', 'needle-bounce', 'Steel adjustment', 'Local threading light');
            return `<div class="story-block technical-plates">
            ${row('panda-knit','01 Panda’s knitted ear',[
                'At sewing distance the ear had a flat outline. I cut shells from the knit height map on the moving ear mesh so yarn breaks the silhouette.',
                'Desk view · Below one pixel, the shells fade into the underlying knit.'
            ],`<div class="compare-pair">${closeEar}${deskEar}</div>${timing}`)}
            ${row('dress-weave','02 A knit dress',[
                'Up close, the interlocking V stitches show the twist of the yarn.',
                'At a distance one pixel covers several yarn twists. The shader uses fwidth to fade the twist first, then soften the relief and contrast of the V stitches.'
            ],`<div class="compare-pair">${knit}<div id="feedback-knit">${compare('knit-near', 'knit-far', '1,000 × 1,000', '256 × 256')}</div></div>`)}
            ${row('thread-simulation','03 The working thread',[
                'Between cloth and needle, 28 points sag under gravity.',
                'An 82-point tube gives the strand its visible thickness.'
            ],figures(figure('seam-thread', 'Working thread'),figure('seam-cut', 'Cut tail'),figure('seam-closed', 'Seam drawn in')))}
            ${row('window-reflection','04 Moving reflections',[
                'Three colour markers track the reflection as the pane turns.',
                'The mirror camera renders at half resolution, up to 1,024 px.'
            ],reflection)}
            ${row('cloth-hatching','05 Hatching on pale cloth',[
                'The lit cheek shows the weave. Pencil hatching follows the shadow under the chin.',
                'Needle contacts stay on the undeformed cloth so stitches follow the seam after stuffing.'
            ],hatching)}
            </div><div class="lighting-studies" id="workshop">${cheek}
            <section id="needle-at-night"><h4>Needle lighting</h4>${needle}<p>At 22:00 on a rainy night, a local fill separates dark thread from steel during threading.</p></section></div>${weather}`;
        }

        function feedback(recording) {
            const holes=figures(figure('hole-entry', 'Enter the highlighted lower hole'),figure('hole-exit', 'Exit through the highlighted upper hole'),figure('hole-route', 'Crossed four-hole path in the handbook'));
            function soundRow(id,icon,title,visual,players) {
                return `<article class="sound-study" id="${id}"><div><h3 data-project-icon="${icon}">${title}</h3>${visual}</div><div class="audio-stack">${players}</div></article>`;
            }
            const mat = soundRow('feedback-foley','audio-cue','Sounds at the work mat',
                figures(figure('felt-prick', 'A prick, then thread rubbing on cloth'),figure('press-sound', 'Cotton muffles the tap'),figure('snip-sound', 'A snip as the blades meet the thread')),
                gameSound('needle-prick', 'Needle prick')+gameSound('cotton-press', 'Packing stick')+gameSound('scissor-snip', 'Scissor snip'));
            const desk = soundRow('feedback-room','listen-ear','Sounds around the desk',
                figures(figure('scissor-pocket', 'Pocket and tin make distinct clicks'),figure('window-sound', 'Open the panes to bring the rain closer'),figure('speaker', 'Music dips during needlework')),
                gameSound('tool-return', 'Tool return')+gameSound('button-tin', 'Button tin lid')+gameSound('rain-window', 'Rain through the window')+gameSound('speaker-simplicity', 'Speaker · Simplicity (excerpt)')+
                `<small class="sound-credit">Scott Buckley · CC BY 4.0 · <a href="credits.txt">Recording credits</a></small>`);
            return `<div class="cue-studies">
                <article class="cue-panel" id="feedback-hole"><div><h3 data-project-icon="needle-entry">Buttonhole cues</h3>${bullets(
                    'The lit rim marks the next hole. Click the nearest hole to stitch.',
                    'On the keyboard, confirm entry and exit separately. The handbook shows the path between them.'
                )}</div>${holes}</article>
                ${mat}${desk}<div class="desk-recording">${recording}</div></div>`;
        }

        function accessibility(stitch, comfort) {
            const options = settingsTable(['Setting','In the game'],[
                ['Prompt size','100%, 125% or 150%. The action card stays above the timing card.'],
                ['Relaxed timing','The aligned needle or hook waits for confirmation.'],
                ['Reduced motion','Cut straight to the close-up and show both stitch paths together.']
            ]);
            const controls = settingsTable(['Input','Response'],[
                ['Controller button','Labels follow the controller in use. Stick drift leaves them unchanged.'],
                ['Keyboard focus','A paper-coloured fill and a mark at the side identify the focused control.'],
                ['F2','Pause the repair and review up to 40 recent cues.'],
                ['Close the log','The stitch count is saved, so play resumes at the same stitch.']
            ]);
            const prompts = figures(figure('prompt-upper', 'Action prompt at 150%'),figure('prompt-lower', 'Timing cue · Aligned'));
            const inputs = figures(figure('controller-a', 'Xbox · A'),figure('controller-cross', 'PlayStation · Cross'));
            return `<div class="cue-studies">
                <article class="cue-panel" id="feedback-timing"><div><h3>Display & timing</h3>${options}</div>
                    <div class="settings-evidence">${prompts}${comfort}</div></article>
                <article class="cue-panel" id="feedback-input"><div><h3>Input & cue history</h3>${controls}</div>
                    <div class="input-evidence">${inputs}${figure('feedback-log', 'Threading cue in the feedback log')}</div></article>
                <article class="cue-panel keyboard-panel" id="thread-state"><div><h3>Keyboard repair</h3>
                    <p>Tested with keyboard input on both Alice and Panda.</p>${keyboardCheck()}</div>${stitch}</article>
            </div>`;
        }
        return {figure,overview,props,arrival,route,preparation,tieOff,finishing,technical,feedback,accessibility,transfer};
    }

    class CommissionRoute extends HTMLElement {
        connectedCallback() {
            this.onclick=event=>{
                const button=event.target.closest('[data-commission-step]');
                if(!button)return;
                const panels=this.closest('.section').querySelectorAll('.sequence-panel');
                window.AliceSequences.reveal(panels[Number(button.dataset.commissionStep)]);
            };
            const markStep=()=>{
                const panels=Array.from(this.closest('.section').querySelectorAll('.sequence-panel'));
                const current=panels.findIndex(panel=>!panel.hidden);
                this.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));
            };
            this.observer=new MutationObserver(markStep);
            this.observer.observe(this.closest('.section'),{subtree:true,attributes:true,attributeFilter:['hidden'],childList:true});
        }
        disconnectedCallback(){this.observer?.disconnect();}
    }
    customElements.define('alice-commission-route',CommissionRoute);

    function pauseClips(except) {
        for (const audio of document.querySelectorAll('#play video, #play audio, #window-video')) {
            if (audio !== except && !audio.paused) audio.pause();
        }
    }
    document.addEventListener('play',event=>pauseClips(event.target),true);
    window.addEventListener('hashchange',()=>pauseClips());
    window.addEventListener('beforeprint',()=>pauseClips());
    window.AliceGameStory={createStory};
})();
