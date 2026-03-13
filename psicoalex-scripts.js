/**
 * PsicoaleX v7.5 - Scripts externos
 * Subir a GitHub y usar jsDelivr: https://cdn.jsdelivr.net/gh/USUARIO/REPO@main/psicoalex-scripts.js
 */

(function() {
  'use strict';
  
  // ==========================================
  // BACK TO TOP
  // ==========================================
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;
    
    // Mostrar/ocultar botón
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    }, { passive: true });
    
    // Click para volver arriba
    btn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  
  // ==========================================
  // READING PROGRESS BAR
  // ==========================================
  function initReadingProgress() {
    // Crear la barra si no existe
    var bar = document.getElementById('reading-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'reading-progress';
      document.body.insertBefore(bar, document.body.firstChild);
    }
    
    // Actualizar progreso
    window.addEventListener('scroll', function() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }, { passive: true });
  }
  
  // ==========================================
  // MENU MOVIL - MEJORAS
  // ==========================================
  function initMobileMenu() {
    var toggle = document.getElementById('navbar-toggle');
    var navbar = document.getElementById('navbar');
    
    if (!toggle || !navbar) return;
    
    // Cerrar menú al hacer click en un enlace (móvil)
    var links = navbar.querySelectorAll('.nav-link');
    links.forEach(function(link) {
      link.addEventListener('click', function() {
        if (window.innerWidth < 992) {
          toggle.checked = false;
        }
      });
    });
    
    // Cerrar menú al presionar Escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && toggle.checked) {
        toggle.checked = false;
      }
    });
  }
  
  // ==========================================
  // SUBMENUS - ACORDEON
  // ==========================================
  function initSubmenus() {
    var toggles = document.querySelectorAll('.submenu-toggle');
    
    toggles.forEach(function(toggle) {
      toggle.addEventListener('change', function() {
        // Cerrar otros submenús abiertos
        var parent = this.closest('.has-submenu');
        if (!parent) return;
        
        var siblings = parent.parentElement.querySelectorAll('.has-submenu');
        siblings.forEach(function(sibling) {
          if (sibling !== parent) {
            var otherToggle = sibling.querySelector('.submenu-toggle');
            if (otherToggle) otherToggle.checked = false;
          }
        });
      });
    });
  }
  
  // ==========================================
  // DARK MODE - GUARDAR PREFERENCIA
  // ==========================================
  function initDarkMode() {
    var html = document.documentElement;
    var darkToggler = document.getElementById('dark-toggler');
    
    // Cargar preferencia guardada
    if (localStorage.getItem('theme') === 'dark') {
      html.classList.add('dark-mode');
    }
    
    // Guardar preferencia al cambiar
    if (darkToggler) {
      darkToggler.addEventListener('click', function() {
        setTimeout(function() {
          if (html.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
          } else {
            localStorage.setItem('theme', 'light');
          }
        }, 100);
      });
    }
  }
  
  // ==========================================
  // LAZY LOADING IMÁGENES
  // ==========================================
  function initLazyLoad() {
    var images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
      var imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      });
      
      images.forEach(function(img) {
        imageObserver.observe(img);
      });
    }
  }
  
  // ==========================================
  // ANIMACIONES AL SCROLL
  // ==========================================
  function initScrollAnimations() {
    var animatedElements = document.querySelectorAll('.item-post, #sidebar .widget, .card');
    
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
      
      animatedElements.forEach(function(el) {
        el.classList.add('reveal-init');
        observer.observe(el);
      });
    }
  }
  
  // ==========================================
  // INICIALIZAR TODO
  // ==========================================
  function init() {
    initBackToTop();
    initReadingProgress();
    initMobileMenu();
    initSubmenus();
    initDarkMode();
    initLazyLoad();
    initScrollAnimations();
  }
  
  // Esperar a que el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
})();
