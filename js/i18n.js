/* ==========================================================================
   Gracias infancia | Irlanda Perez (V2) — Bilingual Dictionary (ES / EN)
   Strict Zero Emojis | 100% ES/EN Key Parity
   ========================================================================== */

(function (global) {
  'use strict';

  var TRANSLATIONS = {
    es: {
      meta: {
        title: 'Gracias infancia | Irlanda Pérez — Bienestar Materno y Crianza Consciente'
      },
      nav: {
        video: 'Video',
        feed: 'En Facebook',
        quiz: 'Test Gratuito',
        about: 'Sobre Irlanda',
        speaking: 'Conferencias',
        contact: 'Contacto',
        cta: 'Hacer el Test'
      },
      hero: {
        eyebrow: 'Paternidad Efectiva • Conferencista EXMA',
        title: 'No necesitas ser una mamá perfecta. Necesitas <span>espacio para respirar.</span>',
        lead: 'Irlanda Pérez acompaña a mamás reales hacia una vida más saludable mental, física y espiritualmente: con herramientas prácticas para bajar la carga mental y disfrutar a su familia con presencia.',
        ctaPrimary: 'Ver video introductorio',
        ctaSecondary: 'Hacer el Test de Carga Mental',
        stat1Label: 'Método',
        stat1Val: 'Paternidad Efectiva',
        stat2Label: 'Ponencia',
        stat3Label: 'Base',
        photoCaption: '"El verdadero reto es aprender a estar presente donde decides estar, sin culparte."'
      },
      video: {
        eyebrow: 'En palabras de Irlanda',
        playLabel: 'Ver video explicativo',
        title: 'No estás desorganizada. Estás sobresaturada.',
        quote: '"Cuando no planeas, reaccionas. Cuando planeas, aclaras. Y cuando aclaras, lideras. Eso es Mamá Líder: no sobrevivir el día, dirigirlo."',
        desc: 'En este video introductorio de Gracias infancia, Irlanda explica por qué tantas mamás sienten agotamiento silencioso aunque lo estén dando todo, y cómo cambiar el piloto automático por claridad diaria.',
        point1: 'Cómo identificar la carga mental invisible que drena tu paciencia.',
        point2: 'Por qué el perfeccionismo genera culpa y cómo soltarlo con herramientas claras.',
        point3: 'El método práctico para volver a estar presente con tus hijos y tus metas.',
        btnPlay: 'Reproducir aquí',
        btnFb: 'Abrir este video en Facebook'
      },
      feed: {
        eyebrow: 'Contenido Real de Facebook',
        title: 'Lo más reciente de <span>Gracias infancia</span>',
        subtitle: 'Explora sus temas más vistos directamente con vista previa real. Haz clic en cualquier tarjeta para abrir el video completo en Facebook.',
        statusReady: 'Listo para sincronización automática en vivo con Gracias infancia (Facebook).',
        statusLive: 'Sincronización automática en vivo activa con la página oficial Gracias infancia.',
        visitPage: 'Página Gracias infancia',
        visitProfile: 'Perfil Irlanda Pérez',
        filterAll: 'Todos',
        filterLoad: 'Carga Mental',
        filterGuilt: 'Mamá sin Culpa',
        filterPause: 'Pausa y Descanso',
        filterLeader: 'Mamá Líder',
        watchOnFb: 'Ver en Facebook',
        keywordPrefix: 'Palabra clave:'
      },
      quiz: {
        eyebrow: 'Evaluación Interactiva Gratuita',
        title: 'Descubre tu nivel de <span>carga mental</span>',
        subtitle: 'Responde 7 preguntas breves y obtén un diagnóstico personalizado con pasos prácticos y la guía gratuita recomendada para tu momento actual.',
        prev: 'Anterior',
        next: 'Siguiente',
        finish: 'Ver mi resultado',
        stepTemplate: 'Pregunta {current} de {total}',
        loadCaption: 'Carga Mental',
        stepsTitle: '3 pasos prácticos para empezar hoy',
        giftLabel: 'Recurso gratuito recomendado para ti',
        giftCta: 'Solicitar este recurso',
        retake: 'Volver a hacer el test',
        copy: 'Copiar mi resultado',
        copiedToast: 'Resultado copiado al portapapeles.',
        dimPresence: 'Presencia Emocional',
        dimBoundaries: 'Límites y Descanso',
        dimGuilt: 'Libertad de Culpa'
      },
      about: {
        eyebrow: 'Sobre Irlanda Pérez',
        title: 'Acompañamiento real para <span>mamás efectivas, no perfectas.</span>',
        bioP1: 'Facilitadora del método Paternidad Efectiva, conferencista y creadora de Gracias infancia. Irlanda comparte herramientas emocionales claras para mujeres que trabajan, crían y lideran su hogar sin renunciar a su paz interior.',
        bioP2: 'Su comunidad reúne a mamás que eligen salir del agotamiento silencioso y construir un bienestar mental, físico y espiritual sostenible.',
        cred1: 'Facilitadora de Paternidad Efectiva',
        cred2: 'UNLA y Henry Ford College',
        cred3: 'Conferencista en EXMA Voices',
        cred4: 'Fundadora de Gracias infancia'
      },
      pillars: {
        tab0: 'Carga Mental',
        tab1: 'Mamá sin Culpa',
        tab2: 'Crianza Consciente',
        tab3: 'Mamá Líder',
        practiceLabel: 'Reflexión práctica del día',
        items: [
          {
            num: 'Pilar 01',
            title: 'Soltar la carga mental invisible',
            body: 'No estás cansada solo por lo que haces, sino por recordarlo, anticiparlo y sostenerlo todo en silencio. Aprender a vaciar tu mente, delegar y recibir ayuda te devuelve energía real.',
            practice: '"Hoy no tengo que sostener todo sola. ¿Qué una sola cosa puedo soltar o delegar antes de que termine el día?"'
          },
          {
            num: 'Pilar 02',
            title: 'Elegir presencia en lugar de culpa',
            body: 'No tienes que elegir entre ser una buena mamá y trabajar por tus sueños. El verdadero cambio llega cuando aprendes a estar presente donde decides estar, sin castigarte.',
            practice: '"Cuando estoy en mi trabajo, estoy en paz. Cuando estoy con mis hijos, estoy completa."'
          },
          {
            num: 'Pilar 03',
            title: 'Crianza consciente y límites sanos',
            body: 'Nuestros hijos aprenden más de cómo regulamos nuestras emociones que de nuestros sermones. Poner límites claros y cuidar tu sistema nervioso construye un hogar en calma.',
            practice: '"Antes de reaccionar desde el cansancio, hago una pausa y elijo responder con serenidad."'
          },
          {
            num: 'Pilar 04',
            title: 'Mamá líder: herramientas, no estándares imposibles',
            body: 'Cuando no planeas, reaccionas; cuando aclaras tu día, lideras. Usar herramientas prácticas te permite disfrutar de verdad la vida que estás construyendo junto a tus hijos.',
            practice: '"Bajar la exigencia irreal me devuelve el espacio para disfrutar nuestra vida juntos."'
          }
        ]
      },
      speaking: {
        eyebrow: 'Conferencia y Recursos',
        title: 'Mamá, <span>abre tu cofre</span>',
        desc: 'Presentada en el escenario de EXMA Voices: una conferencia emotiva y práctica sobre descubrir el tesoro interior para transformar tu vida y la de tu familia usando herramientas reales en lugar de culpa.',
        cta: 'Invitar a Irlanda a tu evento'
      },
      resources: {
        r1Title: 'Planner de Aclaración',
        r1Desc: 'Ordena tu mente en 5 minutos para dirigir tu día con calma.',
        r2Title: 'Guía Mamá sin Culpa',
        r2Desc: 'Claves para trabajar y descansar sin remordimiento.',
        r3Title: 'Mapa de Carga Mental',
        r3Desc: 'Cómo delegar y dejar de cargarlo todo en silencio.',
        r4Title: 'Pausa y Límites Sanos',
        r4Desc: 'Regula tu sistema nervioso antes de llegar al límite.'
      },
      pause: {
        eyebrow: 'Pausa de 30 Segundos',
        title: 'Respira antes de seguir corriendo',
        subtitle: 'Sigue el círculo en un ritmo suave (4 segundos inhala, 4 sostiene, 6 exhala) para liberar tensión en menos de un minuto.',
        ready: 'Lista',
        hint: 'Presiona iniciar para 3 respiraciones guiadas.',
        start: 'Iniciar pausa guiada',
        stop: 'Detener ejercicio',
        inhale: 'Inhala',
        hold: 'Sostén',
        exhale: 'Exhala',
        inhaleHint: 'Toma aire suavemente por la nariz (4 segundos)...',
        holdHint: 'Sostén el aire relajando tus hombros (4 segundos)...',
        exhaleHint: 'Suelta el aire despacio y libera tensión (6 segundos)...',
        done: 'En calma',
        doneHint: 'Completaste 3 respiraciones conscientes. Tu cuerpo ya recibió la señal de pausa.'
      },
      contact: {
        eyebrow: 'Contacto Directo',
        title: 'Escríbenos para <span>acompañamiento, guías o conferencias</span>',
        subtitle: 'Solicita cualquiera de las guías gratuitas, pregunta por acompañamiento en Paternidad Efectiva o invita a Irlanda a tu próximo evento.',
        phoneLabel: 'Teléfono / WhatsApp',
        locationLabel: 'Ubicación',
        socialLabel: 'Comunidad en Facebook',
        fbPageLink: 'Gracias infancia (Página)',
        nameLabel: 'Tu nombre',
        topicLabel: '¿En qué podemos ayudarte?',
        topicResource: 'Solicitar un recurso gratuito (Guía / Planner / Mapa)',
        topicCoaching: 'Acompañamiento en Paternidad Efectiva',
        topicSpeaking: 'Invitar a Irlanda a una conferencia o taller',
        topicOther: 'Otro mensaje',
        msgLabel: 'Mensaje',
        msgPlaceholder: 'Cuéntanos un poco sobre lo que necesitas...',
        submit: 'Enviar mensaje por WhatsApp',
        validationError: 'Por favor escribe tu nombre y un breve mensaje antes de enviar.',
        openingWhatsapp: 'Abriendo WhatsApp con tu mensaje listo para enviar a Gracias infancia.'
      },
      footer: {
        desc: 'Un espacio creado por Irlanda Pérez para el bienestar mental, físico y espiritual de mamás y familias conscientes.',
        exploreTitle: 'Explorar',
        connectTitle: 'Conexión',
        syncConfig: 'Configurar sincronización con Facebook',
        copyright: 'Gracias infancia & Irlanda Pérez. Todos los derechos reservados.',
        location: 'Lincoln Park, Michigan, Estados Unidos'
      },
      syncModal: {
        title: 'Activar sincronización automática con Facebook',
        intro: 'Esta página ya está preparada para mostrar automáticamente cada publicación y video nuevo de Gracias infancia en cuanto conectes tu código de Elfsight o SociableKIT.',
        step1: 'Entra a Elfsight (o SociableKIT), crea tu cuenta y elige "Facebook Feed".',
        step2: 'Presiona "Conectar con Facebook" con la cuenta de Irlanda y selecciona la página "Gracias infancia".',
        step3: 'Copia el código identificador (Widget ID) y pégalo aquí abajo para verlo en vivo, o guárdalo en js/facebook-sync.js para dejarlo permanente.',
        providerLabel: 'Herramienta conectora',
        providerCurated: 'Modo tarjetas destacadas actual',
        idLabel: 'Código identificador (Widget ID / Embed ID)',
        saveBtn: 'Aplicar vista previa en vivo',
        resetBtn: 'Restaurar tarjetas destacadas',
        savedToast: 'Conector en vivo activado en esta vista.',
        resetToast: 'Se restauraron las tarjetas destacadas con vista previa.',
        missingIdToast: 'Ingresa un Widget ID válido para activar el conector en vivo.'
      }
    },

    en: {
      meta: {
        title: 'Gracias infancia | Irlanda Perez — Maternal Wellness & Conscious Parenting'
      },
      nav: {
        video: 'Video',
        feed: 'On Facebook',
        quiz: 'Free Quiz',
        about: 'About Irlanda',
        speaking: 'Speaking',
        contact: 'Contact',
        cta: 'Take the Quiz'
      },
      hero: {
        eyebrow: 'Effective Parenting • EXMA Speaker',
        title: 'You do not need to be a perfect mom. You need <span>room to breathe.</span>',
        lead: 'Irlanda Perez guides real mothers toward a healthier life mentally, physically, and spiritually — offering practical tools to lower mental load and stay truly present with family.',
        ctaPrimary: 'Watch introductory video',
        ctaSecondary: 'Take the Mental Load Quiz',
        stat1Label: 'Method',
        stat1Val: 'Effective Parenting',
        stat2Label: 'Keynote',
        stat3Label: 'Based in',
        photoCaption: '"The real challenge is learning to be present wherever you choose to be, without guilt."'
      },
      video: {
        eyebrow: 'In Irlanda\'s Own Words',
        playLabel: 'Watch explanatory video',
        title: 'You are not disorganized. You are overloaded.',
        quote: '"When you do not plan, you react. When you plan, you clarify. And when you clarify, you lead. That is Mom Leader: not surviving the day, directing it."',
        desc: 'In this introductory Gracias infancia video, Irlanda explains why so many mothers experience quiet exhaustion even while giving their all, and how to trade autopilot for daily clarity.',
        point1: 'How to recognize the invisible mental load draining your patience.',
        point2: 'Why perfectionism fuels guilt and how to release it with clear tools.',
        point3: 'A practical framework to stay grounded with your children and your goals.',
        btnPlay: 'Play video here',
        btnFb: 'Open this video on Facebook'
      },
      feed: {
        eyebrow: 'Real Facebook Content',
        title: 'Latest from <span>Gracias infancia</span>',
        subtitle: 'Browse her most-watched topics with real visual previews. Click any card to open the full video directly on Facebook.',
        statusReady: 'Ready for automatic live synchronization with Gracias infancia (Facebook).',
        statusLive: 'Live automatic synchronization is active with the official Gracias infancia page.',
        visitPage: 'Gracias infancia Page',
        visitProfile: 'Irlanda Perez Profile',
        filterAll: 'All',
        filterLoad: 'Mental Load',
        filterGuilt: 'Guilt-Free Mom',
        filterPause: 'Pause & Rest',
        filterLeader: 'Mom Leader',
        watchOnFb: 'Watch on Facebook',
        keywordPrefix: 'Keyword:'
      },
      quiz: {
        eyebrow: 'Free Interactive Assessment',
        title: 'Discover your <span>mental load</span> level',
        subtitle: 'Answer 7 quick questions and receive a personalized wellness snapshot with practical next steps and the ideal free guide for your current season.',
        prev: 'Previous',
        next: 'Next',
        finish: 'See my result',
        stepTemplate: 'Question {current} of {total}',
        loadCaption: 'Mental Load',
        stepsTitle: '3 practical steps to start today',
        giftLabel: 'Recommended free resource for you',
        giftCta: 'Request this resource',
        retake: 'Retake the quiz',
        copy: 'Copy my result',
        copiedToast: 'Result copied to clipboard.',
        dimPresence: 'Emotional Presence',
        dimBoundaries: 'Boundaries & Rest',
        dimGuilt: 'Freedom from Guilt'
      },
      about: {
        eyebrow: 'About Irlanda Perez',
        title: 'Real guidance for <span>effective moms, not perfect ones.</span>',
        bioP1: 'Effective Parenting facilitator, keynote speaker, and founder of Gracias infancia. Irlanda shares practical emotional tools for women who work, raise children, and lead their homes without losing inner peace.',
        bioP2: 'Her community brings together mothers choosing to step out of quiet burnout and build lasting mental, physical, and spiritual well-being.',
        cred1: 'Effective Parenting Facilitator',
        cred2: 'UNLA & Henry Ford College',
        cred3: 'EXMA Voices Keynote Speaker',
        cred4: 'Founder of Gracias infancia'
      },
      pillars: {
        tab0: 'Mental Load',
        tab1: 'Guilt-Free Mom',
        tab2: 'Conscious Parenting',
        tab3: 'Mom Leader',
        practiceLabel: 'Daily practical reflection',
        items: [
          {
            num: 'Pillar 01',
            title: 'Releasing the invisible mental load',
            body: 'You are not tired only from doing so much — you are tired from remembering, anticipating, and carrying everything silently. Clearing your mind and accepting help restores real energy.',
            practice: '"I do not have to carry everything alone today. What is one task I can delegate or release before tonight?"'
          },
          {
            num: 'Pillar 02',
            title: 'Choosing presence over guilt',
            body: 'You do not have to choose between being a devoted mother and pursuing your personal goals. True peace starts when you allow yourself to be fully present where you choose to be.',
            practice: '"When I am working, I am at peace. When I am with my children, I am fully here."'
          },
          {
            num: 'Pillar 03',
            title: 'Conscious parenting & healthy boundaries',
            body: 'Children learn far more from how we regulate our nervous system than from lectures. Clear boundaries and calm routines build a home grounded in trust.',
            practice: '"Before reacting from exhaustion, I pause and choose to respond from calm."'
          },
          {
            num: 'Pillar 04',
            title: 'Mom leader: real tools, not impossible standards',
            body: 'When you do not plan, you react; when you clarify your day, you lead. Practical daily tools give you back the joy of living the life you are working so hard to build.',
            practice: '"Lowering impossible expectations returns the space to truly enjoy our life together."'
          }
        ]
      },
      speaking: {
        eyebrow: 'Keynote & Resources',
        title: 'Mama, <span>abre tu cofre</span>',
        desc: 'Presented on the EXMA Voices stage: a heartfelt, practical keynote about discovering the treasure within you to transform your life and your family using real tools instead of guilt.',
        cta: 'Invite Irlanda to your event'
      },
      resources: {
        r1Title: 'Daily Clarity Planner',
        r1Desc: 'Organize your mind in 5 minutes to direct your day calmly.',
        r2Title: 'Guilt-Free Mom Guide',
        r2Desc: 'Keys to work and rest without constant remorse.',
        r3Title: 'Mental Load Map',
        r3Desc: 'How to delegate and stop carrying everything silently.',
        r4Title: 'Pause & Healthy Boundaries',
        r4Desc: 'Regulate your nervous system before reaching your limit.'
      },
      pause: {
        eyebrow: '30-Second Pause',
        title: 'Breathe before rushing again',
        subtitle: 'Follow the circle in a calm rhythm (4s inhale, 4s hold, 6s exhale) to release tension in under a minute.',
        ready: 'Ready',
        hint: 'Press start for 3 guided breaths.',
        start: 'Start guided pause',
        stop: 'Stop exercise',
        inhale: 'Inhale',
        hold: 'Hold',
        exhale: 'Exhale',
        inhaleHint: 'Breathe in gently through your nose (4 seconds)...',
        holdHint: 'Hold softly and let your shoulders drop (4 seconds)...',
        exhaleHint: 'Exhale slowly and release tension (6 seconds)...',
        done: 'Grounded',
        doneHint: 'You completed 3 conscious breaths. Your body has received the signal to slow down.'
      },
      contact: {
        eyebrow: 'Direct Contact',
        title: 'Reach out for <span>guidance, guides, or speaking</span>',
        subtitle: 'Request any of the free community guides, ask about Effective Parenting support, or invite Irlanda to speak at your upcoming event.',
        phoneLabel: 'Phone / WhatsApp',
        locationLabel: 'Location',
        socialLabel: 'Facebook Community',
        fbPageLink: 'Gracias infancia (Page)',
        nameLabel: 'Your name',
        topicLabel: 'How can we help you?',
        topicResource: 'Request a free resource (Guide / Planner / Map)',
        topicCoaching: 'Effective Parenting guidance',
        topicSpeaking: 'Invite Irlanda to a conference or workshop',
        topicOther: 'Other message',
        msgLabel: 'Message',
        msgPlaceholder: 'Tell us briefly what you need...',
        submit: 'Send message via WhatsApp',
        validationError: 'Please enter your name and a brief message before sending.',
        openingWhatsapp: 'Opening WhatsApp with your message ready for Gracias infancia.'
      },
      footer: {
        desc: 'A space created by Irlanda Perez for the mental, physical, and spiritual well-being of conscious mothers and families.',
        exploreTitle: 'Explore',
        connectTitle: 'Connect',
        syncConfig: 'Configure Facebook Auto-Sync',
        copyright: 'Gracias infancia & Irlanda Perez. All rights reserved.',
        location: 'Lincoln Park, Michigan, United States'
      },
      syncModal: {
        title: 'Activate Automatic Facebook Synchronization',
        intro: 'This website is pre-wired to automatically display every new post and video from Gracias infancia once you connect your Elfsight or SociableKIT widget code.',
        step1: 'Visit Elfsight (or SociableKIT), create an account, and select "Facebook Feed".',
        step2: 'Click "Connect to Facebook" with Irlanda\'s account and choose the "Gracias infancia" Page.',
        step3: 'Copy the Widget ID they provide and paste it below for a live preview, or save it in js/facebook-sync.js to make it permanent.',
        providerLabel: 'Connector service',
        providerCurated: 'Current featured preview cards',
        idLabel: 'Widget ID / Embed ID',
        saveBtn: 'Apply live preview',
        resetBtn: 'Restore featured cards',
        savedToast: 'Live connector activated in this preview.',
        resetToast: 'Restored featured preview cards.',
        missingIdToast: 'Please enter a valid Widget ID to activate the live connector.'
      }
    }
  };

  function getNested(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  var currentLang = 'es';
  try {
    var stored = global.localStorage.getItem('gi_lang_v2');
    if (stored === 'en' || stored === 'es') {
      currentLang = stored;
    }
  } catch (err) {
    currentLang = 'es';
  }

  function t(path) {
    var val = getNested(TRANSLATIONS[currentLang], path);
    if (val === null) {
      val = getNested(TRANSLATIONS.es, path);
    }
    return val !== null ? val : path;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t('meta.title');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var translated = t(key);
      if (typeof translated === 'string') {
        el.textContent = translated;
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      var translated = t(key);
      if (typeof translated === 'string') {
        el.innerHTML = translated;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var translated = t(key);
      if (typeof translated === 'string') {
        el.setAttribute('placeholder', translated);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (lang !== 'es' && lang !== 'en') return;
    currentLang = lang;
    try {
      global.localStorage.setItem('gi_lang_v2', lang);
    } catch (err) {
      // Ignore storage error
    }
    applyTranslations();
    global.dispatchEvent(new CustomEvent('gi:langchange', { detail: { lang: currentLang } }));
  }

  function getLang() {
    return currentLang;
  }

  global.GI_I18N = {
    TRANSLATIONS: TRANSLATIONS,
    t: t,
    setLang: setLang,
    getLang: getLang,
    applyTranslations: applyTranslations
  };
})(window);
