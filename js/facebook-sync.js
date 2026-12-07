/* ==========================================================================
   Gracias infancia (V2) | Visual Facebook Cards + Automatic Live Sync
   Each card features a REAL visual preview from Facebook + direct Reel link.
   Supports 1-click Elfsight / SociableKIT permanent auto-sync when ready.
   ========================================================================== */

(function (global) {
  'use strict';

  var DEFAULT_SYNC_CONFIG = {
    provider: 'curated', // 'elfsight' | 'sociablekit' | 'curated'
    widgetId: ''
  };

  var CURATED_POSTS = [
    {
      id: 'reel-1',
      category: 'carga-mental',
      keyword: 'MAPA',
      image: 'assets/images/reel-carga-mental.jpg',
      url: 'https://www.facebook.com/reel/28559202553670227/',
      es: {
        badge: 'Carga Mental',
        source: 'Reel de Gracias infancia',
        title: 'No estás cansada porque haces mucho. Estás cansada porque lo recuerdas todo.',
        desc: 'La diferencia entre recibir ayuda y dejar de cargar mentalmente con cada detalle del hogar.'
      },
      en: {
        badge: 'Mental Load',
        source: 'Gracias infancia Reel',
        title: 'You are not tired because you do so much. You are tired because you remember it all.',
        desc: 'The difference between getting occasional help and truly stepping out of carrying every detail alone.'
      }
    },
    {
      id: 'reel-2',
      category: 'sin-culpa',
      keyword: 'CULPA',
      image: 'assets/images/reel-sin-culpa.jpg',
      url: 'https://www.facebook.com/reel/1566896918096894/',
      es: {
        badge: 'Mamá sin Culpa',
        source: 'Reel de Irlanda Pérez',
        title: 'El verdadero reto es aprender a estar presente donde decides estar, sin culparte.',
        desc: 'No tienes que elegir entre ser una gran mamá y ser una mujer que trabaja por sus sueños.'
      },
      en: {
        badge: 'Guilt-Free Mom',
        source: 'Irlanda Perez Reel',
        title: 'The real challenge is learning to be present where you choose to be, without guilt.',
        desc: 'You do not have to choose between being a devoted mother and pursuing your personal dreams.'
      }
    },
    {
      id: 'reel-3',
      category: 'pausa',
      keyword: 'ENERGÍA',
      image: 'assets/images/reel-descanso.jpg',
      url: 'https://www.facebook.com/reel/1051241737909854/',
      es: {
        badge: 'Pausa y Descanso',
        source: 'Reel de Irlanda Pérez',
        title: 'Descansar no es un premio por terminarlo todo, es una necesidad.',
        desc: 'Cómo crear pequeños espacios de descanso real sin sentir que debes estar disponible para todos todo el tiempo.'
      },
      en: {
        badge: 'Pause & Rest',
        source: 'Irlanda Perez Reel',
        title: 'Rest is not a reward for finishing everything — it is a real need.',
        desc: 'How to build small pockets of real rest without feeling you must be available to everyone non-stop.'
      }
    },
    {
      id: 'reel-4',
      category: 'liderazgo',
      keyword: 'MAMÁ LÍDER',
      image: 'assets/images/reel-mama-lider.jpg',
      url: 'https://www.facebook.com/reel/1281466570518850/',
      es: {
        badge: 'Mamá Líder',
        source: 'Reel de Gracias infancia',
        title: 'Mamá: la que usa herramientas, no se derrumba ante estándares.',
        desc: '3 cambios simples en eventos con tus hijos para bajar expectativas irreales y volver a disfrutar.'
      },
      en: {
        badge: 'Mom Leader',
        source: 'Gracias infancia Reel',
        title: 'A mom who uses real tools does not collapse under impossible standards.',
        desc: '3 simple mindset shifts for family events so you can lower pressure and genuinely enjoy the moment.'
      }
    },
    {
      id: 'reel-5',
      category: 'liderazgo',
      keyword: 'PLANNER',
      image: 'assets/images/reel-planner.jpg',
      url: 'https://www.facebook.com/reel/1216119514067299/',
      es: {
        badge: 'Herramienta Diaria',
        source: 'Reel de Gracias infancia',
        title: '¿Te acuestas agotada y sientes que no hiciste nada?',
        desc: 'La herramienta de 3 columnas del Planner de Aclaración para reconocer lo que sostuviste hoy.'
      },
      en: {
        badge: 'Daily Tool',
        source: 'Gracias infancia Reel',
        title: 'Going to bed exhausted yet still feeling like you got nothing done?',
        desc: 'The 3-column Daily Clarity Planner practice to see what truly moved your day forward.'
      }
    },
    {
      id: 'reel-6',
      category: 'pausa',
      keyword: 'CALMA',
      image: 'assets/images/reel-crianza.jpg',
      url: 'https://www.facebook.com/reel/1739934483765665/',
      es: {
        badge: 'Crianza Consciente',
        source: 'Reel de Irlanda Pérez',
        title: 'Cuando llegas al límite, hasta lo más pequeño puede sentirse enorme.',
        desc: 'A veces no te falta paciencia; te sobra cansancio acumulado. Aprende a reconocer cuándo detenerte.'
      },
      en: {
        badge: 'Conscious Parenting',
        source: 'Irlanda Perez Reel',
        title: 'When you reach your limit, even the smallest thing can feel enormous.',
        desc: 'Sometimes you do not lack patience — you are carrying accumulated exhaustion. Learn when to pause.'
      }
    }
  ];

  var activeFilter = 'all';

  function getActiveConfig() {
    try {
      var saved = global.localStorage.getItem('gi_fb_sync_v2_override');
      if (saved) {
        var parsed = JSON.parse(saved);
        if (parsed && parsed.provider) return parsed;
      }
    } catch (err) {
      // Ignore storage error
    }
    return DEFAULT_SYNC_CONFIG;
  }

  function savePreviewConfig(provider, widgetId) {
    try {
      global.localStorage.setItem('gi_fb_sync_v2_override', JSON.stringify({
        provider: provider,
        widgetId: (widgetId || '').trim()
      }));
    } catch (err) {
      // Ignore
    }
    renderSyncArea();
  }

  function resetPreviewConfig() {
    try {
      global.localStorage.removeItem('gi_fb_sync_v2_override');
    } catch (err) {
      // Ignore
    }
    renderSyncArea();
  }

  function sanitizeId(raw) {
    return String(raw || '').replace(/[^a-zA-Z0-9_-]/g, '');
  }

  function mountLiveConnector(config) {
    var mountEl = document.getElementById('fbLiveMount');
    var curatedWrap = document.getElementById('fbCuratedWrapper');
    var dot = document.getElementById('fbSyncDot');
    var statusText = document.getElementById('fbSyncStatusText');

    if (!mountEl || !curatedWrap) return false;

    var cleanId = sanitizeId(config.widgetId);
    if (!cleanId || config.provider === 'curated') {
      mountEl.style.display = 'none';
      mountEl.innerHTML = '';
      curatedWrap.style.display = 'block';
      if (dot) dot.classList.remove('sync-dot--live');
      if (statusText) statusText.textContent = global.GI_I18N.t('feed.statusReady');
      return false;
    }

    curatedWrap.style.display = 'none';
    mountEl.style.display = 'block';
    mountEl.innerHTML = '';

    if (config.provider === 'elfsight') {
      var widgetDiv = document.createElement('div');
      widgetDiv.className = 'elfsight-app-' + cleanId;
      widgetDiv.setAttribute('data-elfsight-app-lazy', '');
      mountEl.appendChild(widgetDiv);

      if (!document.querySelector('script[src*="elfsightcdn.com/platform.js"]')) {
        var s = document.createElement('script');
        s.src = 'https://elfsightcdn.com/platform.js';
        s.async = true;
        document.body.appendChild(s);
      }
    } else if (config.provider === 'sociablekit') {
      var skDiv = document.createElement('div');
      skDiv.className = 'sk-ww-facebook-page-posts';
      skDiv.setAttribute('data-embed-id', cleanId);
      mountEl.appendChild(skDiv);

      var skScript = document.createElement('script');
      skScript.src = 'https://widgets.sociablekit.com/facebook-page-posts/widget.js';
      skScript.defer = true;
      mountEl.appendChild(skScript);
    }

    if (dot) dot.classList.add('sync-dot--live');
    if (statusText) statusText.textContent = global.GI_I18N.t('feed.statusLive');
    return true;
  }

  function renderCuratedGrid() {
    var grid = document.getElementById('fbCuratedGrid');
    if (!grid) return;

    var lang = global.GI_I18N.getLang();
    var watchLabel = global.GI_I18N.t('feed.watchOnFb');
    var kwPrefix = global.GI_I18N.t('feed.keywordPrefix');

    var visiblePosts = CURATED_POSTS.filter(function (post) {
      return activeFilter === 'all' || post.category === activeFilter;
    });

    grid.innerHTML = '';
    visiblePosts.forEach(function (post) {
      var copy = post[lang] || post.es;
      var card = document.createElement('article');
      card.className = 'feed-card';
      card.innerHTML =
        '<a class="feed-card__media" href="' + post.url + '" target="_blank" rel="noopener noreferrer">' +
          '<img src="' + post.image + '" alt="' + copy.title.replace(/"/g, '&quot;') + '" loading="lazy">' +
          '<span class="feed-card__badge">' + copy.badge + '</span>' +
          '<span class="feed-card__play" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"></polygon></svg>' +
          '</span>' +
        '</a>' +
        '<div class="feed-card__body">' +
          '<div>' +
            '<div class="feed-card__source">' + copy.source + '</div>' +
            '<h3 class="feed-card__title">' + copy.title + '</h3>' +
            '<p class="feed-card__desc">' + copy.desc + '</p>' +
          '</div>' +
          '<div class="feed-card__footer">' +
            '<span class="feed-card__keyword">' + kwPrefix + ' ' + post.keyword + '</span>' +
            '<a class="feed-card__link" href="' + post.url + '" target="_blank" rel="noopener noreferrer">' +
              '<span>' + watchLabel + '</span>' +
              '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
                '<line x1="7" y1="17" x2="17" y2="7"></line>' +
                '<polyline points="7 7 17 7 17 17"></polyline>' +
              '</svg>' +
            '</a>' +
          '</div>' +
        '</div>';
      grid.appendChild(card);
    });
  }

  function renderSyncArea() {
    var config = getActiveConfig();
    var isLive = mountLiveConnector(config);
    if (!isLive) {
      renderCuratedGrid();
    }
  }

  function initFacebookSync() {
    document.querySelectorAll('.filter-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        document.querySelectorAll('.filter-pill').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderCuratedGrid();
      });
    });

    renderSyncArea();

    global.addEventListener('gi:langchange', function () {
      renderSyncArea();
    });
  }

  global.GI_FB_SYNC = {
    init: initFacebookSync,
    getActiveConfig: getActiveConfig,
    savePreviewConfig: savePreviewConfig,
    resetPreviewConfig: resetPreviewConfig
  };
})(window);
