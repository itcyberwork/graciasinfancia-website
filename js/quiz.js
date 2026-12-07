/* ==========================================================================
   Gracias infancia (V2) | Interactive Mental Load Assessment Quiz
   7 Empathetic Questions -> Personalized Score, 3 Dimensions, 3 Steps
   ========================================================================== */

(function (global) {
  'use strict';

  var QUESTIONS = [
    {
      dim: 'presence',
      es: {
        pillar: 'Presencia Emocional',
        text: 'Cuando tus hijos te cuentan algo importante, ¿con qué frecuencia tu mente sigue atrapada en pendientes de la casa o el trabajo?',
        options: [
          { label: 'Casi nunca; logro pausar y escucharlos con atención.', score: 0 },
          { label: 'A veces me distraigo, pero logro volver al momento.', score: 1 },
          { label: 'Muy seguido los miro mientras mi cabeza repasa listas.', score: 2 },
          { label: 'Casi siempre siento que estoy dividida en mil partes.', score: 3 }
        ]
      },
      en: {
        pillar: 'Emotional Presence',
        text: 'When your children tell you something important, how often is your mind still stuck on work or household tasks?',
        options: [
          { label: 'Rarely; I can pause and listen attentively.', score: 0 },
          { label: 'Sometimes I get distracted, but I bring myself back.', score: 1 },
          { label: 'Often I am looking at them while mentally running through lists.', score: 2 },
          { label: 'Almost always; I feel split into a thousand pieces.', score: 3 }
        ]
      }
    },
    {
      dim: 'guilt',
      es: {
        pillar: 'Libertad de Culpa',
        text: 'Cuando te tomas 20 minutos solo para descansar o hacer algo que disfrutas, ¿qué sientes por dentro?',
        options: [
          { label: 'Paz total; sé que cuidarme también cuida a mi familia.', score: 0 },
          { label: 'Un poco de inquietud, pero logro disfrutar el descanso.', score: 1 },
          { label: 'Culpa constante por todo lo que dejé sin hacer.', score: 2 },
          { label: 'Casi nunca me doy ese tiempo; siento que sería egoísta.', score: 3 }
        ]
      },
      en: {
        pillar: 'Freedom from Guilt',
        text: 'When you take 20 minutes just to rest or do something you enjoy, what happens inside?',
        options: [
          { label: 'Full peace; I know caring for myself cares for my family too.', score: 0 },
          { label: 'A little restlessness, though I can still enjoy the break.', score: 1 },
          { label: 'Persistent guilt about everything left undone.', score: 2 },
          { label: 'I almost never take that time; it feels selfish.', score: 3 }
        ]
      }
    },
    {
      dim: 'boundaries',
      es: {
        pillar: 'Límites y Descanso',
        text: '¿Cómo te resulta pedir ayuda o delegar tareas diarias a tu pareja o red de apoyo?',
        options: [
          { label: 'Natural; compartimos responsabilidades con acuerdos claros.', score: 0 },
          { label: 'A veces me cuesta, pero lo pido cuando lo necesito.', score: 1 },
          { label: 'Termino haciéndolo yo sola porque "es más rápido".', score: 2 },
          { label: 'Siento que todos descansan en mí y no puedo soltar nada.', score: 3 }
        ]
      },
      en: {
        pillar: 'Boundaries & Rest',
        text: 'How easy is it for you to ask for help or delegate everyday tasks to your partner or support circle?',
        options: [
          { label: 'Natural; we share responsibilities with clear agreements.', score: 0 },
          { label: 'Occasionally hard, yet I ask when I need support.', score: 1 },
          { label: 'I end up doing it myself because "it is faster".', score: 2 },
          { label: 'I feel everyone leans on me and I cannot let go of anything.', score: 3 }
        ]
      }
    },
    {
      dim: 'boundaries',
      es: {
        pillar: 'Sistema Nervioso',
        text: 'Al llegar la tarde o la noche, ¿cómo reaccionas ante un imprevisto pequeño (como un vaso derramado o ruido extra)?',
        options: [
          { label: 'Con calma; lo resuelvo sin que me robe la paz.', score: 0 },
          { label: 'Suspiro hondo y logro mantener la serenidad casi siempre.', score: 1 },
          { label: 'Me siento desbordada y noto que me falta paciencia.', score: 2 },
          { label: 'Siento que hasta lo más pequeño me hace llegar al límite.', score: 3 }
        ]
      },
      en: {
        pillar: 'Nervous System',
        text: 'By late afternoon or evening, how do you react to a small mishap (like a spilled cup or extra noise)?',
        options: [
          { label: 'Calmly; I handle it without losing my peace.', score: 0 },
          { label: 'I take a deep breath and stay grounded most of the time.', score: 1 },
          { label: 'I feel stretched thin and notice my patience slipping.', score: 2 },
          { label: 'Even the smallest thing pushes me to my absolute limit.', score: 3 }
        ]
      }
    },
    {
      dim: 'guilt',
      es: {
        pillar: 'Autoexigencia',
        text: '¿Qué tan seguido sientes que tienes que ser una mamá "10 de 10" en todo (casa, trabajo, paciencia y comida)?',
        options: [
          { label: 'Acepto que soy humana y priorizo lo que de verdad importa.', score: 0 },
          { label: 'A veces me exijo de más, pero me recuerdo mis límites.', score: 1 },
          { label: 'Frecuentemente me juzgo duro si algo no sale perfecto.', score: 2 },
          { label: 'Todos los días siento que no llego a ser suficiente.', score: 3 }
        ]
      },
      en: {
        pillar: 'Self-Expectations',
        text: 'How often do you feel pressured to be a "10 out of 10" mom in every area (home, work, patience, meals)?',
        options: [
          { label: 'I embrace being human and focus on what truly matters.', score: 0 },
          { label: 'Sometimes I push too hard, then remind myself of my limits.', score: 1 },
          { label: 'I frequently judge myself harshly if something is imperfect.', score: 2 },
          { label: 'Every day I feel like I am falling short of enough.', score: 3 }
        ]
      }
    },
    {
      dim: 'presence',
      es: {
        pillar: 'Disfrute Diario',
        text: 'Al terminar la semana, ¿sientes que lograste disfrutar realmente la vida que estás construyendo para tus hijos?',
        options: [
          { label: 'Sí, guardo momentos bonitos de conexión y risa cada semana.', score: 0 },
          { label: 'En varios momentos sí, aunque quisiera un ritmo más suave.', score: 1 },
          { label: 'Pocos; siento que solo tacho pendientes en piloto automático.', score: 2 },
          { label: 'Casi ninguno; siento que la semana me pasó por encima.', score: 3 }
        ]
      },
      en: {
        pillar: 'Daily Joy',
        text: 'At the end of the week, do you feel you genuinely enjoyed the life you are working to build for your children?',
        options: [
          { label: 'Yes, I hold real moments of laughter and connection each week.', score: 0 },
          { label: 'In several moments, though I wish the pace were gentler.', score: 1 },
          { label: 'Rarely; I mostly check off tasks on autopilot.', score: 2 },
          { label: 'Almost never; the week feels like a blur of exhaustion.', score: 3 }
        ]
      }
    },
    {
      dim: 'boundaries',
      es: {
        pillar: 'Claridad Mental',
        text: 'Al despertar por la mañana, ¿cómo se siente tu cabeza en los primeros 10 minutos?',
        options: [
          { label: 'Despejada y con claridad de mis 2 o 3 prioridades del día.', score: 0 },
          { label: 'Con varios pendientes, pero manejable con calma.', score: 1 },
          { label: 'Acelerada; ya me siento retrasada antes de empezar.', score: 2 },
          { label: 'Agotada desde que abro los ojos, como si no hubiera descansado.', score: 3 }
        ]
      },
      en: {
        pillar: 'Mental Clarity',
        text: 'Within the first 10 minutes of waking up, how does your mind feel?',
        options: [
          { label: 'Clear and anchored on my top 2 or 3 priorities.', score: 0 },
          { label: 'Busy with plans, yet calm and manageable.', score: 1 },
          { label: 'Racing; I already feel behind before the day begins.', score: 2 },
          { label: 'Exhausted the moment I open my eyes, as if I never rested.', score: 3 }
        ]
      }
    }
  ];

  var PROFILES = [
    {
      maxPct: 30,
      es: {
        badge: 'Nivel Bajo • Calma Consciente',
        title: 'Tienes una base sólida de presencia',
        summary: 'Has cultivado hábitos valiosos para proteger tu calma y disfrutar tu maternidad. Tu siguiente paso es blindar esas rutinas para que las semanas intensas no te desequilibren.',
        steps: [
          'Protege tus 15 minutos diarios de conexión sin pantallas con tus hijos y contigo misma.',
          'Define una sola intención clara cada mañana antes de abrir mensajes o redes.',
          'Celebra tus logros pequeños en voz alta: tus hijos aprenden amor propio al verte hacerlo.'
        ],
        gift: 'Planner de Aclaración del Día (Palabra clave: PLANNER)'
      },
      en: {
        badge: 'Low Level • Grounded Calm',
        title: 'You have a strong foundation of presence',
        summary: 'You have built meaningful habits that protect your peace and joy in motherhood. Your next step is safeguarding these routines so busier weeks do not knock you off balance.',
        steps: [
          'Protect 15 phone-free minutes daily for connection with your children and yourself.',
          'Set one calm intention each morning before opening messages or social feeds.',
          'Celebrate small wins out loud: your children learn self-compassion by watching you.'
        ],
        gift: 'Daily Clarity Planner (Keyword: PLANNER)'
      }
    },
    {
      maxPct: 58,
      es: {
        badge: 'Nivel Moderado • Tensión Silenciosa',
        title: 'Estás funcionando bien, pero cargando de más',
        summary: 'Desde afuera parece que puedes con todo, pero por dentro empiezas a sentir el peso de recordar mil detalles a la vez. Es el momento ideal para ajustar límites antes de llegar al agotamiento.',
        steps: [
          'Escribe en papel todo lo que ocupa tu cabeza esta noche y elige solo 3 prioridades esenciales para mañana.',
          'Practica decir "ahora no puedo, te ayudo en 10 minutos" sin justificarte con culpa.',
          'Delega una responsabilidad recurrente esta semana y permite que se haga diferente a tu estilo.'
        ],
        gift: 'Mapa de Carga Mental (Palabra clave: MAPA)'
      },
      en: {
        badge: 'Moderate Level • Quiet Tension',
        title: 'You are keeping up, yet carrying too much',
        summary: 'From the outside you handle everything effortlessly, yet inside the silent weight of remembering every detail is growing. Now is the right moment to adjust boundaries before burnout sets in.',
        steps: [
          'Write down every mental task tonight and choose only 3 essential priorities for tomorrow.',
          'Practice saying "I cannot right now, I will help in 10 minutes" without over-explaining.',
          'Delegate one recurring home task this week and allow it to be done differently than your way.'
        ],
        gift: 'Mental Load Map (Keyword: MAPA)'
      }
    },
    {
      maxPct: 80,
      es: {
        badge: 'Nivel Alto • Sobrecarga Invisible',
        title: 'No te falta amor: te falta espacio emocional',
        summary: 'Estás sosteniendo demasiado sola y la culpa te está robando la energía que necesitas para disfrutar a tu familia. No necesitas esforzarte más; necesitas soltar estándares imposibles.',
        steps: [
          'Toma hoy mismo la pausa guiada de respiración de esta página cuando sientas tensión.',
          'Recuerda en voz alta: ser mamá efectiva no significa ser mamá perfecta.',
          'Elige una tarea no urgente que hoy simplemente NO harás para regalarte 20 minutos de descanso real.'
        ],
        gift: 'Guía Mamá sin Culpa (Palabra clave: CULPA)'
      },
      en: {
        badge: 'High Level • Invisible Overload',
        title: 'You do not lack love — you lack emotional space',
        summary: 'You are carrying far too much alone, and guilt is draining the energy you need to enjoy your family. You do not need to try harder; you need permission to release impossible standards.',
        steps: [
          'Use the guided breathing pause on this page today whenever you feel tension rising.',
          'Remind yourself aloud: being an effective mother never meant being a perfect one.',
          'Choose one non-urgent task you will intentionally skip today to reclaim 20 minutes of true rest.'
        ],
        gift: 'Guilt-Free Mom Guide (Keyword: CULPA)'
      }
    },
    {
      maxPct: 100,
      es: {
        badge: 'Nivel Crítico • Alerta de Agotamiento',
        title: 'Tu cuerpo y tu mente piden una pausa urgente',
        summary: 'Has estado en modo supervivencia demasiado tiempo. Cuando llegas al límite, hasta lo más pequeño se siente enorme. Hoy tu prioridad número uno no es la lista de pendientes: eres tú.',
        steps: [
          'Detente hoy 5 minutos a respirar lento antes de responder cualquier exigencia extra.',
          'Ten una conversación honesta esta semana para redistribuir al menos 2 cargas diarias en casa.',
          'Apóyate en comunidad y herramientas guiadas: no fuiste diseñada para maternar en soledad.'
        ],
        gift: 'Guía de Pausa y Descanso (Palabra clave: CALMA)'
      },
      en: {
        badge: 'Critical Level • Burnout Alert',
        title: 'Your mind and body are asking for an urgent pause',
        summary: 'You have been running in survival mode for too long. When you reach your limit, even the smallest task feels huge. Today your number-one priority is not your to-do list — it is you.',
        steps: [
          'Pause for 5 slow minutes today before saying yes to any extra demand.',
          'Have one honest conversation this week to redistribute at least 2 daily loads at home.',
          'Lean into supportive community and practical guidance — you were never meant to mother alone.'
        ],
        gift: 'Pause & Rest Guide (Keyword: CALMA)'
      }
    }
  ];

  var currentIndex = 0;
  var answers = new Array(QUESTIONS.length).fill(null);
  var isCompleted = false;
  var lastSummaryCopy = '';
  var LETTERS = ['A', 'B', 'C', 'D'];

  function renderQuestion() {
    var lang = global.GI_I18N.getLang();
    var q = QUESTIONS[currentIndex];
    var copy = q[lang] || q.es;

    var pct = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);
    document.getElementById('quizStepLabel').textContent = global.GI_I18N.t('quiz.stepTemplate')
      .replace('{current}', String(currentIndex + 1))
      .replace('{total}', String(QUESTIONS.length));
    document.getElementById('quizPctLabel').textContent = pct + '%';
    document.getElementById('quizBarFill').style.width = pct + '%';
    document.getElementById('quizProgressBar').setAttribute('aria-valuenow', String(pct));

    document.getElementById('quizPillarTag').textContent = copy.pillar;
    document.getElementById('quizQuestionText').textContent = copy.text;

    var optionsEl = document.getElementById('quizOptionsContainer');
    optionsEl.innerHTML = '';
    copy.options.forEach(function (opt, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option' + (answers[currentIndex] === idx ? ' is-selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', answers[currentIndex] === idx ? 'true' : 'false');
      btn.innerHTML =
        '<span class="quiz-option__letter">' + LETTERS[idx] + '</span>' +
        '<span class="quiz-option__text">' + opt.label + '</span>';

      btn.addEventListener('click', function () {
        answers[currentIndex] = idx;
        renderQuestion();
      });
      optionsEl.appendChild(btn);
    });

    document.getElementById('quizPrevBtn').disabled = currentIndex === 0;
    var nextBtn = document.getElementById('quizNextBtn');
    nextBtn.disabled = answers[currentIndex] === null;
    nextBtn.textContent = currentIndex === QUESTIONS.length - 1
      ? global.GI_I18N.t('quiz.finish')
      : global.GI_I18N.t('quiz.next');
  }

  function computeScores() {
    var total = 0;
    var maxTotal = QUESTIONS.length * 3;
    var dims = {
      presence: { sum: 0, max: 0 },
      boundaries: { sum: 0, max: 0 },
      guilt: { sum: 0, max: 0 }
    };

    QUESTIONS.forEach(function (q, idx) {
      var ansIdx = answers[idx] !== null ? answers[idx] : 0;
      var score = q.es.options[ansIdx].score;
      total += score;
      dims[q.dim].sum += score;
      dims[q.dim].max += 3;
    });

    return {
      loadPct: Math.round((total / maxTotal) * 100),
      dimensions: [
        { key: 'quiz.dimPresence', value: Math.round(100 - (dims.presence.sum / dims.presence.max) * 100) },
        { key: 'quiz.dimBoundaries', value: Math.round(100 - (dims.boundaries.sum / dims.boundaries.max) * 100) },
        { key: 'quiz.dimGuilt', value: Math.round(100 - (dims.guilt.sum / dims.guilt.max) * 100) }
      ]
    };
  }

  function renderResult() {
    var lang = global.GI_I18N.getLang();
    var scores = computeScores();
    var profile = PROFILES.find(function (p) { return scores.loadPct <= p.maxPct; }) || PROFILES[PROFILES.length - 1];
    var copy = profile[lang] || profile.es;

    document.getElementById('quizQuestionView').style.display = 'none';
    document.getElementById('quizResultView').classList.add('is-visible');

    var ring = document.getElementById('resultRingFill');
    var offset = 440 - (440 * scores.loadPct) / 100;
    document.getElementById('resultScoreNumber').textContent = scores.loadPct + '%';
    requestAnimationFrame(function () {
      ring.style.strokeDashoffset = String(offset);
    });

    document.getElementById('resultLevelBadge').textContent = copy.badge;
    document.getElementById('resultTitle').textContent = copy.title;
    document.getElementById('resultSummary').textContent = copy.summary;

    var dimsContainer = document.getElementById('resultDimensions');
    dimsContainer.innerHTML = '';
    scores.dimensions.forEach(function (d) {
      var card = document.createElement('div');
      card.className = 'dim-card';
      card.innerHTML =
        '<div class="dim-card__head">' +
          '<span class="dim-card__name">' + global.GI_I18N.t(d.key) + '</span>' +
          '<span class="dim-card__val">' + d.value + '%</span>' +
        '</div>' +
        '<div class="dim-bar"><div class="dim-bar__fill" style="width:' + d.value + '%"></div></div>';
      dimsContainer.appendChild(card);
    });

    var stepsList = document.getElementById('resultStepsList');
    stepsList.innerHTML = '';
    copy.steps.forEach(function (stepText) {
      var li = document.createElement('li');
      li.textContent = stepText;
      stepsList.appendChild(li);
    });

    document.getElementById('resultGiftTitle').textContent = copy.gift;
    document.getElementById('resultGiftCta').onclick = function () {
      var topicSelect = document.getElementById('contactTopic');
      var msgField = document.getElementById('contactMessage');
      if (topicSelect) topicSelect.value = 'recurso';
      if (msgField) {
        msgField.value = lang === 'en'
          ? 'Hi Irlanda! I completed the Mental Load Quiz (' + scores.loadPct + '%) and would love to receive: ' + copy.gift
          : 'Hola Irlanda, acabo de hacer el Test de Carga Mental (' + scores.loadPct + '%) y me gustaría recibir: ' + copy.gift;
      }
    };

    lastSummaryCopy = (lang === 'en'
      ? 'Gracias infancia Mental Load Quiz: ' + scores.loadPct + '% (' + copy.badge + ') — ' + copy.title + ' | graciasinfancia.com'
      : 'Test de Carga Mental Gracias infancia: ' + scores.loadPct + '% (' + copy.badge + ') — ' + copy.title + ' | graciasinfancia.com');
  }

  function resetQuiz() {
    currentIndex = 0;
    answers = new Array(QUESTIONS.length).fill(null);
    isCompleted = false;
    document.getElementById('quizResultView').classList.remove('is-visible');
    document.getElementById('quizQuestionView').style.display = 'block';
    document.getElementById('resultRingFill').style.strokeDashoffset = '440';
    renderQuestion();
  }

  function initQuiz() {
    var prevBtn = document.getElementById('quizPrevBtn');
    var nextBtn = document.getElementById('quizNextBtn');
    if (!prevBtn || !nextBtn) return;

    prevBtn.addEventListener('click', function () {
      if (currentIndex > 0) {
        currentIndex -= 1;
        renderQuestion();
      }
    });

    nextBtn.addEventListener('click', function () {
      if (answers[currentIndex] === null) return;
      if (currentIndex < QUESTIONS.length - 1) {
        currentIndex += 1;
        renderQuestion();
      } else {
        isCompleted = true;
        renderResult();
      }
    });

    document.getElementById('quizRetakeBtn').addEventListener('click', resetQuiz);
    document.getElementById('quizCopyBtn').addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastSummaryCopy).then(function () {
          global.GI_APP.showToast(global.GI_I18N.t('quiz.copiedToast'));
        });
      } else {
        global.GI_APP.showToast(global.GI_I18N.t('quiz.copiedToast'));
      }
    });

    renderQuestion();
    global.addEventListener('gi:langchange', function () {
      if (isCompleted) renderResult();
      else renderQuestion();
    });
  }

  global.GI_QUIZ = { init: initQuiz };
})(window);
