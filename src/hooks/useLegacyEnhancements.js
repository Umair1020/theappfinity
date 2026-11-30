import { useEffect } from 'react';

const commonCode = "(function(){\n\n      var pageHeader = document.querySelector('header');\n      var updateHeaderState = function () {\n        if (pageHeader)\n          pageHeader.classList.toggle('uc-header-scrolled', window.scrollY > 8);\n      };\n      updateHeaderState();\n      window.addEventListener('scroll', updateHeaderState, {\n        passive: true\n      });\n\n      var revealItems = document.querySelectorAll('[data-reveal]');\n      var reveal = function (item) {\n        item.classList.add('uc-in');\n      };\n      if ('IntersectionObserver' in window) {\n        var observer = new IntersectionObserver(function (entries) {\n          entries.forEach(function (entry) {\n            if (entry.isIntersecting) {\n              reveal(entry.target);\n              observer.unobserve(entry.target);\n            }\n          });\n        }\n          , {\n            threshold: 0.08\n          });\n        revealItems.forEach(function (item) {\n          observer.observe(item);\n        });\n      } else {\n        revealItems.forEach(reveal);\n      }\n\n      var trustedText = document.querySelector('span[data-ci]')?.parentElement;\n      if (trustedText) {\n        var trustedLetters = Array.from(trustedText.querySelectorAll('span[data-ci]'));\n        var trustedFrame;\n        var paintTrustedText = function () {\n          trustedFrame = undefined;\n          var bounds = trustedText.getBoundingClientRect();\n          var progress = Math.max(0, Math.min(1, (window.innerHeight * 0.85 - bounds.top) / (bounds.height + window.innerHeight * 0.35)));\n          trustedLetters.forEach(function (letter, index) {\n            var letterProgress = Math.max(0, Math.min(1, (progress - index / Math.max(trustedLetters.length - 1, 1)) / 0.06 + 1));\n            var red = Math.round(210 + (7 - 210) * letterProgress);\n            var green = Math.round(213 + (82 - 213) * letterProgress);\n            var blue = Math.round(219 + (224 - 219) * letterProgress);\n            letter.style.color = 'rgb(' + red + ',' + green + ',' + blue + ')';\n          });\n        };\n        window.addEventListener('scroll', function () {\n          if (!trustedFrame)\n            trustedFrame = requestAnimationFrame(paintTrustedText);\n        }, {\n          passive: true\n        });\n        paintTrustedText();\n      }\n\n      var valuedHeading = Array.from(document.querySelectorAll('p')).find(function (item) {\n        return item.textContent.trim().toLowerCase() === 'valued by clients worldwide';\n      });\n      if (valuedHeading && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {\n        var logoViewport = valuedHeading.nextElementSibling;\n        var logoTrack = logoViewport && logoViewport.firstElementChild;\n        if (logoTrack && logoTrack.children.length > 1) {\n          var logoOffset = 0;\n          var logoLastTime;\n          var logoPaused = false;\n          var logoLoopWidth = function () {\n            var repeatCount = Math.max(1, Math.floor(logoTrack.children.length / 4));\n            var width = 0;\n            for (var index = 0; index < repeatCount; index += 1) {\n              width += logoTrack.children[index].getBoundingClientRect().width;\n            }\n            return width;\n          };\n          var moveLogos = function (time) {\n            if (logoLastTime === undefined)\n              logoLastTime = time;\n            var elapsed = Math.min(time - logoLastTime, 50);\n            logoLastTime = time;\n            if (!logoPaused) {\n              logoOffset -= elapsed * 0.035;\n              var loopWidth = logoLoopWidth();\n              if (loopWidth > 0 && Math.abs(logoOffset) >= loopWidth)\n                logoOffset += loopWidth;\n              logoTrack.style.transform = 'translate3d(' + logoOffset + 'px, 0, 0)';\n            }\n            requestAnimationFrame(moveLogos);\n          };\n          logoViewport.addEventListener('mouseenter', function () {\n            logoPaused = true;\n          });\n          logoViewport.addEventListener('mouseleave', function () {\n            logoPaused = false;\n          });\n          requestAnimationFrame(moveLogos);\n        }\n      }\n\n      var testimonialTrack = document.querySelector('.vt-track');\n      if (testimonialTrack) {\n        var testimonialButtons = testimonialTrack.parentElement.querySelectorAll('.vt-nav-btn');\n        var previousTestimonials = testimonialButtons[0];\n        var nextTestimonials = testimonialButtons[1];\n        var updateTestimonialButtons = function () {\n          var atStart = testimonialTrack.scrollLeft <= 4;\n          var atEnd = testimonialTrack.scrollLeft >= testimonialTrack.scrollWidth - testimonialTrack.clientWidth - 4;\n          if (previousTestimonials)\n            previousTestimonials.disabled = atStart;\n          if (nextTestimonials)\n            nextTestimonials.disabled = atEnd;\n        };\n        var moveTestimonials = function (direction) {\n          var firstCard = testimonialTrack.querySelector('.vt-cell');\n          if (!firstCard)\n            return;\n          var gap = parseFloat(getComputedStyle(testimonialTrack).columnGap) || 24;\n          testimonialTrack.scrollBy({\n            left: direction * (firstCard.getBoundingClientRect().width + gap),\n            behavior: 'smooth'\n          });\n        };\n        if (previousTestimonials)\n          previousTestimonials.addEventListener('click', function () {\n            moveTestimonials(-1);\n          });\n        if (nextTestimonials)\n          nextTestimonials.addEventListener('click', function () {\n            moveTestimonials(1);\n          });\n        testimonialTrack.addEventListener('scroll', updateTestimonialButtons, {\n          passive: true\n        });\n        window.addEventListener('resize', updateTestimonialButtons);\n        updateTestimonialButtons();\n      }\n\n      var reviewTrack = document.querySelector('.rc-track');\n      if (reviewTrack) {\n        var reviewButtons = reviewTrack.parentElement.parentElement.querySelectorAll('.rc-nav-btn');\n        var previousReviews = reviewButtons[0];\n        var nextReviews = reviewButtons[1];\n        var updateReviewButtons = function () {\n          var atStart = reviewTrack.scrollLeft <= 4;\n          var atEnd = reviewTrack.scrollLeft >= reviewTrack.scrollWidth - reviewTrack.clientWidth - 4;\n          if (previousReviews)\n            previousReviews.disabled = atStart;\n          if (nextReviews)\n            nextReviews.disabled = atEnd;\n        };\n        var moveReviews = function (direction) {\n          var firstCard = reviewTrack.querySelector('.rc-card');\n          if (!firstCard)\n            return;\n          var gap = parseFloat(getComputedStyle(reviewTrack).columnGap) || 24;\n          reviewTrack.scrollBy({\n            left: direction * (firstCard.getBoundingClientRect().width + gap),\n            behavior: 'smooth'\n          });\n        };\n        if (previousReviews)\n          previousReviews.addEventListener('click', function () {\n            moveReviews(-1);\n          });\n        if (nextReviews)\n          nextReviews.addEventListener('click', function () {\n            moveReviews(1);\n          });\n        reviewTrack.addEventListener('scroll', updateReviewButtons, {\n          passive: true\n        });\n        window.addEventListener('resize', updateReviewButtons);\n        updateReviewButtons();\n      }\n\n      var wordSlot = document.querySelector('.uc-accent-slot');\n      if (wordSlot) {\n        var words = ['Native', 'Centric', 'Powered', 'First'];\n        var wordIndex = 0;\n        var word = wordSlot.querySelector('span');\n        setInterval(function () {\n          wordIndex = (wordIndex + 1) % words.length;\n          word.textContent = words[wordIndex];\n          word.classList.remove('uc-static-word');\n          void word.offsetWidth;\n          word.classList.add('uc-static-word');\n        }, 2800);\n      }\n\n      /* Mobile header menu: clone the complete desktop navigation so every dropdown stays in sync. */\n      (function () {\n        var mobileToggle = document.querySelector('.uc-mobile-toggle');\n        var mobileMenu = document.querySelector('.uc-mobile-menu');\n        var mobileItems = document.querySelector('.uc-mobile-nav-items');\n        var desktopItems = document.querySelector('.glass-nav > .hidden');\n        if (!mobileToggle || !mobileMenu || !mobileItems || !desktopItems) return;\n\n        var clone = desktopItems.cloneNode(true);\n        clone.classList.remove('hidden');\n        clone.removeAttribute('style');\n        clone.className = 'uc-mobile-nav-clone';\n        mobileItems.appendChild(clone);\n\n        var closeMobile = function () {\n          mobileMenu.classList.remove('is-open');\n          mobileToggle.classList.remove('is-open');\n          mobileToggle.setAttribute('aria-expanded', 'false');\n          mobileMenu.setAttribute('aria-hidden', 'true');\n          document.body.classList.remove('uc-mobile-menu-open');\n          mobileItems.querySelectorAll('.relative.is-open').forEach(function (menu) {\n            menu.classList.remove('is-open');\n            menu.querySelector(':scope > button')?.setAttribute('aria-expanded', 'false');\n            menu.querySelector(':scope > .uc-mega')?.setAttribute('aria-hidden', 'true');\n          });\n        };\n        mobileToggle.addEventListener('click', function () {\n          var open = !mobileMenu.classList.contains('is-open');\n          if (open) {\n            mobileMenu.classList.add('is-open');\n            mobileToggle.classList.add('is-open');\n            mobileToggle.setAttribute('aria-expanded', 'true');\n            mobileMenu.setAttribute('aria-hidden', 'false');\n            document.body.classList.add('uc-mobile-menu-open');\n          } else closeMobile();\n        });\n\n        mobileItems.querySelectorAll(':scope > .uc-mobile-nav-clone > .relative > .uc-navlink').forEach(function (trigger) {\n          var menu = trigger.parentElement;\n          var dropdown = menu.querySelector(':scope > .uc-mega');\n          if (!dropdown) return;\n          trigger.setAttribute('aria-expanded', 'false');\n          trigger.addEventListener('click', function (e) {\n            e.preventDefault();\n            var wasOpen = menu.classList.contains('is-open');\n            mobileItems.querySelectorAll(':scope > .uc-mobile-nav-clone > .relative.is-open').forEach(function (other) {\n              if (other !== menu) {\n                other.classList.remove('is-open');\n                var b = other.querySelector(':scope > .uc-navlink');\n                if (b) b.setAttribute('aria-expanded', 'false');\n                other.querySelector(':scope > .uc-mega')?.setAttribute('aria-hidden', 'true');\n              }\n            });\n            menu.classList.toggle('is-open', !wasOpen);\n            trigger.setAttribute('aria-expanded', String(!wasOpen));\n            dropdown.setAttribute('aria-hidden', String(wasOpen));\n          });\n        });\n        mobileItems.querySelectorAll('a').forEach(function (link) {\n          link.addEventListener('click', function () {\n            if (!link.closest('.relative') || !link.closest('.relative').querySelector(':scope > .uc-mega')) closeMobile();\n          });\n        });\n        document.addEventListener('click', function (e) {\n          if (!mobileMenu.classList.contains('is-open')) return;\n          if (!mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) closeMobile();\n        });\n        window.addEventListener('resize', function () {\n          if (window.innerWidth >= 1060) closeMobile();\n        });\n      })();\n      /* Desktop dropdown behavior. */\n      document.querySelectorAll('.glass-nav > .hidden > .relative').forEach(function (menu) {\n        var trigger = menu.querySelector(':scope > button');\n        var dropdown = menu.querySelector(':scope > .uc-mega');\n        if (!trigger || !dropdown) return;\n        var closeTimer;\n        var openMenu = function () {\n          clearTimeout(closeTimer);\n          menu.classList.add('is-open');\n          trigger.setAttribute('aria-expanded', 'true');\n          dropdown.setAttribute('aria-hidden', 'false');\n        };\n        var closeMenu = function () {\n          clearTimeout(closeTimer);\n          closeTimer = setTimeout(function () {\n            if (!menu.matches(':hover') && !dropdown.matches(':hover')) {\n              menu.classList.remove('is-open');\n              trigger.setAttribute('aria-expanded', 'false');\n              dropdown.setAttribute('aria-hidden', 'true');\n            }\n          }, 300);\n        };\n        trigger.setAttribute('aria-expanded', 'false');\n        trigger.addEventListener('click', function () {\n          if (menu.classList.contains('is-open')) {\n            menu.classList.remove('is-open');\n            trigger.setAttribute('aria-expanded', 'false');\n            dropdown.setAttribute('aria-hidden', 'true');\n          } else {\n            openMenu();\n          }\n        });\n        menu.addEventListener('mouseenter', openMenu);\n        dropdown.addEventListener('mouseenter', openMenu);\n        menu.addEventListener('mouseleave', closeMenu);\n        dropdown.addEventListener('mouseleave', closeMenu);\n        if (menu.classList.contains('uc-case-studies-nav')) {\n          var dismiss = function () {\n            clearTimeout(closeTimer);\n            menu.classList.remove('is-open');\n            trigger.setAttribute('aria-expanded', 'false');\n            dropdown.setAttribute('aria-hidden', 'true');\n          };\n          menu.addEventListener('focusout', function (event) {\n            if (!menu.contains(event.relatedTarget)) dismiss();\n          });\n          menu.addEventListener('keydown', function (event) {\n            if (event.key === 'Escape' && menu.classList.contains('is-open')) {\n              dismiss();\n              trigger.focus();\n            }\n          });\n        }\n      });\n\n      /* Footer mobile accordions. */\n      document.querySelectorAll('.ft-col-toggle').forEach(function (toggle) {\n        var list = toggle.nextElementSibling;\n        if (!list || !list.classList.contains('ft-col-list')) return;\n        toggle.addEventListener('click', function () {\n          var expanded = toggle.getAttribute('aria-expanded') === 'true';\n          toggle.setAttribute('aria-expanded', String(!expanded));\n          list.setAttribute('data-collapsed', String(expanded));\n        });\n      });\n\n})();";
const homeCode = "\n        (() => {\n          const viewport = document.getElementById('b360Viewport');\n          const track = document.getElementById('b360Track');\n          if (!viewport || !track) return;\n\n          const originalCards = Array.from(track.children);\n          const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\n\n          // Clone the cards so the slider can loop seamlessly forever.\n          originalCards.forEach(card => track.appendChild(card.cloneNode(true)));\n\n          let position = 0;\n          let lastTime = performance.now();\n          let paused = false;\n          let dragging = false;\n          let startX = 0;\n          let startPosition = 0;\n          const speed = 42; // px/sec\n          const gap = () => parseFloat(getComputedStyle(track).gap) || 20;\n\n          function cycleWidth() {\n            const firstSet = Array.from(track.children).slice(0, originalCards.length);\n            if (!firstSet.length) return 1;\n            const first = firstSet[0];\n            const last = firstSet[firstSet.length - 1];\n            return (last.offsetLeft + last.offsetWidth + gap()) - first.offsetLeft;\n          }\n\n          function normalize() {\n            const width = cycleWidth();\n            if (width <= 1) return;\n            while (position <= -width) position += width;\n            while (position > 0) position -= width;\n          }\n\n          function render() {\n            track.style.transform = `translate3d(${position}px,0,0)`;\n          }\n\n          function animate(now) {\n            const dt = Math.min(50, now - lastTime);\n            lastTime = now;\n\n            if (!paused && !dragging && !reducedMotion) {\n              position -= speed * (dt / 1000);\n              normalize();\n              render();\n            }\n            requestAnimationFrame(animate);\n          }\n\n          viewport.addEventListener('mouseenter', () => paused = true);\n          viewport.addEventListener('mouseleave', () => {\n            paused = false;\n            lastTime = performance.now();\n          });\n\n          viewport.addEventListener('pointerdown', (e) => {\n            dragging = true;\n            paused = true;\n            startX = e.clientX;\n            startPosition = position;\n            viewport.classList.add('is-dragging');\n            viewport.setPointerCapture?.(e.pointerId);\n          });\n\n          viewport.addEventListener('pointermove', (e) => {\n            if (!dragging) return;\n            position = startPosition + (e.clientX - startX);\n            normalize();\n            render();\n          });\n\n          function stopDrag(e) {\n            if (!dragging) return;\n            dragging = false;\n            paused = false;\n            viewport.classList.remove('is-dragging');\n            try { viewport.releasePointerCapture?.(e.pointerId); } catch (_) { }\n            lastTime = performance.now();\n          }\n\n          viewport.addEventListener('pointerup', stopDrag);\n          viewport.addEventListener('pointercancel', stopDrag);\n          viewport.addEventListener('pointerleave', (e) => {\n            if (e.pointerType !== 'mouse') stopDrag(e);\n          });\n\n          window.addEventListener('resize', () => {\n            normalize();\n            render();\n          });\n\n          render();\n          requestAnimationFrame(animate);\n        })();\n      \n\n\n      (function () {\n        const track = document.querySelector('.pricing-wrapper');\n        const prev = document.getElementById('pricingPrev');\n        const next = document.getElementById('pricingNext');\n        if (!track || !prev || !next) return;\n        const update = () => {\n          const max = track.scrollWidth - track.clientWidth - 2;\n          prev.disabled = track.scrollLeft <= 2;\n          next.disabled = track.scrollLeft >= max;\n        };\n        const move = (dir) => {\n          const card = track.querySelector('.pricing-card');\n          if (!card) return;\n          const gap = parseFloat(getComputedStyle(track).gap) || 20;\n          track.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });\n          setTimeout(update, 350);\n        };\n        prev.addEventListener('click', () => move(-1));\n        next.addEventListener('click', () => move(1));\n        track.addEventListener('scroll', update, { passive: true });\n        window.addEventListener('resize', update);\n        update();\n      })();\n  \n\n\n    (function () {\n      function initSuccessSliders() {\n        document.querySelectorAll('[data-success-slider]').forEach(function (slider) {\n          if (slider.dataset.initialized === 'true') return;\n          slider.dataset.initialized = 'true';\n\n          const slides = Array.from(slider.querySelectorAll('.css-image-slide'));\n          const dots = Array.from(slider.querySelectorAll('.css-slider-dot'));\n          const prev = slider.querySelector('.css-slider-btn.prev');\n          const next = slider.querySelector('.css-slider-btn.next');\n          let current = 0;\n          let timer = null;\n\n          function showSlide(index) {\n            current = (index + slides.length) % slides.length;\n\n            slides.forEach(function (slide, i) {\n              slide.classList.toggle('is-active', i === current);\n            });\n\n            dots.forEach(function (dot, i) {\n              dot.classList.toggle('is-active', i === current);\n            });\n          }\n\n          function stopAuto() {\n            if (timer) {\n              clearInterval(timer);\n              timer = null;\n            }\n          }\n\n          function startAuto() {\n            stopAuto();\n            timer = setInterval(function () {\n              showSlide(current + 1);\n            }, 4500);\n          }\n\n          prev.addEventListener('click', function () {\n            showSlide(current - 1);\n            startAuto();\n          });\n\n          next.addEventListener('click', function () {\n            showSlide(current + 1);\n            startAuto();\n          });\n\n          dots.forEach(function (dot, i) {\n            dot.addEventListener('click', function () {\n              showSlide(i);\n              startAuto();\n            });\n          });\n\n          slider.addEventListener('mouseenter', stopAuto);\n          slider.addEventListener('mouseleave', startAuto);\n          slider.addEventListener('touchstart', stopAuto, { passive: true });\n          slider.addEventListener('touchend', startAuto, { passive: true });\n\n          showSlide(0);\n          startAuto();\n        });\n      }\n\n      if (document.readyState === 'loading') {\n        document.addEventListener('DOMContentLoaded', initSuccessSliders);\n      } else {\n        initSuccessSliders();\n      }\n    })();\n  ";

function injectInlineScript(code, id) {
  if (!code) return null;
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.id = id;
  script.type = 'text/javascript';
  script.text = code;
  document.body.appendChild(script);
  return script;
}

function wireSuccessSliders() {
  const cleanups = [];

  document.querySelectorAll('[data-success-slider]').forEach((slider) => {
    const slides = Array.from(slider.querySelectorAll('.css-image-slide'));
    const dots = Array.from(slider.querySelectorAll('.css-slider-dot'));
    const prev = slider.querySelector('.css-slider-btn.prev');
    const next = slider.querySelector('.css-slider-btn.next');
    if (!slides.length) return;

    // Mark as initialized so the preserved legacy home script does not bind a second copy.
    slider.dataset.initialized = 'true';

    let current = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let timer = null;
    let touchStartX = null;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === current);
        dot.setAttribute('aria-current', i === current ? 'true' : 'false');
      });
    };

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const start = () => {
      stop();
      timer = window.setInterval(() => show(current + 1), 4500);
    };

    const onPrev = (event) => {
      event.preventDefault();
      show(current - 1);
      start();
    };
    const onNext = (event) => {
      event.preventDefault();
      show(current + 1);
      start();
    };
    const dotHandlers = dots.map((dot, i) => {
      const handler = (event) => {
        event.preventDefault();
        show(i);
        start();
      };
      dot.addEventListener('click', handler);
      return [dot, handler];
    });

    const onTouchStart = (event) => {
      touchStartX = event.touches?.[0]?.clientX ?? null;
      stop();
    };
    const onTouchEnd = (event) => {
      const endX = event.changedTouches?.[0]?.clientX;
      if (touchStartX != null && endX != null) {
        const delta = endX - touchStartX;
        if (Math.abs(delta) > 40) show(current + (delta < 0 ? 1 : -1));
      }
      touchStartX = null;
      start();
    };

    prev?.addEventListener('click', onPrev);
    next?.addEventListener('click', onNext);
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('touchstart', onTouchStart, { passive: true });
    slider.addEventListener('touchend', onTouchEnd, { passive: true });

    show(current);
    start();

    cleanups.push(() => {
      stop();
      prev?.removeEventListener('click', onPrev);
      next?.removeEventListener('click', onNext);
      slider.removeEventListener('mouseenter', stop);
      slider.removeEventListener('mouseleave', start);
      slider.removeEventListener('touchstart', onTouchStart);
      slider.removeEventListener('touchend', onTouchEnd);
      dotHandlers.forEach(([dot, handler]) => dot.removeEventListener('click', handler));
      delete slider.dataset.initialized;
    });
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}

function wireCalEmbed() {
  const target = document.getElementById('my-cal-inline-15min');
  if (!target) return () => {};

  // Give the inline scheduler real layout space before Cal.com mounts its iframe.
  target.style.width = '100%';
  target.style.height = window.matchMedia('(max-width: 640px)').matches ? '560px' : '620px';
  target.style.minHeight = target.style.height;
  target.style.overflow = 'hidden';
  target.style.borderRadius = '16px';
  target.style.background = '#ffffff';
  target.innerHTML = '';

  // Official Cal.com embed bootstrap, adapted from the original HTML supplied with the site.
  (function (C, A, L) {
    const push = function (api, args) { api.q.push(args); };
    const d = C.document;
    C.Cal = C.Cal || function () {
      const cal = C.Cal;
      const args = arguments;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const script = d.createElement('script');
        script.src = A;
        script.async = true;
        script.setAttribute('data-theappfinity-cal', 'true');
        d.head.appendChild(script);
        cal.loaded = true;
      }
      if (args[0] === L) {
        const api = function () { push(api, arguments); };
        const namespace = args[1];
        api.q = api.q || [];
        if (typeof namespace === 'string') {
          cal.ns[namespace] = cal.ns[namespace] || api;
          push(cal.ns[namespace], args);
          push(cal, ['initNamespace', namespace]);
        } else {
          push(cal, args);
        }
        return;
      }
      push(cal, args);
    };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');

  try {
    window.Cal('init', '15min', { origin: 'https://app.cal.com' });
    window.Cal.config = window.Cal.config || {};
    window.Cal.config.forwardQueryParams = true;
    const cal15 = window.Cal.ns && window.Cal.ns['15min'];
    if (cal15) {
      cal15('inline', {
        elementOrSelector: '#my-cal-inline-15min',
        config: {
          layout: 'month_view',
          useSlotsViewOnSmallScreen: 'true',
          theme: 'auto'
        },
        calLink: 'theappfinity/15min'
      });
      cal15('ui', {
        cssVarsPerTheme: { light: { 'cal-brand': '#202FCB' } },
        hideEventTypeDetails: false,
        layout: 'month_view'
      });
    }
  } catch (error) {
    console.error('Cal.com embed failed to initialize:', error);
  }

  const onResize = () => {
    target.style.height = window.matchMedia('(max-width: 640px)').matches ? '560px' : '620px';
    target.style.minHeight = target.style.height;
  };
  window.addEventListener('resize', onResize);

  return () => {
    window.removeEventListener('resize', onResize);
    target.innerHTML = '';
  };
}

function wireFaqs() {
  const cleanups = [];
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    const targetId = trigger.getAttribute('aria-controls');
    const panel = targetId ? document.getElementById(targetId) : trigger.parentElement?.nextElementSibling;
    if (!panel) return;
    const setState = (open) => {
      trigger.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      panel.style.display = open ? '' : 'none';
    };
    setState(trigger.getAttribute('aria-expanded') === 'true');
    const onClick = () => setState(trigger.getAttribute('aria-expanded') !== 'true');
    trigger.addEventListener('click', onClick);
    cleanups.push(() => trigger.removeEventListener('click', onClick));
  });
  return () => cleanups.forEach((fn) => fn());
}

export default function useLegacyEnhancements() {
  useEffect(() => {
    // Keep the original anchors as normal links so every route also works after a direct refresh.
    const aliases = {
      '/about-us.html': '/about',
      'about-us.html': '/about',
      '/contact-us.html': '/contact',
      'contact-us.html': '/contact',
      '/services.html': '/services',
      'services.html': '/services',
      '/privacy-policy.html': '/privacy-policy',
      'privacy-policy.html': '/privacy-policy',
      '/terms-of-use.html': '/terms-of-use',
      'terms-of-use.html': '/terms-of-use'
    };
    document.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      if (aliases[href]) a.setAttribute('href', aliases[href]);
    });

    const commonScript = injectInlineScript(commonCode, 'uc-react-common-enhancements');
    const cleanupSuccessSliders = wireSuccessSliders();
    const isHome = window.location.pathname === '/' || window.location.pathname.endsWith('/index.html');
    const homeScript = isHome ? injectInlineScript(homeCode, 'uc-react-home-enhancements') : null;
    const cleanupFaqs = wireFaqs();
    const cleanupCal = wireCalEmbed();

    return () => {
      cleanupFaqs();
      cleanupSuccessSliders();
      cleanupCal();
      commonScript?.remove();
      homeScript?.remove();
      document.body.classList.remove('uc-mobile-menu-open');
    };
  }, []);
}
