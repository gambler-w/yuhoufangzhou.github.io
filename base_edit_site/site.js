const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.getElementById('navMenu');
menuToggle?.addEventListener('click', () => navMenu.classList.toggle('open'));

// 首屏大图轮播
(function () {
  const track = document.getElementById('heroBannerTrack');
  const prevBtn = document.getElementById('heroBannerPrev');
  const nextBtn = document.getElementById('heroBannerNext');

  if (!track || !prevBtn || !nextBtn) return;

  const slides = Array.from(track.querySelectorAll('.hero-banner-slide'));
  if (!slides.length) return;

  let current = 0;
  let autoTimer = null;

  function update() {
    track.style.transform = `translateX(-${current * 100}%)`;
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    update();
    restartAuto();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  function restartAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  const shell = track.closest('.hero-banner-shell');
  shell?.addEventListener('mouseenter', () => clearInterval(autoTimer));
  shell?.addEventListener('mouseleave', restartAuto);

  update();
  restartAuto();
})();

// 首页/成果与服务共用：横向卡片轮播（支持多个轮播）
(function () {
  const sliders = document.querySelectorAll('[data-slider]');
  if (!sliders.length) return;

  sliders.forEach((slider) => {
    const track = slider.querySelector('.slider-track');
    const cards = Array.from(slider.querySelectorAll('.case-card'));
    const nextBtn = slider.querySelector('[data-next]');
    const prevBtn = slider.querySelector('[data-prev]');

    if (!track || !cards.length) return;

    let current = 0;
    const gap = 20;

    const perView = () => {
      if (window.innerWidth <= 920) return 1;
      if (window.innerWidth <= 1100) return 2;
      return 3;
    };

    const pageWidth = () => {
      const card = cards[0];
      return card ? card.getBoundingClientRect().width + gap : 0;
    };

    const maxIndex = () => Math.max(0, cards.length - perView());

    const update = () => {
      current = Math.min(current, maxIndex());
      track.style.transform = `translateX(-${current * pageWidth()}px)`;
    };

    nextBtn?.addEventListener('click', () => {
      current = current >= maxIndex() ? 0 : current + 1;
      update();
    });

    prevBtn?.addEventListener('click', () => {
      current = current <= 0 ? maxIndex() : current - 1;
      update();
    });

    let auto = setInterval(() => {
      current = current >= maxIndex() ? 0 : current + 1;
      update();
    }, 4200);

    slider.addEventListener('mouseenter', () => clearInterval(auto));
    slider.addEventListener('mouseleave', () => {
      clearInterval(auto);
      auto = setInterval(() => {
        current = current >= maxIndex() ? 0 : current + 1;
        update();
      }, 4200);
    });

    window.addEventListener('resize', update);
    update();
  });
})();

// 成果与服务页：交互案例轮播
(function () {
  const slides = Array.from(document.querySelectorAll('.case-slide'));
  const tabs = Array.from(document.querySelectorAll('.carousel-tab'));
  const dotsWrap = document.getElementById('carouselDots');
  const prevSlideBtn = document.getElementById('prevSlide');
  const nextSlideBtn = document.getElementById('nextSlide');

  if (!slides.length || !tabs.length || !dotsWrap || !prevSlideBtn || !nextSlideBtn) return;

  let currentSlide = 0;
  let autoTimer = null;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-btn';
    dot.style.width = '12px';
    dot.style.height = '12px';
    dot.style.padding = '0';
    dot.style.borderRadius = '999px';
    dot.style.boxShadow = 'none';
    dot.style.border = 'none';
    dot.style.background = i === 0 ? '#57b319' : '#d7e2d4';
    dot.setAttribute('aria-label', '切换到第' + (i + 1) + '个案例');
    dot.addEventListener('click', () => showSlide(i));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.children);

  function setInfoBox(slide, title, desc, theme) {
    const box = slide.querySelector('.case-info');
    const h4 = box?.querySelector('h4');
    const p = box?.querySelector('p');
    if (!box || !h4 || !p) return;

    box.className = 'case-info';
    if (theme) box.classList.add(theme);
    h4.textContent = title;
    p.textContent = desc;
  }

  function resetInfoBox(slide) {
    setInfoBox(
      slide,
      slide.dataset.defaultTitle || '👆 互动探索',
      slide.dataset.defaultDesc || '请悬停查看说明。',
      ''
    );
  }

  slides.forEach(slide => {
    resetInfoBox(slide);
    slide.querySelectorAll('.hotspot').forEach(el => {
      const title = el.dataset.title;
      const desc = el.dataset.desc;
      const theme = el.dataset.theme || '';

      ['mouseenter', 'focus'].forEach(evt => {
        el.addEventListener(evt, () => setInfoBox(slide, title, desc, theme));
      });

      ['mouseleave', 'blur'].forEach(evt => {
        el.addEventListener(evt, () => resetInfoBox(slide));
      });
    });
  });

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });

    tabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === currentSlide);
    });

    dots.forEach((dot, i) => {
      dot.style.background = i === currentSlide ? '#57b319' : '#d7e2d4';
    });

    resetInfoBox(slides[currentSlide]);
    restartAuto();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => showSlide(i));
  });

  prevSlideBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  nextSlideBtn.addEventListener('click', () => showSlide(currentSlide + 1));

  function restartAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => showSlide(currentSlide + 1), 7000);
  }

  restartAuto();
})();