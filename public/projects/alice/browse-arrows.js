(() => {
    const escape = value => String(value).replace(/[&<>"']/g, c => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    })[c]);

    function arrows(previousLabel, nextLabel, controlsId = '') {
        const controls = controlsId ? ` aria-controls="${escape(controlsId)}"` : '';
        return [previousLabel, nextLabel].map((label, i) => {
            const name = escape(label);
            return `<button type="button" class="browse-arrow ${i ? 'browse-next' : 'browse-prev'}" data-browse-step="${i ? 1 : -1}"${controls} aria-label="${name}" title="${name}"></button>`;
        }).join('');
    }
    document.addEventListener('keydown', event => {
        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const active = event.target.closest('alice-prop-atlas .browse-arrow, alice-weather-comparison .browse-arrow');
        if (!active || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        const side = event.key === 'ArrowLeft' ? '.browse-prev' : '.browse-next';
        const button = active.closest('.browse-side-rails').querySelector(side);
        event.preventDefault();
        button.focus({preventScroll: true});
        button.click();
    });

    window.AliceBrowse = {arrows};
})();
