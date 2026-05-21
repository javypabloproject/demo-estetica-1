(function () {
  'use strict';

  /* ----------------------------------------------------------------
     Menú hamburguesa — móvil
  ---------------------------------------------------------------- */
  var toggleBtn = document.querySelector('.nav-toggle');
  var overlay   = document.querySelector('.nav-overlay');

  function abrirMenu() {
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.setAttribute('aria-label', 'Cerrar menú');
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function cerrarMenu() {
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Abrir menú');
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (toggleBtn && overlay) {
    toggleBtn.addEventListener('click', function () {
      toggleBtn.getAttribute('aria-expanded') === 'true' ? cerrarMenu() : abrirMenu();
    });

    overlay.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', cerrarMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        cerrarMenu();
        toggleBtn.focus();
      }
    });
  }

  /* ----------------------------------------------------------------
     Banner de cookies
  ---------------------------------------------------------------- */
  var banner      = document.getElementById('cookie-banner');
  var btnAceptar  = document.getElementById('cookie-aceptar');
  var btnRechazar = document.getElementById('cookie-rechazar');

  function ocultarBanner() {
    banner.classList.remove('is-visible');
    setTimeout(function () { banner.classList.add('is-oculto'); }, 450);
  }

  if (banner) {
    if (localStorage.getItem('cookies') === null) {
      setTimeout(function () { banner.classList.add('is-visible'); }, 900);
    } else {
      banner.classList.add('is-oculto');
    }

    if (btnAceptar) {
      btnAceptar.addEventListener('click', function () {
        localStorage.setItem('cookies', 'aceptadas');
        ocultarBanner();
      });
    }

    if (btnRechazar) {
      btnRechazar.addEventListener('click', function () {
        localStorage.setItem('cookies', 'rechazadas');
        ocultarBanner();
      });
    }
  }
}());
