document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  toggle?.addEventListener('click', () => nav?.classList.toggle('open'));

  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in');
    });
  }, { threshold: .12 });
  reveals.forEach(el => io.observe(el));

  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.addEventListener('mousemove', (e) => {
      const r = heroVisual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      heroVisual.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    heroVisual.addEventListener('mouseleave', () => {
      heroVisual.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }

  const scenario = document.querySelector('[data-scenario]');
  if (scenario) {
    const data = [
      { title: '常温陈列试样', icon: '🥭', text: '面向门店、礼盒、短周期陈列，重点观察失水、软化、表观变化。', tags: ['货架期', '外观', '硬度'] },
      { title: '冷链流通试样', icon: '❄️', text: '面向生鲜电商、冷库周转，重点观察温度波动下的稳定性。', tags: ['冷链', '周转', '稳定'] },
      { title: '高湿环境试样', icon: '💧', text: '面向高湿储藏与吸潮敏感品类，重点观察受潮、渗水与材料完整性。', tags: ['高湿', '阻水', '完整'] }
    ];
    const title = scenario.querySelector('[data-s-title]');
    const icon = scenario.querySelector('[data-s-icon]');
    const text = scenario.querySelector('[data-s-text]');
    const tags = scenario.querySelector('[data-s-tags]');
    scenario.querySelectorAll('.stage-tab').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        scenario.querySelectorAll('.stage-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        title.textContent = data[idx].title;
        icon.textContent = data[idx].icon;
        text.textContent = data[idx].text;
        tags.innerHTML = data[idx].tags.map(t => `<span class="tag">${t}</span>`).join('');
      });
    });
  }
});
