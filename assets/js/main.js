/**
 * Portfolio - Main JavaScript
 * Single source of truth for projects: edit PROJECTS to update both slideshow and list.
 */

(function () {
  'use strict';

  // Add or edit projects here; both slideshow and list update from this.
  var PROJECTS = [
    {
      title: 'WEAMP',
      url: 'https://github.com/yourusername/weamp',
      image: 'assets/img/works/weamp.png',
      imageAlt: 'WEAMP - Workers and Employers Affairs Management Platform',
      description: 'WEAMP is developed primarily to address the handling of workers experiencing labor disputes and employment issues efficiently, a mandate to be achieved by the WAO.',
      tech: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', alt: 'HTML5' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', alt: 'CSS3' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', alt: 'JavaScript' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', alt: 'MySQL' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg', alt: 'Bootstrap' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', alt: 'PHP' }
      ]
    },
    {
      title: 'Hi, Gene!',
      url: 'https://github.com/yourusername/hi-gene',
      image: 'assets/img/works/hi-gene.png',
      imageAlt: 'Hi, Gene! - hygiene education app mock-up',
      description: 'Hi, Gene! is a mock-up application to teach children about good hygiene!',
      tech: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg', alt: 'Bootstrap' }
      ]
    },
    {
      title: 'Shadows of Deception',
      url: 'https://github.com/yourusername/shadows-of-deception',
      image: 'assets/img/works/shadows-of-deception.png',
      imageAlt: 'Shadows of Deception - heist table-top RPG companion app',
      description: 'This one is a companion app for our tabletop game!',
      tech: [
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg', alt: 'C#' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg', alt: 'Unity' },
        { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg', alt: 'Bootstrap' }
      ]
    }
    
  ];

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function techIconsHtml(tech) {
    return tech.map(function (t) {
      return '<img src="' + escapeHtml(t.src) + '" alt="' + escapeHtml(t.alt) + '" width="36" height="36">';
    }).join('');
  }

  function projectCardInnerHtml(project) {
    var techHtml = techIconsHtml(project.tech);
    return '<div class="col-md-6 project-card-visual">' +
      '<a href="' + escapeHtml(project.url) + '" class="project-link d-block h-100" target="_blank" rel="noopener noreferrer" aria-label="View ' + escapeHtml(project.title) + ' project">' +
      '<img src="' + escapeHtml(project.image) + '" alt="' + escapeHtml(project.imageAlt) + '" class="project-img">' +
      '</a></div>' +
      '<div class="col-md-6 project-card-body d-flex flex-column justify-content-center">' +
      '<p class="project-desc">' + escapeHtml(project.description) + '</p>' +
      '<p class="tech-used-label">&gt; TECH USED &gt;&gt;</p>' +
      '<div class="tech-used-icons d-flex flex-wrap gap-2">' + techHtml + '</div>' +
      '</div>';
  }

  function buildWorksViews() {
    var carouselInner = document.getElementById('worksCarouselInner');
    var worksList = document.getElementById('worksList');
    if (!carouselInner || !worksList || !PROJECTS.length) return;

    var slideHtml = '';
    var listHtml = '';
    PROJECTS.forEach(function (project, i) {
      var inner = projectCardInnerHtml(project);
      slideHtml += '<div class="carousel-item' + (i === 0 ? ' active' : '') + '"><div class="project-card row g-0 align-items-stretch">' + inner + '</div></div>';
      listHtml += '<article class="project-card row g-0 align-items-stretch mb-4">' + inner + '</article>';
    });

    carouselInner.innerHTML = slideHtml;
    worksList.innerHTML = listHtml;
  }

  function initCarousel() {
    var carouselEl = document.getElementById('worksCarousel');
    var prevBtn = document.getElementById('worksCarouselPrev');
    var nextBtn = document.getElementById('worksCarouselNext');
    if (!carouselEl || !prevBtn || !nextBtn || !PROJECTS.length) return;

    var carousel = new bootstrap.Carousel(carouselEl, { interval: false });

    prevBtn.addEventListener('click', function () {
      carousel.prev();
    });
    nextBtn.addEventListener('click', function () {
      carousel.next();
    });

    carouselEl.addEventListener('slide.bs.carousel', function () {
      prevBtn.disabled = true;
      nextBtn.disabled = true;
    });

    carouselEl.addEventListener('slid.bs.carousel', function () {
      prevBtn.disabled = false;
      nextBtn.disabled = false;
    });
  }

  function initWorks() {
    buildWorksViews();
    initCarousel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWorks);
  } else {
    initWorks();
  }

  // Works view toggle: Slideshow vs List
  var worksViewSlideshow = document.getElementById('worksViewSlideshow');
  var worksViewList = document.getElementById('worksViewList');
  var worksCarouselWrap = document.getElementById('worksCarouselWrap');
  var worksListWrap = document.getElementById('worksListWrap');

  if (worksViewSlideshow && worksViewList && worksCarouselWrap && worksListWrap) {
    function setWorksView() {
      if (worksViewList.checked) {
        worksCarouselWrap.classList.add('d-none');
        worksListWrap.classList.remove('d-none');
      } else {
        worksCarouselWrap.classList.remove('d-none');
        worksListWrap.classList.add('d-none');
      }
    }
    worksViewSlideshow.addEventListener('change', setWorksView);
    worksViewList.addEventListener('change', setWorksView);
  }

  // About: show description in designated spot on hover/focus
  var aboutBox = document.querySelector('.about-box-items');
  var aboutSpot = document.getElementById('aboutDescriptionSpot');
  var aboutDefaultText = 'Hover over an item to read about it.';

  if (aboutBox && aboutSpot) {
    var spotText = aboutSpot.querySelector('.about-description-text');

    aboutBox.addEventListener('mouseover', function (e) {
      var item = e.target.closest('.favorite-item');
      if (item && item.dataset.description) {
        spotText.textContent = item.dataset.description;
        aboutSpot.classList.add('is-active');
      }
    });

    aboutBox.addEventListener('mouseout', function (e) {
      var item = e.target.closest('.favorite-item');
      if (item) {
        spotText.textContent = aboutDefaultText;
        aboutSpot.classList.remove('is-active');
      }
    });

    aboutBox.addEventListener('focusin', function (e) {
      var item = e.target.closest('.favorite-item');
      if (item && item.dataset.description) {
        spotText.textContent = item.dataset.description;
        aboutSpot.classList.add('is-active');
      }
    });

    aboutBox.addEventListener('focusout', function (e) {
      var item = e.target.closest('.favorite-item');
      if (item) {
        spotText.textContent = aboutDefaultText;
        aboutSpot.classList.remove('is-active');
      }
    });
  }

  // Back to Top button
  var backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    });

    backToTopBtn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // About: fullscreen bear
  var bear = document.querySelector('.favorite-item--bear');
  if (bear) {
    bear.addEventListener('click', function () {
      bear.classList.toggle('fullscreen');
      document.body.classList.toggle('modal-open');
    });
  }
})();