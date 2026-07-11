/* СтройЛес — infinite carousel engine (clone-boundary seamless loop) */
(function () {
  function debounce(fn, wait) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  }

  function getClientX(e, useChanged) {
    if (e.touches && e.touches[0]) return e.touches[0].clientX;
    if (useChanged && e.changedTouches && e.changedTouches[0]) return e.changedTouches[0].clientX;
    return e.clientX;
  }

  class InfiniteCarousel {
    constructor(root) {
      this.root = root;
      this.viewport = root.querySelector('.ic-viewport');
      this.track = root.querySelector('.ic-track');
      this.prevBtn = root.querySelector('.ic-prev');
      this.nextBtn = root.querySelector('.ic-next');
      this.originalSlides = Array.from(this.track.children);
      this.count = this.originalSlides.length;
      this.autoplay = root.getAttribute('data-autoplay') !== 'false';
      this.interval = parseInt(root.getAttribute('data-interval') || '4200', 10);
      this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.index = 0;
      this.dragging = false;
      this.moved = false;
      this.timer = null;
      this.resumeTimer = null;
      if (this.count < 2) return;
      this.build();
    }

    build() {
      const before = document.createDocumentFragment();
      const after = document.createDocumentFragment();
      this.originalSlides.forEach((slide) => {
        const cloneBefore = this.cloneSlide(slide);
        const cloneAfter = this.cloneSlide(slide);
        before.appendChild(cloneBefore);
        after.appendChild(cloneAfter);
      });
      this.track.insertBefore(before, this.track.firstChild);
      this.track.appendChild(after);
      this.allSlides = Array.from(this.track.children);

      this.track.addEventListener('transitionend', (e) => {
        if (e.target === this.track && e.propertyName === 'transform') this.checkWrap();
      });

      requestAnimationFrame(() => {
        this.measure();
        this.jumpTo(this.count, false);
        this.bindEvents();
        if (this.autoplay && !this.reduceMotion) this.startAutoplay();
      });

      window.addEventListener('resize', debounce(() => {
        this.measure();
        this.jumpTo(this.count + this.index, false);
      }, 200));
    }

    cloneSlide(slide) {
      const clone = slide.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      clone.querySelectorAll('a,button,input,textarea,select,[tabindex]').forEach((el) => el.setAttribute('tabindex', '-1'));
      return clone;
    }

    measure() {
      const a = this.allSlides[0].getBoundingClientRect();
      const b = this.allSlides[1] ? this.allSlides[1].getBoundingClientRect() : null;
      this.slideWidth = b ? b.left - a.left : a.width;
    }

    setTransition(on) {
      this.track.style.transition = on ? 'transform 520ms cubic-bezier(0.65,0,0.35,1)' : 'none';
    }

    jumpTo(fullIndex, animate) {
      this.setTransition(animate);
      const x = -fullIndex * this.slideWidth;
      this.track.style.transform = `translateX(${x}px)`;
      this.currentFullIndex = fullIndex;
      if (!animate) void this.track.offsetHeight;
    }

    checkWrap() {
      if (this.index >= this.count) {
        this.index -= this.count;
        this.jumpTo(this.count + this.index, false);
      } else if (this.index < 0) {
        this.index += this.count;
        this.jumpTo(this.count + this.index, false);
      }
    }

    goTo(direction) {
      this.index += direction;
      this.jumpTo(this.count + this.index, true);
    }

    next() { this.goTo(1); }
    prev() { this.goTo(-1); }

    startAutoplay() {
      this.stopAutoplay();
      this.timer = setInterval(() => this.next(), this.interval);
    }
    stopAutoplay() {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
    }
    restartAutoplaySoon() {
      this.stopAutoplay();
      clearTimeout(this.resumeTimer);
      this.resumeTimer = setTimeout(() => {
        if (this.autoplay && !this.reduceMotion) this.startAutoplay();
      }, 2800);
    }

    bindEvents() {
      if (this.nextBtn) this.nextBtn.addEventListener('click', () => { this.next(); this.restartAutoplaySoon(); });
      if (this.prevBtn) this.prevBtn.addEventListener('click', () => { this.prev(); this.restartAutoplaySoon(); });

      this.root.addEventListener('mouseenter', () => this.stopAutoplay());
      this.root.addEventListener('mouseleave', () => { if (this.autoplay && !this.reduceMotion) this.startAutoplay(); });
      this.root.addEventListener('focusin', () => this.stopAutoplay());
      this.root.addEventListener('focusout', () => { if (this.autoplay && !this.reduceMotion) this.startAutoplay(); });

      this.root.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { this.next(); this.restartAutoplaySoon(); }
        if (e.key === 'ArrowLeft') { this.prev(); this.restartAutoplaySoon(); }
      });

      let startX = 0;
      let startTranslate = 0;

      const onDown = (e) => {
        this.dragging = true;
        this.moved = false;
        startX = getClientX(e);
        startTranslate = -this.currentFullIndex * this.slideWidth;
        this.setTransition(false);
        this.stopAutoplay();
      };
      const onMove = (e) => {
        if (!this.dragging) return;
        const dx = getClientX(e) - startX;
        if (Math.abs(dx) > 4) this.moved = true;
        this.track.style.transform = `translateX(${startTranslate + dx}px)`;
      };
      const onUp = (e) => {
        if (!this.dragging) return;
        this.dragging = false;
        const dx = getClientX(e, true) - startX;
        if (Math.abs(dx) > this.slideWidth * 0.18) {
          this.goTo(dx < 0 ? 1 : -1);
        } else {
          this.jumpTo(this.currentFullIndex, true);
        }
        this.restartAutoplaySoon();
      };

      this.viewport.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      this.viewport.addEventListener('touchstart', onDown, { passive: true });
      this.viewport.addEventListener('touchmove', onMove, { passive: true });
      this.viewport.addEventListener('touchend', onUp);

      this.viewport.addEventListener('click', (e) => {
        if (this.moved) {
          e.preventDefault();
          e.stopPropagation();
          this.moved = false;
        }
      }, true);

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.stopAutoplay();
        else if (this.autoplay && !this.reduceMotion) this.startAutoplay();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-carousel]').forEach((root) => new InfiniteCarousel(root));
  });

  window.StroylesCarousel = InfiniteCarousel;
})();
