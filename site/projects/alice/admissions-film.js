(() => {
    'use strict';
    const media = 'assets/admissions/';
    const gameBuild = 'downloads/Alice-Workshop-macOS.zip';
    const chapters = [
        [0, 'Make a cushion'],
        [25, 'Furnish the workshop'],
        [34, 'Open the handbook'],
        [41, 'Stitch Alice’s cheek'],
        [50, 'Pull the thread'],
        [60, 'Recover Panda’s loops'],
        [67, 'Send Alice home']
    ];
    // The local-file edition cannot fetch sidecar tracks in every browser.
    // These are the original VTT cues, with the same timings and language.
    const subtitles = [
        [0, 8, 'Choose a woven fabric on the blank cushion.'],
        [8, 19, 'Draw the embroidery on the felt.'],
        [19, 25, 'Rotate the finished cushion to inspect the edge.'],
        [25, 34, 'Five Textile Studio props furnish the repair desk.'],
        [34, 41, 'The stitched handbook teaches the ladder stitch.'],
        [41, 50, 'Alice’s torn cheek closes one stitch at a time.'],
        [50, 60, 'Pull gently, settle the tension, then release.'],
        [60, 67, 'Panda’s knit ear needs a hook to recover dropped loops.'],
        [67, 77, 'Alice sits up. Her old blue ribbon stays.']
    ];
    const clock = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');

    function film(context = 'home') {

        const start = context === 'game' ? 41 : 0;
        const text = start
            ? ('Watch the first stitch')
            : ('Watch the film · 77 sec');
        return `<button type="button" class="admission-film-launch" data-admission-film="${start}" aria-haspopup="dialog"><span aria-hidden="true" class="admission-play-sign">▶</span><span>${text}</span></button>`;
    }

    function download() {

        return `<div class="admission-game-download"><a class="project-resource-link" data-project-icon="game-demo" href="${gameBuild}" download><span>Download the Mac demo</span></a><span>456 MiB · macOS 12+ · Intel / Apple silicon · 5 Nov 2026, unnotarized build</span></div>`;
    }

    function addCaptions(video, start = 0, end = Infinity) {
        if ((Number.isFinite(end) || location.protocol === 'file:') && typeof VTTCue === 'function') {
            const track = video.addTextTrack('subtitles', 'English', 'en');
            for (const [from, to, text] of subtitles) {
                if (to > start && from < end) {
                    track.addCue(new VTTCue(Math.max(from, start) - start, Math.min(to, end) - start, text));
                }
            }
            track.mode = 'showing';
        } else {
            const track = document.createElement('track');
            Object.assign(track, {kind:'subtitles', label:'English', srclang:'en', src:media + 'demo-en.vtt', default:true});
            video.append(track);
        }
    }

    function openFilm(trigger) {

        const dialog = document.createElement('dialog');
        dialog.className = 'admission-film-dialog';
        dialog.setAttribute('aria-labelledby', 'admission-film-title');
        dialog.innerHTML = `<header class="admission-film-mast"><h2 id="admission-film-title">From a cushion to a first stitch</h2><button type="button" class="admission-film-close" autofocus aria-label="Close film">×</button></header>
            <video controls playsinline preload="metadata" aria-label="Textile Studio and Alice, project film"></video>
            <p class="admission-film-status" role="status" hidden></p>
            <div class="admission-film-chapters" role="group" aria-label="Jump to a moment">
              ${chapters.map(([time, title]) => `<button type="button" data-film-seek="${time}"><time>${clock(time)}</time> ${title}</button>`).join('')}
            </div>
            <footer>${download()}
              <a class="admission-film-credit" href="${media}demo-audio-credits.txt" target="_blank" rel="noopener">Music & sound credits ↗</a>
            </footer>`;
        document.body.append(dialog);
        const video = dialog.querySelector('video');
        video.src = media + 'studio-alice-demo.mp4';
        addCaptions(video);
        const buttons = Array.from(dialog.querySelectorAll('[data-film-seek]'));
        let highlighted = -1;
        function highlight(time) {
            const current = chapters.reduce((found, [start], i) => time >= start ? i : found, 0);
            if (current === highlighted) return;
            buttons[highlighted]?.removeAttribute('aria-current');
            buttons[current].setAttribute('aria-current', 'time');
            highlighted = current;
        }
        let pending = null;
        function playFrom(seconds) {
            // Start within the first frame, after the previous subtitle has ended.
            const position = seconds > 0 && Number.isInteger(seconds) ? seconds + 0.015 : seconds;
            pending = video.readyState < HTMLMediaElement.HAVE_METADATA ? position : null;
            video.currentTime = position;
            highlight(seconds);
            video.play().catch(() => { /* Playback remains available via the native controls. */ });
        }
        video.addEventListener('loadedmetadata', () => {
            if (pending !== null) video.currentTime = pending;
            pending = null;
        });
        video.addEventListener('timeupdate', () => highlight(pending ?? video.currentTime));
        dialog.addEventListener('click', event => {
            const chapter = event.target.closest('[data-film-seek]');
            if (chapter) playFrom(Number(chapter.dataset.filmSeek));
            else if (event.target.closest('.admission-film-close')) dialog.close();
            else if (event.target === dialog) {
                const rect = dialog.getBoundingClientRect();
                if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
            }
        });
        dialog.addEventListener('close', () => {
            video.pause();
            bufferRequest.abort();
            if (bufferURL) URL.revokeObjectURL(bufferURL);
            dialog.remove();
            document.body.classList.remove('admission-film-open');
            if (trigger.isConnected) trigger.focus({preventScroll:true});
        }, {once:true});
        // A static host can advertise byte ranges yet fail a conditional seek.
        // For this short film, restore the chosen moment from a complete response.
        const bufferRequest = new AbortController();
        let bufferURL = null;
        let triedBuffer = false;
        const status = dialog.querySelector('.admission-film-status');
        function showFileLink() {
            status.hidden = false;
            status.innerHTML = `<a href="${media}studio-alice-demo.mp4" target="_blank" rel="noopener">Open the film file ↗</a>`;
        }
        video.addEventListener('error', async () => {
            if (triedBuffer || !/^https?:$/.test(location.protocol)) {
                showFileLink();
                return;
            }
            triedBuffer = true;
            status.textContent = 'Loading the film…';
            status.hidden = false;
            try {
                const response = await fetch(media + 'studio-alice-demo.mp4', {cache:'reload', signal:bufferRequest.signal});
                if (!response.ok) throw new Error(String(response.status));
                const blob = await response.blob();
                if (!dialog.open) return;
                const resumeTime = pending ?? video.currentTime;
                bufferURL = URL.createObjectURL(blob);
                for (const track of video.querySelectorAll('track')) track.remove();
                video.src = bufferURL;
                addCaptions(video);
                status.hidden = true;
                playFrom(resumeTime);
            } catch (error) {
                if (error.name !== 'AbortError') showFileLink();
            }
        });
        // Stop a repair recording or a foley sample before starting another soundtrack.
        document.querySelectorAll('main video, main audio').forEach(clip => { if (!clip.paused) clip.pause(); });
        dialog.showModal();
        document.body.classList.add('admission-film-open');
        playFrom(Number(trigger.dataset.admissionFilm));
    }

    document.addEventListener('click', event => {
        const trigger = event.target.closest('[data-admission-film]');
        if (trigger && !document.querySelector('.admission-film-dialog[open]')) openFilm(trigger);
    });
    function addOpeningCaptions(video, page) {
        if (page === 'game') addCaptions(video, 25, 77);
        else addCaptions(video, 0, 34);
    }
    window.AliceAdmissions = {film, download, addOpeningCaptions};
})();
