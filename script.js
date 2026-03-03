(function () {
  'use strict';

  // ===== 移动导航切换 =====
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // 点击导航链接后关闭菜单
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== 平滑滚动（锚点链接） =====
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (href.length === 1) return; // 只是 '#'

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        target.scrollIntoView();
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });

  // ===== Reveal 动画（滚动时淡入） =====
  const setupRevealAnimation = () => {
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && revealElements.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );

      revealElements.forEach((el) => observer.observe(el));
    } else {
      // Fallback：不支持 IntersectionObserver 时立即显示
      revealElements.forEach((el) => el.classList.add('reveal-visible'));
    }
  };

  // ===== 项目过滤 =====
  const setupProjectFilter = () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0 || projectCards.length === 0) return;

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        // 更新按钮状态
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        // 过滤项目
        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');

          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'none';
            }, 10);
          } else {
            card.style.opacity = '0.3';
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  };

  // ===== 平滑过渡效果 =====
  const setupTransitions = () => {
    const cards = document.querySelectorAll('.project-card, .blog-card, .stat-card');
    cards.forEach((card) => {
      card.style.transition = 'all 0.3s ease';
    });
  };

  // ===== 初始化函数 =====
  const init = () => {
    setupRevealAnimation();
    setupProjectFilter();
    setupTransitions();
  };

  // 文档加载完毕后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ===== 键盘导航（可选） =====
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // ===== 响应式监听 =====
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mainNav) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
