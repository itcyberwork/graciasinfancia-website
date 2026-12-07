/* ==========================================================================
   Gracias infancia (V2) | Main Application Controller
   Introductory Video Player, Navigation, Pillars, Breathing, Contact & Sync
   ========================================================================== */

(function (global) {
  'use strict';

  var INTRO_REEL_URL = 'https://www.facebook.com/reel/1587428832560335/';
  var activePillarIndex = 0;
  var breathTimer = null;
  var breathRunning = false;
  var toastTimeout = null;

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function initIntroVideo() {
    var posterBtn = document.getElementById('playIntroBtn');
    var secondaryBtn = document.getElementById('playIntroBtnSecondary');
    var iframeWrap = document.getElementById('introIframeWrap');

    if (!posterBtn || !iframeWrap) return;

    function launchVideoEmbed() {
      if (iframeWrap.classList.contains('is-active')) return;
      var embedSrc = 'https://www.facebook.com/plugins/video.php?href=' +
        encodeURIComponent(INTRO_REEL_URL) +
        '&show_text=false&autoplay=true';

      posterBtn.style.display = 'none';
      iframeWrap.innerHTML =
        '<iframe src="' + embedSrc + '" ' +
          'title="Video introductorio Irlanda Perez - Gracias infancia" ' +
          'allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" ' +
          'allowfullscreen></iframe>';
      iframeWrap.classList.add('is-active');
    }

    posterBtn.addEventListener('click', launchVideoEmbed);
    if (secondaryBtn) {
      secondaryBtn.addEventListener('click', launchVideoEmbed);
    }
  }

  function renderPillar(index) {
    var items = global.GI_I18N.t('pillars.items');
    if (!Array.isArray(items) || !items[index]) return;
    activePillarIndex = index;
    var item = items[index];

    document.getElementById('pillarNum').textContent = item.num;
    document.getElementById('pillarTitle').textContent = item.title;
    document.getElementById('pillarBody').textContent = item.body;
    document.getElementById('pillarPractice').textContent = item.practice;

    document.querySelectorAll('.pillar-tab').forEach(function (tab, idx) {
      var selected = idx === index;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
  }

  function initPillars() {
    document.querySelectorAll('.pillar-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var idx = parseInt(tab.getAttribute('data-pillar'), 10);
        if (!isNaN(idx)) renderPillar(idx);
      });
    });
    renderPillar(0);
    global.addEventListener('gi:langchange', function () {
      renderPillar(activePillarIndex);
    });
  }

  function initBreathingWidget() {
    var orb = document.getElementById('breathOrb');
    var label = document.getElementById('breathLabel');
    var status = document.getElementById('breathStatus');
    var btn = document.getElementById('breathToggleBtn');
    if (!orb || !btn) return;

    function stopExercise(completed) {
      breathRunning = false;
      clearTimeout(breathTimer);
      orb.className = 'breath-orb';
      label.textContent = completed ? global.GI_I18N.t('pause.done') : global.GI_I18N.t('pause.ready');
      status.textContent = completed ? global.GI_I18N.t('pause.doneHint') : global.GI_I18N.t('pause.hint');
      btn.textContent = global.GI_I18N.t('pause.start');
    }

    function runCycle(cycleIndex) {
      if (!breathRunning) return;
      if (cycleIndex >= 3) {
        stopExercise(true);
        return;
      }

      orb.className = 'breath-orb phase-inhale';
      label.textContent = global.GI_I18N.t('pause.inhale');
      status.textContent = global.GI_I18N.t('pause.inhaleHint');

      breathTimer = setTimeout(function () {
        if (!breathRunning) return;
        orb.className = 'breath-orb phase-hold';
        label.textContent = global.GI_I18N.t('pause.hold');
        status.textContent = global.GI_I18N.t('pause.holdHint');

        breathTimer = setTimeout(function () {
          if (!breathRunning) return;
          orb.className = 'breath-orb phase-exhale';
          label.textContent = global.GI_I18N.t('pause.exhale');
          status.textContent = global.GI_I18N.t('pause.exhaleHint');

          breathTimer = setTimeout(function () {
            runCycle(cycleIndex + 1);
          }, 6000);
        }, 4000);
      }, 4000);
    }

    btn.addEventListener('click', function () {
      if (breathRunning) stopExercise(false);
      else {
        breathRunning = true;
        btn.textContent = global.GI_I18N.t('pause.stop');
        runCycle(0);
      }
    });

    global.addEventListener('gi:langchange', function () {
      if (!breathRunning) stopExercise(false);
      else btn.textContent = global.GI_I18N.t('pause.stop');
    });
  }

  function initNavigation() {
    var header = document.getElementById('siteHeader');
    var menuToggle = document.getElementById('menuToggle');
    var mobileNav = document.getElementById('mobileNav');

    global.addEventListener('scroll', function () {
      if (header) header.classList.toggle('is-scrolled', global.scrollY > 12);
    }, { passive: true });

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
      });

      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileNav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          mobileNav.setAttribute('aria-hidden', 'true');
        });
      });
    }

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.GI_I18N.setLang(btn.getAttribute('data-lang-btn'));
      });
    });
  }

  function initContactAndConference() {
    var bookBtn = document.getElementById('bookConferenceBtn');
    var form = document.getElementById('contactForm');
    var feedback = document.getElementById('contactFeedback');

    if (bookBtn) {
      bookBtn.addEventListener('click', function () {
        var topic = document.getElementById('contactTopic');
        if (topic) topic.value = 'conferencia';
      });
    }

    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('contactName').value || '').trim();
      var topicSelect = document.getElementById('contactTopic');
      var topicText = topicSelect.options[topicSelect.selectedIndex].text;
      var msg = (document.getElementById('contactMessage').value || '').trim();

      if (!name || !msg) {
        feedback.textContent = global.GI_I18N.t('contact.validationError');
        feedback.classList.add('is-visible');
        return;
      }

      var fullMessage = 'Hola Gracias infancia / Irlanda Perez. Soy ' + name + '. Tema: ' + topicText + '. Mensaje: ' + msg;
      var waUrl = 'https://wa.me/13133980864?text=' + encodeURIComponent(fullMessage);

      feedback.textContent = global.GI_I18N.t('contact.openingWhatsapp');
      feedback.classList.add('is-visible');
      global.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  function initSyncModal() {
    var modal = document.getElementById('syncModal');
    var openBtn = document.getElementById('openSyncModalBtn');
    var closeBtn = document.getElementById('closeSyncModalBtn');
    var form = document.getElementById('syncConfigForm');
    var resetBtn = document.getElementById('resetSyncBtn');
    var providerSelect = document.getElementById('syncProviderSelect');
    var widgetInput = document.getElementById('syncWidgetIdInput');

    if (!modal || !openBtn) return;

    function openModal() {
      var cfg = global.GI_FB_SYNC.getActiveConfig();
      providerSelect.value = cfg.provider || 'elfsight';
      widgetInput.value = cfg.widgetId || '';
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var provider = providerSelect.value;
      var idVal = (widgetInput.value || '').trim();
      if (provider !== 'curated' && !idVal) {
        showToast(global.GI_I18N.t('syncModal.missingIdToast'));
        return;
      }
      global.GI_FB_SYNC.savePreviewConfig(provider, idVal);
      closeModal();
      showToast(global.GI_I18N.t('syncModal.savedToast'));
    });

    resetBtn.addEventListener('click', function () {
      global.GI_FB_SYNC.resetPreviewConfig();
      closeModal();
      showToast(global.GI_I18N.t('syncModal.resetToast'));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    global.GI_I18N.applyTranslations();
    initNavigation();
    initIntroVideo();
    initPillars();
    initBreathingWidget();
    initContactAndConference();
    initSyncModal();
    global.GI_FB_SYNC.init();
    global.GI_QUIZ.init();
  });

  global.GI_APP = { showToast: showToast };
})(window);
