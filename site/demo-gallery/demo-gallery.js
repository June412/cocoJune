(() => {
  'use strict';
  if (customElements.get('portfolio-demo-gallery')) return;

  const source = document.currentScript.src;
  const galleryStyles = new URL('demo-gallery.css?v=0b31bd301e', source).href;
  const arrowStyles = new URL('../styles/image-arrows.css?v=0340016643', source).href;

  class PortfolioDemoGallery extends HTMLElement {
    static get observedAttributes() { return ['lang', 'heading']; }

    constructor() {
      super();
      const shadow = this.attachShadow({ mode: 'open' });
      for (const url of [galleryStyles, arrowStyles]) {
        const sheet = document.createElement('link');
        sheet.rel = 'stylesheet';
        sheet.href = url;
        shadow.append(sheet);
      }
      const template = document.createElement('template');
      template.innerHTML = `
        <h2 class="gallery-title"></h2>
        <div class="gallery-layout">
          <div class="gallery-carousel" tabindex="0" role="group" aria-describedby="position">
            <div class="gallery-frames" id="frames">
              <slot name="frame"></slot>
              <div class="gallery-controls">
                <button class="browse-arrow browse-prev" type="button" aria-controls="frames" data-browse-step="-1"></button>
                <button class="browse-arrow browse-next" type="button" aria-controls="frames" data-browse-step="1"></button>
              </div>
            </div>
            <div class="gallery-count" id="position"></div>
            <span class="gallery-announcement" role="status" aria-atomic="true"></span>
          </div>
          <div class="gallery-video"><slot name="video"></slot></div>
        </div>`;
      shadow.append(template.content);
      this.layout = shadow.querySelector('.gallery-layout');
      this.carousel = shadow.querySelector('.gallery-carousel');
      this.frameSlot = shadow.querySelector('slot[name="frame"]');
      this.videoSlot = shadow.querySelector('slot[name="video"]');
      this.controls = shadow.querySelector('.gallery-controls');
      this.count = shadow.querySelector('.gallery-count');
      this.status = shadow.querySelector('.gallery-announcement');
      this.previous = shadow.querySelector('.browse-prev');
      this.next = shadow.querySelector('.browse-next');
      this.frames = [];
      this.index = 0;
      this.frameSlot.addEventListener('slotchange', () => this.refresh());
      this.videoSlot.addEventListener('slotchange', () => this.refresh());
      this.previous.addEventListener('click', () => this.show(this.index - 1));
      this.next.addEventListener('click', () => this.show(this.index + 1));
      this.carousel.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || this.frames.length < 2) return;
        const target = { ArrowLeft: this.index - 1, ArrowRight: this.index + 1, Home: 0, End: this.frames.length - 1 }[event.key];
        if (target === undefined) return;
        event.preventDefault();
        this.show(target);
      });
      this.languageObserver = new MutationObserver(() => this.localize());
    }

    connectedCallback() {
      this.languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      this.refresh();
    }

    disconnectedCallback() { this.languageObserver.disconnect(); }
    attributeChangedCallback() { if (this.isConnected) this.localize(); }

    refresh() {
      const old = this.frames[this.index];
      this.frames = this.frameSlot.assignedElements();
      const keptIndex = this.frames.indexOf(old);
      this.index = keptIndex >= 0 ? keptIndex : Math.max(0, Math.min(this.index, this.frames.length - 1));
      this.layout.classList.toggle('with-video', this.videoSlot.assignedElements().length > 0);
      this.carousel.hidden = this.frames.length === 0;
      this.controls.hidden = this.frames.length < 2;
      this.carousel.tabIndex = this.frames.length > 1 ? 0 : -1;
      this.localize();
      this.show(this.index, false);
    }

    localize() {
      this.zh = (this.lang || document.documentElement.lang || 'en').toLowerCase().startsWith('zh');
      const title = this.shadowRoot.querySelector('.gallery-title');
      title.textContent = this.zh ? '游戏演示' : 'Game demo';
      title.hidden = this.getAttribute('heading') === 'external';
      this.carousel.setAttribute('aria-label', this.zh ? '游戏截图' : 'Gameplay screenshots');
      this.carousel.setAttribute('aria-roledescription', this.zh ? '轮播' : 'carousel');
      for (const [button, label] of [[this.previous, this.zh ? '上一张截图' : 'Previous screenshot'], [this.next, this.zh ? '下一张截图' : 'Next screenshot']]) {
        button.setAttribute('aria-label', label);
        button.title = label;
      }
    }

    show(target, announce = true) {
      const total = this.frames.length;
      if (!total) { this.count.textContent = ''; return; }
      const oldFrameHadFocus = this.frames[this.index]?.contains(document.activeElement);
      this.index = ((target % total) + total) % total;
      this.frames.forEach((frame, i) => { frame.hidden = i !== this.index; });
      const frame = this.frames[this.index];
      this.count.textContent = `${this.index + 1} / ${total}`;
      if (announce) {
        const image = frame.querySelector('img');
        if (image) image.loading = 'eager';
        const caption = frame.querySelector('figcaption')?.textContent.trim() || image?.alt || '';
        const position = this.zh ? `第 ${this.index + 1} 张，共 ${total} 张` : `Screenshot ${this.index + 1} of ${total}`;
        this.status.textContent = [position, caption].filter(Boolean).join(' · ');
        if (oldFrameHadFocus) (frame.querySelector('button, a[href]') || this.carousel).focus({ preventScroll:true });
      }
    }
  }
  customElements.define('portfolio-demo-gallery', PortfolioDemoGallery);
})();
