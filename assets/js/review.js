/*
 * review.js — runs one review: the overview, the problems, and the results.
 *
 * Nothing is ever sent anywhere. For most reviews nothing is saved either.
 *
 * Reviews marked `learning: true` also get research-based study features:
 *   - "Quiz me": a short mixed quiz with no hints and results at the end
 *   - missed problems come back a few problems later (spaced retrieval)
 *   - "Try one like it": a matching problem with new numbers (from `twins`)
 *   - problems that needed help are remembered on this device only
 *     (localStorage), so the student can review them next time
 */
(function () {
  'use strict';

  var el = UI.el;
  var icon = UI.icon;
  var app = document.getElementById('app');
  var review = null;
  var sectionById = {};
  var sectionNumber = {};
  var problemById = {};
  var mastered = {};   // problems answered correctly at any point this visit
  var run = null;      // the set of problems being worked on right now
  var QUIZ_SIZE = 10;

  var PRAISE = ['Correct!', 'Nice work!', 'You got it!', 'That\'s right!', 'Exactly right!', 'Well done!'];
  var coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* ======================================================================
     Loading
     ====================================================================== */

  function reviewId() {
    var match = /[?&]id=([a-z0-9-]+)/i.exec(location.search);
    return match ? match[1] : null;
  }

  function showNotice(title, text) {
    app.innerHTML = '';
    app.appendChild(el('div', { class: 'notice' },
      el('h1', { text: title }),
      el('p', { text: text }),
      el('a', { class: 'btn btn-primary', href: 'index.html' }, icon('home'), 'Go to all reviews')
    ));
  }

  function load() {
    var id = reviewId();
    var listed = id && WDMS.catalog.some(function (entry) { return entry.id === id; });
    if (!listed) {
      showNotice('We couldn\'t find that review', 'The link may be old or mistyped. Pick a review from the home page.');
      return;
    }
    var script = document.createElement('script');
    script.src = 'reviews/' + id + '.js';
    script.onload = function () {
      review = WDMS.reviews[id];
      if (!review) { showNotice('This review didn\'t load', 'Please refresh the page to try again.'); return; }
      review.sections.forEach(function (section, i) { sectionById[section.id] = section; sectionNumber[section.id] = i + 1; });
      review.problems.forEach(function (problem) {
        problemById[problem.id] = problem;
        var spec = review.twins && review.twins[problem.id];
        if (spec) {
          var twin = Object.assign({}, spec, { id: problem.id + '~t', section: problem.section, isTwin: true });
          problemById[twin.id] = twin;
          problem.twinId = twin.id;
        }
      });
      document.title = review.title + ' · Grade ' + review.grade + ' · WDMS Math Review';
      renderIntro();
    };
    script.onerror = function () { showNotice('This review didn\'t load', 'Check your internet connection and refresh the page.'); };
    document.head.appendChild(script);
  }

  function setView(node) {
    app.innerHTML = '';
    app.appendChild(node);
    window.scrollTo(0, 0);
  }

  // What the review prepares for: 'test' (the default) or 'quiz'.
  function assessment() { return review.assessment || 'test'; }

  function plural(count, word) { return count + ' ' + word + (count === 1 ? '' : 's'); }
  /* 'Lesson 5-4', but 'Lessons 5-8 and 5-9' or 'Lessons 1-1 to 1-3' when a section spans more than one lesson. */
  function lessonLabel(lesson) { return (/ and |,| to /.test(String(lesson)) ? 'Lessons ' : 'Lesson ') + lesson; }

  function learning() { return !!review.learning; }

  /* ----- "review later" list: kept on this device only ----- */

  function laterKey() { return 'wdms-review:' + review.id + ':review-later'; }

  function loadLater() {
    try {
      var list = JSON.parse(localStorage.getItem(laterKey()));
      return Array.isArray(list) ? list.filter(function (id) { return problemById[id] && !problemById[id].isTwin; }) : [];
    } catch (e) { return []; }
  }

  function saveLater(list) {
    try {
      if (list.length) localStorage.setItem(laterKey(), JSON.stringify(list));
      else localStorage.removeItem(laterKey());
    } catch (e) { /* private browsing: the review still works, it just can't remember */ }
  }

  // needsReview = true adds the problem to the list, false takes it off.
  function remember(pid, needsReview) {
    if (!learning() || problemById[pid].isTwin) return;
    var list = loadLater();
    var at = list.indexOf(pid);
    if (needsReview && at < 0) list.push(pid);
    if (!needsReview && at >= 0) list.splice(at, 1);
    saveLater(list);
  }

  // One problem from every skill, then a second one from other skills (never more
  // than two per skill) until the quiz has QUIZ_SIZE problems.
  // At least QUIZ_SIZE problems, and never fewer than one per skill.
  function quizSize() { return Math.max(QUIZ_SIZE, review.sections.length); }

  function buildQuiz() {
    var bySection = review.sections.map(function (section) {
      return UI.shuffle(review.problems.filter(function (p) { return p.section === section.id; }));
    });
    var picks = bySection.map(function (list) { return list[0].id; });
    var order = UI.shuffle(bySection.map(function (_, i) { return i; }));
    for (var i = 0; i < order.length && picks.length < quizSize(); i++) {
      var list = bySection[order[i]];
      if (list.length > 1) picks.push(list[1].id);
    }
    return picks;
  }

  /* ======================================================================
     Overview screen
     ====================================================================== */

  function renderIntro() {
    run = null;
    var total = review.problems.length;

    var skillCards = review.sections.map(function (section) {
      var problems = review.problems.filter(function (p) { return p.section === section.id; });
      var doneCount = problems.filter(function (p) { return mastered[p.id]; }).length;
      var meta = lessonLabel(section.lesson) + ' · ' + plural(problems.length, 'problem');
      if (doneCount) meta += ' · ' + doneCount + ' correct';
      return el('button', {
        type: 'button',
        class: 'skill-card' + (doneCount === problems.length ? ' is-done' : ''),
        onclick: function () { startRun(problems.map(function (p) { return p.id; }), section.title); }
      },
        el('span', { class: 'skill-num' }, doneCount === problems.length ? icon('check') : String(sectionNumber[section.id])),
        el('span', { class: 'skill-body' },
          el('span', { class: 'skill-title', style: 'display:block', text: section.title }),
          el('span', { class: 'skill-meta', style: 'display:block', text: meta })
        ),
        icon('arrowRight')
      );
    });

    setView(el('div', null,
      el('section', { class: 'intro-card' },
        el('span', { class: 'eyebrow' }, 'Grade ' + review.grade + ' · ' + (assessment() === 'quiz' ? 'Quiz review' : 'Test review')),
        el('h1', { text: review.title }),
        el('p', { class: 'intro-sub', text: review.subtitle }),
        el('div', { class: 'stat-row' },
          el('span', { class: 'stat' }, icon('list'), plural(total, 'problem')),
          el('span', { class: 'stat' }, icon('target'), plural(review.sections.length, 'skill') + ' from the ' + assessment()),
          el('span', { class: 'stat' }, icon('shuffle'), 'New order every time')
        ),
        el('div', { class: 'intro-actions' },
          el('button', {
            type: 'button', class: 'btn btn-primary btn-lg', id: 'start-full',
            onclick: function () { startRun(review.problems.map(function (p) { return p.id; }), 'Full review'); }
          }, 'Start the full review', icon('arrowRight')),
          learning() ? el('button', {
            type: 'button', class: 'btn btn-outline btn-lg', id: 'start-quiz',
            onclick: function () { startRun(buildQuiz(), 'Practice quiz', 'quiz'); }
          }, icon('target'), 'Quiz me') : null
        ),
        learning()
          ? el('div', { class: 'mode-guide' },
              el('div', null, el('b', { text: 'Full review' }), el('span', { text: 'Learn it. Check each answer as you go, with hints and steps when you\'re stuck. Problems you miss come back later.' })),
              el('div', null, el('b', { text: 'Quiz me' }), el('span', { text: 'Test yourself. ' + quizSize() + ' mixed problems, no hints, results at the end. Best done a day or two later.' }))
            )
          : el('p', { class: 'intro-note', text: 'Check each answer as you go. Use a hint if you get stuck, or show the steps to see how it\'s solved. Nothing is saved, so you can practice as many times as you like.' })
      ),
      laterBanner(),
      el('div', { class: 'section-heading' },
        el('h2', { text: 'Or practice one skill' }),
        el('span', { text: 'In the same order as the ' + assessment() })
      ),
      el('div', { class: 'skill-grid' }, skillCards)
    ));
  }

  // "Welcome back" card listing problems saved on this device last time.
  function laterBanner() {
    if (!learning()) return null;
    var list = loadLater();
    if (!list.length) return null;
    return el('section', { class: 'welcome-back' },
      el('div', null,
        el('b', { text: 'Welcome back! ' + plural(list.length, 'problem') + ' to review from last time' }),
        el('span', { text: 'These needed help last time. Try them from memory now. (Saved only on this device.)' })
      ),
      el('div', { class: 'welcome-actions' },
        el('button', { type: 'button', class: 'btn btn-primary', id: 'review-later', onclick: function () { startRun(list, 'From last time'); } }, 'Review them', icon('arrowRight')),
        el('button', { type: 'button', class: 'btn btn-ghost', onclick: function () { saveLater([]); renderIntro(); } }, 'Clear list')
      )
    );
  }

  /* ======================================================================
     Running a set of problems
     A run is a list of slots. Each slot shows one problem:
       main      a problem the student chose to practice
       twin      "Try one like it": same skill, new numbers
       comeback  a problem that needed help, coming back for another try
     ====================================================================== */

  function startRun(ids, label, mode) {
    run = {
      label: label,
      mode: mode || 'learn',   // 'learn' or 'quiz'
      order: [],               // slot keys, in the order shown
      items: {},               // key -> { pid, kind }
      index: 0,
      status: {},              // key -> { state: 'new' | 'tried' | 'correct' | 'revealed' | 'wrong', attempts, firstTry }
      views: {},               // key -> built problem view (kept so going back shows your work)
      comebacks: {},           // pid -> how many times it has been brought back
      twinUsed: {},            // key -> true once "Try one like it" was used
      seq: 0
    };
    UI.shuffle(ids).forEach(function (pid) { addSlot(pid, 'main'); });
    renderRunShell();
    showProblem(0);
  }

  function addSlot(pid, kind, at) {
    run.seq += 1;
    var key = pid + '#' + run.seq;
    run.items[key] = { pid: pid, kind: kind };
    run.status[key] = { state: 'new', attempts: 0, firstTry: false };
    if (at == null || at > run.order.length) at = run.order.length;
    run.order.splice(at, 0, key);
    return key;
  }

  function problemAt(key) { return problemById[run.items[key].pid]; }

  // Bring a problem that needed help back later in the run (at most twice).
  function scheduleComeback(key) {
    if (!learning() || run.mode !== 'learn') return false;
    var item = run.items[key];
    if (item.kind === 'twin') return false;
    var count = run.comebacks[item.pid] || 0;
    if (count >= 2 || (item.kind === 'main' && count >= 1)) return false;
    run.comebacks[item.pid] = count + 1;
    var at = item.kind === 'main' ? run.index + 4 : run.order.length;
    addSlot(item.pid, 'comeback', at);
    rebuildDots();
    return true;
  }

  var shell = null;

  function renderRunShell() {
    shell = {
      count: el('div', { class: 'run-count' }),
      fill: el('div', { class: 'progress-fill' }),
      dots: el('ol', { class: 'dots', 'aria-label': 'Jump to a problem' }),
      slot: el('div'),
      back: el('button', { type: 'button', class: 'btn btn-ghost', onclick: function () { showProblem(run.index - 1); } }, icon('arrowLeft'), 'Back'),
      skip: el('button', { type: 'button', class: 'btn btn-ghost', onclick: function () { advance(); } })
    };
    rebuildDots();

    setView(el('div', null,
      el('div', { class: 'run-top' },
        el('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: renderIntro, style: 'margin-left:-10px' }, icon('arrowLeft'), 'Overview'),
        el('div', { class: 'run-title', text: run.label }),
        shell.count
      ),
      el('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Problems finished', 'aria-valuemin': '0', 'aria-valuemax': String(run.order.length) }, shell.fill),
      shell.dots,
      shell.slot,
      el('div', { class: 'run-nav' }, shell.back, shell.skip)
    ));
  }

  function rebuildDots() {
    shell.dots.innerHTML = '';
    shell.dotButtons = run.order.map(function (key, i) {
      var button = el('button', { type: 'button', class: 'dot-btn', onclick: function () { showProblem(i); } }, String(i + 1));
      shell.dots.appendChild(el('li', null, button));
      return button;
    });
    if (shell.fill && shell.fill.parentNode) shell.fill.parentNode.setAttribute('aria-valuemax', String(run.order.length));
  }

  function isSettled(state) { return state === 'correct' || state === 'revealed' || state === 'wrong'; }

  function finishedCount() {
    return run.order.filter(function (key) { return isSettled(run.status[key].state); }).length;
  }

  function updateShell() {
    var total = run.order.length;
    var done = finishedCount();
    shell.count.innerHTML = (run.mode === 'quiz' ? 'Question' : 'Problem') + ' <b>' + (run.index + 1) + '</b> of ' + total;
    shell.fill.style.width = (done / total * 100) + '%';
    shell.fill.parentNode.setAttribute('aria-valuenow', String(done));
    shell.dotButtons.forEach(function (button, i) {
      var state = run.status[run.order[i]].state;
      var shown = run.mode === 'quiz' && state !== 'new' ? 'answered' : state;
      button.className = 'dot-btn' + (shown !== 'new' ? ' is-' + shown : '') + (i === run.index ? ' is-current' : '');
      var words = { new: 'not started', tried: 'tried', correct: 'correct', revealed: 'steps shown', answered: 'answered' }[shown];
      button.setAttribute('aria-label', 'Problem ' + (i + 1) + ', ' + words);
      if (i === run.index) button.setAttribute('aria-current', 'true'); else button.removeAttribute('aria-current');
    });
    // on phones the row of numbers scrolls sideways: keep the current one in view
    var current = shell.dotButtons[run.index].parentNode;
    shell.dots.scrollLeft = current.offsetLeft - shell.dots.offsetLeft - shell.dots.clientWidth / 2 + current.offsetWidth / 2;
    shell.back.disabled = run.index === 0;
    var isLast = run.index === total - 1;
    var state = run.status[run.order[run.index]].state;
    var settled = isSettled(state);
    shell.skip.innerHTML = '';
    shell.skip.appendChild(document.createTextNode(isLast ? 'Finish' : (settled ? 'Next' : 'Skip for now')));
    shell.skip.appendChild(icon('arrowRight'));
  }

  function showProblem(index) {
    if (index < 0 || index >= run.order.length) return;
    run.index = index;
    var key = run.order[index];
    if (!run.views[key]) run.views[key] = buildProblemView(problemAt(key), key);
    shell.slot.innerHTML = '';
    shell.slot.appendChild(run.views[key].node);
    run.views[key].refresh();
    updateShell();
    window.scrollTo(0, 0);
    if (!coarsePointer) run.views[key].focus();
  }

  function advance() {
    if (run.index < run.order.length - 1) showProblem(run.index + 1);
    else renderDone();
  }

  /* ======================================================================
     One problem
     ====================================================================== */

  function buildProblemView(problem, key) {
    var status = run.status[key];
    var item = run.items[key];
    var quiz = run.mode === 'quiz';
    var section = sectionById[problem.section];
    var widget = buildWidget(problem);
    var hintsShown = 0;

    var feedback = el('div', { 'aria-live': 'polite' });
    var hintBox = el('div');
    var stepsBox = el('div');

    var checkButton = el('button', { type: 'button', class: 'btn btn-primary', onclick: check }, quiz ? 'Submit answer' : 'Check answer');
    var nextButton = el('button', { type: 'button', class: 'btn btn-dark', hidden: true, onclick: advance });
    var twinButton = el('button', { type: 'button', class: 'btn btn-primary', hidden: true, onclick: tryTwin }, icon('refresh'), 'Try one like it');
    var hintButton = el('button', { type: 'button', class: 'btn btn-outline', hidden: quiz, onclick: showHint }, icon('bulb'), 'Hint');
    var stepsButton = el('button', { type: 'button', class: 'btn btn-ghost', hidden: quiz, onclick: showSteps }, icon('eye'), 'Show steps');

    var body = el('div', { class: 'problem-body' }, el('div', { class: 'prompt', html: UI.rich(problem.prompt) }));
    if (problem.table) body.appendChild(buildTable(problem.table));
    if (problem.image) {
      body.appendChild(el('figure', { class: 'figure' }, el('img', { src: problem.image.src, alt: problem.image.alt || '', loading: 'lazy' })));
    }

    var slotNote = null;
    if (item.kind === 'twin') slotNote = el('div', { class: 'slot-note' }, icon('refresh'), 'One like it: same skill, new numbers. Try it without the steps.');
    if (item.kind === 'comeback') slotNote = el('div', { class: 'slot-note' }, icon('target'), 'Back again! Try this one from memory, without hints.');

    var node = el('article', { class: 'problem-card' + (quiz ? ' is-quiz' : ''), 'data-problem': problem.id },
      el('header', { class: 'problem-head' },
        el('span', { class: 'pill' }, 'Skill ' + sectionNumber[section.id]),
        el('span', { class: 'problem-skill', text: section.title }),
        el('span', { class: 'problem-lesson', text: lessonLabel(section.lesson) })
      ),
      slotNote,
      body,
      el('div', { class: 'answer' }, widget.node),
      feedback, hintBox, stepsBox,
      el('div', { class: 'actions' }, checkButton, twinButton, nextButton, hintButton, el('span', { class: 'spacer' }), stepsButton)
    );

    node.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' || event.target.tagName !== 'INPUT') return;
      event.preventDefault();
      if (!checkButton.hidden) check(); else advance();
    });

    function setFeedback(kind, title, text) {
      feedback.innerHTML = '';
      if (!kind) return;
      var glyph = { right: 'check', wrong: 'x', almost: 'star', info: 'bulb' }[kind];
      feedback.appendChild(el('div', { class: 'feedback is-' + kind },
        el('span', { class: 'feedback-icon' }, icon(glyph)),
        el('div', null,
          el('div', { class: 'feedback-title', text: title }),
          text ? el('div', { class: 'feedback-text', html: UI.inline(text) }) : null
        )
      ));
    }

    // Labels depend on where this slot sits, which can change when slots are added.
    function refresh() {
      if (checkButton.hidden) {
        nextButton.innerHTML = '';
        var isLast = run.order.indexOf(key) === run.order.length - 1;
        nextButton.appendChild(document.createTextNode(isLast ? 'See my results' : (quiz ? 'Next question' : 'Next problem')));
        nextButton.appendChild(icon('arrowRight'));
      }
      twinButton.hidden = !offerTwin();
      nextButton.className = 'btn ' + (twinButton.hidden ? 'btn-dark' : 'btn-outline');
    }

    function offerTwin() {
      return learning() && !quiz && !!problem.twinId && item.kind !== 'twin' && !run.twinUsed[key] &&
        (status.state === 'revealed' || (status.state === 'correct' && !status.firstTry && status.attempts >= 2));
    }

    function tryTwin() {
      run.twinUsed[key] = true;
      addSlot(problem.twinId, 'twin', run.order.indexOf(key) + 1);
      rebuildDots();
      showProblem(run.order.indexOf(key) + 1);
    }

    function settle() {
      widget.lock();
      checkButton.hidden = true;
      nextButton.hidden = false;
      hintButton.hidden = true;
      refresh();
      updateShell();
    }

    function check() {
      if (status.state === 'correct' || status.state === 'revealed') return;
      var outcome = widget.check();
      if (outcome.empty) { setFeedback('info', outcome.message || 'Choose or type an answer first.'); return; }
      if (outcome.unreadable) { setFeedback('info', 'I couldn\'t read that answer', outcome.message); return; }

      if (quiz) {
        status.state = outcome.correct ? 'correct' : 'wrong';
        status.firstTry = !!outcome.correct;
        if (outcome.correct) mastered[problem.id] = true;
        remember(problem.id, !outcome.correct);
        setFeedback('info', 'Answer saved', 'You\'ll see how you did at the end of the quiz.');
        settle();
        if (!coarsePointer) nextButton.focus();
        return;
      }

      if (outcome.correct) {
        status.firstTry = status.attempts === 0 && hintsShown === 0;
        status.state = 'correct';
        mastered[problem.id] = true;
        var praise = PRAISE[Math.floor(Math.random() * PRAISE.length)];
        var note = status.firstTry ? 'First try, no hints.' : (status.attempts > 0 ? 'You stuck with it and figured it out.' : '');
        if (item.kind === 'comeback' && status.firstTry) note = 'You remembered how to do it. That\'s how it sticks!';
        remember(problem.id, !status.firstTry);
        if (!status.firstTry && scheduleComeback(key)) note += (note ? ' ' : '') + 'This one will come back in a few problems for another try.';
        setFeedback('right', praise, note);
        settle();
        if (!coarsePointer) (twinButton.hidden ? nextButton : twinButton).focus();
        celebrate(status.firstTry ? 22 : 12);
        return;
      }

      status.attempts += 1;
      status.state = 'tried';
      if (outcome.almost) {
        setFeedback('almost', 'So close!', outcome.message);
      } else {
        var nudge = outcome.message || 'Look over your work and try again.';
        if (status.attempts >= 2 && hintsShown < problem.hints.length) nudge += ' A hint might help.';
        else if (status.attempts >= 3) nudge += ' You can also show the steps to see how it\'s solved.';
        setFeedback('wrong', 'Not quite yet', nudge);
      }
      updateShell();
    }

    function showHint() {
      if (hintsShown >= problem.hints.length) return;
      hintsShown += 1;
      hintBox.innerHTML = '';
      var list = el('ol', { class: 'help-list' });
      for (var i = 0; i < hintsShown; i++) list.appendChild(el('li', { html: UI.inline(problem.hints[i]) }));
      hintBox.appendChild(el('div', { class: 'help' },
        el('div', { class: 'help-head' }, icon('bulb'), 'Hint ' + hintsShown + ' of ' + problem.hints.length),
        list
      ));
      if (hintsShown >= problem.hints.length) {
        hintButton.disabled = true;
        hintButton.lastChild.textContent = 'No more hints';
      } else {
        hintButton.lastChild.textContent = 'Another hint';
      }
    }

    function showSteps() {
      var list = el('ol', { class: 'steps' });
      problem.steps.forEach(function (step) {
        list.appendChild(el('li', { class: /^\*\*Answer/.test(step) ? 'is-answer' : null, html: UI.inline(step) }));
      });
      stepsBox.innerHTML = '';
      stepsBox.appendChild(el('div', { class: 'help is-steps' },
        el('div', { class: 'help-head' }, icon('eye'), 'How to solve it'),
        list
      ));
      stepsButton.hidden = true;
      if (status.state !== 'correct') {
        status.state = 'revealed';
        widget.reveal();
        remember(problem.id, true);
        var later = scheduleComeback(key);
        var tip = learning()
          ? (problem.twinId && item.kind !== 'twin' ? 'Read through them, then tap Try one like it to practice the same skill with new numbers.' : 'Read through them carefully.') +
            (later ? ' This problem will also come back later so you can try it from memory.' : '')
          : 'Read through them, then try this one again later from the results page.';
        setFeedback('info', 'Here are the steps', tip);
        settle();
      }
    }

    return { node: node, focus: function () { widget.focus(); }, refresh: refresh };
  }

  function buildTable(table) {
    var head = el('tr', null, table.headers.map(function (h) { return el('th', { scope: 'col', html: UI.inline(h) }); }));
    var rows = table.rows.map(function (row) {
      return el('tr', null, row.map(function (cell) { return el('td', { html: UI.inline(cell) }); }));
    });
    return el('div', { class: 'data-table-wrap' },
      el('table', { class: 'data-table' },
        table.caption ? el('caption', { text: table.caption }) : null,
        el('thead', null, head),
        el('tbody', null, rows)
      )
    );
  }

  /* ======================================================================
     Answer widgets
     Each one returns { node, check(), reveal(), lock(), focus() }.
     check() returns { correct, message, empty?, unreadable?, almost? }.
     ====================================================================== */

  function buildWidget(spec, compact) {
    switch (spec.type) {
      case 'number':
      case 'expr':
      case 'factor':
      case 'word':
      case 'ineq':
      case 'ratio': return textWidget(spec, compact);
      case 'mc': return choiceWidget(spec, false);
      case 'multi': return choiceWidget(spec, true);
      case 'matrix': return matrixWidget(spec);
      case 'parts': return partsWidget(spec);
    }
    throw new Error('Unknown problem type: ' + spec.type);
  }

  /* ----- typed answers: number, expression, prime factorization ----- */

  // "x >= 1/2" -> x \geq \frac{1}{2}, for the "Reads as" line ('' when it can't be read yet).
  function inequalityPreview(raw) {
    var s = String(raw).replace(/≥|=>/g, '>=').replace(/≤|=</g, '<=');
    var m = s.match(/^(.*?)(<=|>=|<|>)(.*)$/);
    if (!m || /<|>/.test(m[3])) return '';
    var side = function (t) { t = t.trim(); return /^[A-Za-z]$/.test(t) ? t : MathCheck.preview(t, { numeric: true }); };
    var a = side(m[1]), b = side(m[3]);
    if (!a || !b) return '';
    return a + ' ' + { '<': '<', '>': '>', '<=': '\\leq', '>=': '\\geq' }[m[2]] + ' ' + b;
  }

  function textWidget(spec, compact) {
    var numeric = spec.type !== 'expr';
    var input = el('input', {
      type: 'text', inputmode: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
      placeholder: spec.type === 'expr' ? 'Type an expression' : spec.type === 'ineq' ? 'Example: x > 4' : spec.type === 'ratio' ? 'Example: 3:4' : (spec.type === 'factor' ? 'Example: 2 x 3 x 5' : (spec.type === 'word' ? 'Type a word or phrase' : 'Type your answer')),
      'aria-label': 'Your answer'
    });
    var field = el('div', { class: 'field' },
      spec.prefix ? el('span', { class: 'affix affix-pre', text: spec.prefix }) : null,
      input,
      spec.unit ? el('span', { class: 'affix affix-post', text: spec.unit }) : null
    );
    var previewNode = el('div', { class: 'preview', 'aria-hidden': 'true' });

    function insert(text) {
      if (input.disabled) return;
      var start = input.selectionStart == null ? input.value.length : input.selectionStart;
      var end = input.selectionEnd == null ? input.value.length : input.selectionEnd;
      input.value = input.value.slice(0, start) + text + input.value.slice(end);
      input.focus();
      var caret = start + text.length;
      try { input.setSelectionRange(caret, caret); } catch (e) { /* older browsers */ }
      refresh();
    }

    var keyDefs = spec.type === 'expr'
      ? [['^', 'exponent'], ['(', ''], [')', ''], ['×', ''], ['÷', ''], ['/', 'fraction']]
      : spec.type === 'factor' ? [['×', ''], ['^', 'exponent']]
      : spec.type === 'ineq' ? [['<', ''], ['>', ''], ['≤', ''], ['≥', ''], ['/', 'fraction']]
      : spec.type === 'ratio' ? [[':', 'colon']] : [];
    var keyButtons = keyDefs.map(function (def) {
      return el('button', { type: 'button', class: 'key', 'aria-label': 'Insert ' + (def[1] || def[0]), onclick: function () { insert(def[0]); } },
        def[0], def[1] ? el('small', { text: def[1] }) : null);
    });
    var keys = keyButtons.length ? el('div', { class: 'keys' }, keyButtons) : null;

    function refresh() {
      field.classList.remove('is-right', 'is-wrong', 'is-almost');
      var raw = input.value;
      previewNode.innerHTML = '';
      // Only show the preview when it adds something (exponents, fractions, variables...).
      if (spec.type === 'word' || spec.type === 'ratio' || !raw.trim() || /^[\s$]*[\d.,]+[\s]*$/.test(raw)) return;
      var tex = spec.type === 'ineq' ? inequalityPreview(raw) : MathCheck.preview(raw, { numeric: numeric });
      if (!tex) return;
      previewNode.appendChild(el('span', { text: 'Reads as' }));
      previewNode.appendChild(el('span', { html: UI.math(tex, false) }));
    }
    input.addEventListener('input', refresh);

    function check() {
      var outcome;
      if (spec.type === 'expr') outcome = MathCheck.checkExpression(input.value, spec.answer, spec.rules);
      else if (spec.type === 'factor') outcome = MathCheck.checkFactorization(input.value, spec.target);
      else if (spec.type === 'word') outcome = MathCheck.checkWords(input.value, spec.accept);
      else if (spec.type === 'ineq') outcome = MathCheck.checkInequality(input.value, spec.answer);
      else if (spec.type === 'ratio') outcome = MathCheck.checkRatio(input.value, spec.answer);
      else outcome = MathCheck.checkNumber(input.value, spec.answer);
      field.classList.remove('is-right', 'is-wrong', 'is-almost');
      if (outcome.correct) field.classList.add('is-right');
      else if (outcome.almost) field.classList.add('is-almost');
      else if (!outcome.empty && !outcome.unreadable) field.classList.add('is-wrong');
      return outcome;
    }

    function lock() {
      input.disabled = true;
      keyButtons.forEach(function (key) { key.disabled = true; });
      if (keys) keys.hidden = true;
    }

    return {
      node: el('div', null, compact ? null : el('span', { class: 'answer-label', text: 'Your answer' }), field, keys, previewNode),
      check: check,
      reveal: function () { /* the steps show the answer; leave what was typed */ },
      lock: lock,
      focus: function () { input.focus(); },
      isLocked: function () { return input.disabled; }
    };
  }

  /* ----- pick one (mc) or pick all that apply (multi) ----- */

  function choiceWidget(spec, many) {
    var selected = {};
    var locked = false;
    var buttons = spec.options.map(function (option, i) {
      var tag = el('span', { class: 'choice-tag' });
      var button = el('button', {
        type: 'button', class: 'choice ' + (many ? 'is-check' : 'is-radio'),
        role: many ? 'checkbox' : 'radio', 'aria-checked': 'false',
        onclick: function () { toggle(i); }
      },
        el('span', { class: 'mark' }, icon('check')),
        el('span', { class: 'choice-text', html: UI.inline(option) }),
        tag
      );
      button._tag = tag;
      return button;
    });

    function clearMarks() {
      buttons.forEach(function (button) { button.classList.remove('is-right', 'is-wrong', 'is-missed'); button._tag.textContent = ''; });
    }

    function toggle(i) {
      if (locked) return;
      clearMarks();
      if (many) selected[i] = !selected[i];
      else { selected = {}; selected[i] = true; }
      buttons.forEach(function (button, index) { button.setAttribute('aria-checked', selected[index] ? 'true' : 'false'); });
    }

    function picked() { return Object.keys(selected).filter(function (k) { return selected[k]; }).map(Number); }
    function correctList() { return many ? spec.correct : [spec.correct]; }

    function check() {
      var mine = picked();
      if (!mine.length) return { correct: false, empty: true, message: many ? 'Select every choice that fits.' : 'Choose an answer first.' };
      var want = correctList();
      var hits = mine.filter(function (i) { return want.indexOf(i) >= 0; }).length;
      var extras = mine.length - hits;
      if (hits === want.length && extras === 0) {
        mine.forEach(function (i) { buttons[i].classList.add('is-right'); });
        return { correct: true, message: '' };
      }
      if (!many) {
        buttons[mine[0]].classList.add('is-wrong');
        return { correct: false, message: 'That choice isn\'t it. Try another one.' };
      }
      var message;
      if (extras === 0) message = 'Everything you picked is right, but there ' + (want.length - hits === 1 ? 'is 1 more' : 'are ' + (want.length - hits) + ' more') + ' to find.';
      else if (hits === 0) message = 'None of those match yet. Test each choice one at a time.';
      else message = 'You have ' + hits + ' right, and ' + extras + ' that ' + (extras === 1 ? 'doesn\'t' : 'don\'t') + ' belong.';
      return { correct: false, message: message };
    }

    function reveal() {
      var want = correctList();
      clearMarks();
      buttons.forEach(function (button, i) {
        var isAnswer = want.indexOf(i) >= 0;
        if (isAnswer && selected[i]) { button.classList.add('is-right'); }
        else if (isAnswer) { button.classList.add('is-missed'); button._tag.textContent = 'Answer'; }
        else if (selected[i]) { button.classList.add('is-wrong'); }
      });
    }

    function lock() {
      locked = true;
      buttons.forEach(function (button) { button.disabled = true; });
    }

    return {
      node: el('div', null,
        el('span', { class: 'answer-label', text: many ? 'Select all that apply' : 'Choose one' }),
        el('div', { class: 'choices', role: many ? 'group' : 'radiogroup' }, buttons)
      ),
      check: check, reveal: reveal, lock: lock,
      focus: function () { /* no text box to focus */ },
      isLocked: function () { return locked; }
    };
  }

  /* ----- one choice in every row ----- */

  function matrixWidget(spec) {
    var chosen = spec.rows.map(function () { return null; });
    var locked = false;
    var rowNodes = [];
    var cells = spec.rows.map(function (row, r) {
      return spec.columns.map(function (column, c) {
        return el('button', {
          type: 'button', class: 'cell', role: 'radio', 'aria-checked': 'false',
          'aria-label': column,
          onclick: function () { choose(r, c); }
        });
      });
    });

    function choose(r, c) {
      if (locked) return;
      chosen[r] = c;
      rowNodes[r].classList.remove('is-right', 'is-wrong');
      cells[r].forEach(function (cell, index) { cell.setAttribute('aria-checked', index === c ? 'true' : 'false'); });
    }

    var table = el('table', { class: 'matrix' },
      el('thead', null, el('tr', null,
        el('th', { scope: 'col' }, el('span', { class: 'sr-only', text: 'Item' })),
        spec.columns.map(function (column) { return el('th', { scope: 'col', html: UI.inline(column) }); })
      )),
      el('tbody', null, spec.rows.map(function (row, r) {
        var tr = el('tr', { role: 'radiogroup' },
          el('td', { class: 'row-label', html: UI.inline(row.label) }),
          cells[r].map(function (cell) { return el('td', null, cell); })
        );
        rowNodes.push(tr);
        return tr;
      }))
    );

    function check() {
      if (chosen.some(function (c) { return c === null; })) return { correct: false, empty: true, message: 'Choose an answer in every row.' };
      var right = 0;
      spec.rows.forEach(function (row, r) {
        var ok = chosen[r] === row.correct;
        if (ok) right += 1;
        rowNodes[r].classList.toggle('is-right', ok);
        rowNodes[r].classList.toggle('is-wrong', !ok);
      });
      if (right === spec.rows.length) return { correct: true, message: '' };
      return { correct: false, message: right + ' of ' + spec.rows.length + ' rows are right. Fix the rows marked in red.' };
    }

    function reveal() {
      spec.rows.forEach(function (row, r) {
        var ok = chosen[r] === row.correct;
        rowNodes[r].classList.toggle('is-right', ok);
        rowNodes[r].classList.toggle('is-wrong', !ok && chosen[r] !== null);
        cells[r][row.correct].classList.add('is-answer');
      });
    }

    function lock() {
      locked = true;
      cells.forEach(function (row) { row.forEach(function (cell) { cell.disabled = true; }); });
    }

    return {
      node: el('div', null,
        el('span', { class: 'answer-label', text: 'Choose one in each row' }),
        el('div', { class: 'matrix-wrap' }, table)
      ),
      check: check, reveal: reveal, lock: lock,
      focus: function () {},
      isLocked: function () { return locked; }
    };
  }

  /* ----- Part A / Part B / ... ----- */

  function partsWidget(spec) {
    var parts = spec.parts.map(function (part) {
      var widget = buildWidget(part, true);
      // inside a part, the sub-widget's own label is not needed
      var label = widget.node.querySelector('.answer-label');
      if (label) label.parentNode.removeChild(label);
      var node = el('div', { class: 'part' },
        el('div', { class: 'part-head' },
          el('span', { class: 'part-badge', text: 'Part ' + part.label }),
          el('div', { class: 'part-prompt', html: UI.inline(part.prompt) }),
          el('span', { class: 'part-status' }, icon('check'))
        ),
        widget.node
      );
      return { spec: part, widget: widget, node: node, done: false };
    });

    function mark(part, ok) {
      part.node.classList.toggle('is-right', ok);
      part.node.classList.toggle('is-wrong', !ok);
      var status = part.node.querySelector('.part-status');
      status.innerHTML = '';
      status.appendChild(icon(ok ? 'check' : 'x'));
    }

    function check() {
      var outcomes = parts.map(function (part) { return part.done ? { correct: true } : part.widget.check(); });
      var blank = [];
      var unreadable = null;
      outcomes.forEach(function (outcome, i) {
        if (outcome.empty) blank.push(parts[i].spec.label);
        else if (outcome.unreadable && !unreadable) unreadable = { label: parts[i].spec.label, message: outcome.message };
      });
      if (blank.length) return { correct: false, empty: true, message: 'Answer Part ' + blank.join(' and Part ') + ' too, then check.' };
      if (unreadable) return { correct: false, unreadable: true, message: 'Part ' + unreadable.label + ': ' + unreadable.message };

      var wrong = [];
      var almost = null;
      outcomes.forEach(function (outcome, i) {
        mark(parts[i], outcome.correct);
        if (outcome.correct) {
          if (!parts[i].done) { parts[i].done = true; parts[i].widget.lock(); }
        } else {
          wrong.push(parts[i].spec.label);
          if (outcome.almost && !almost) almost = 'Part ' + parts[i].spec.label + ': ' + outcome.message;
        }
      });
      if (!wrong.length) return { correct: true, message: '' };
      if (almost && wrong.length === 1) return { correct: false, almost: true, message: almost };
      var keep = parts.length - wrong.length;
      var message = 'Part ' + wrong.join(' and Part ') + (wrong.length === 1 ? ' needs' : ' need') + ' another look.';
      if (keep > 0) message = (keep === 1 ? 'One part is right. ' : keep + ' parts are right. ') + message;
      return { correct: false, message: message };
    }

    return {
      node: el('div', { class: 'parts' }, parts.map(function (part) { return part.node; })),
      check: check,
      reveal: function () { parts.forEach(function (part) { part.widget.reveal(); }); },
      lock: function () { parts.forEach(function (part) { part.widget.lock(); }); },
      focus: function () { parts[0].widget.focus(); },
      isLocked: function () { return parts.every(function (part) { return part.widget.isLocked(); }); }
    };
  }

  /* ======================================================================
     Results screen
     ====================================================================== */

  function renderDone() {
    if (run.mode === 'quiz') return renderQuizDone();
    if (learning()) return renderLearnDone();
    var total = run.order.length;
    var correctIds = run.order.filter(function (id) { return run.status[id].state === 'correct'; });
    var missedIds = run.order.filter(function (id) { return run.status[id].state !== 'correct'; });
    var untouched = run.order.filter(function (id) { return run.status[id].state === 'new'; });
    var firstTry = run.order.filter(function (id) { return run.status[id].firstTry; }).length;
    var score = correctIds.length;
    var percent = total ? score / total : 0;

    var heading, lead;
    if (untouched.length === total) {
      heading = 'Ready when you are';
      lead = 'You haven\'t answered any problems yet. Jump back in whenever you like.';
    } else if (percent === 1) {
      heading = 'A perfect review!';
      lead = 'You answered every problem correctly' + (firstTry === total ? ', all on the first try' : '') + '. You\'re ready for the test.';
    } else if (percent >= 0.8) {
      heading = 'Great work!';
      lead = 'You\'re in good shape. Practice the few you missed and you\'ll be ready.';
    } else if (percent >= 0.5) {
      heading = 'Good progress';
      lead = 'You\'ve got a solid start. Go back through the ones you missed to lock them in.';
    } else {
      heading = 'Keep practicing';
      lead = 'Every problem you work through makes the next one easier. Try the missed ones again and use the hints.';
    }

    var radius = 52;
    var circumference = 2 * Math.PI * radius;
    var ring = el('div', { class: 'ring', role: 'img', 'aria-label': score + ' of ' + total + ' correct' });
    ring.innerHTML =
      '<svg viewBox="0 0 120 120"><circle class="ring-track" cx="60" cy="60" r="' + radius + '"/>' +
      '<circle class="ring-fill" cx="60" cy="60" r="' + radius + '" stroke-dasharray="' + circumference + '" stroke-dashoffset="' + circumference + '"/></svg>' +
      '<div class="ring-label"><b>' + score + '</b><span>of ' + total + ' correct</span></div>';

    var actions = el('div', { class: 'done-actions' });
    if (untouched.length && untouched.length < total) {
      actions.appendChild(el('button', {
        type: 'button', class: 'btn btn-primary btn-lg',
        onclick: function () { renderRunShell(); showProblem(run.order.indexOf(untouched[0])); }
      }, 'Finish the ' + plural(untouched.length, 'problem') + ' I skipped', icon('arrowRight')));
    }
    if (missedIds.length && untouched.length < total) {
      actions.appendChild(el('button', {
        type: 'button', class: 'btn ' + (actions.children.length ? 'btn-outline' : 'btn-primary') + ' btn-lg',
        onclick: function () { startRun(missedIds.map(function (key) { return run.items[key].pid; }), 'Missed problems'); }
      }, icon('target'), 'Practice the ' + (missedIds.length === 1 ? 'one' : missedIds.length) + ' I missed'));
    }
    actions.appendChild(el('button', {
      type: 'button', class: 'btn ' + (actions.children.length ? 'btn-outline' : 'btn-primary') + ' btn-lg',
      onclick: function () { startRun(review.problems.map(function (p) { return p.id; }), 'Full review'); }
    }, icon('refresh'), 'Start the full review again'));
    actions.appendChild(el('button', { type: 'button', class: 'btn btn-ghost btn-lg', onclick: renderIntro }, 'Back to overview'));

    var rows = review.sections.map(function (section) {
      var ids = run.order.filter(function (id) { return problemAt(id).section === section.id; });
      if (!ids.length) return null;
      var right = ids.filter(function (id) { return run.status[id].state === 'correct'; }).length;
      var bar = el('i', { class: right / ids.length < 0.6 ? 'is-low' : null });
      bar.style.width = (right / ids.length * 100) + '%';
      return el('div', { class: 'break-row' },
        el('div', { class: 'break-name', text: section.title }),
        el('div', { class: 'break-bar' }, bar),
        el('div', { class: 'break-score', text: right + ' / ' + ids.length })
      );
    });

    setView(el('div', null,
      el('section', { class: 'done-card' },
        ring,
        el('h1', { text: heading }),
        el('p', { class: 'lead', text: lead }),
        actions
      ),
      el('div', { class: 'section-heading' },
        el('h2', { text: 'How you did by skill' }),
        firstTry ? el('span', { text: firstTry + ' on the first try' }) : null
      ),
      el('div', { class: 'breakdown' }, rows)
    ));

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        ring.querySelector('.ring-fill').style.strokeDashoffset = String(circumference * (1 - percent));
      });
    });
    if (percent >= 0.8 && untouched.length < total) celebrate(60);
  }

  function scoreRing(score, total, label) {
    var radius = 52;
    var circumference = 2 * Math.PI * radius;
    var ring = el('div', { class: 'ring', role: 'img', 'aria-label': score + ' of ' + total + ' ' + label });
    ring.innerHTML =
      '<svg viewBox="0 0 120 120"><circle class="ring-track" cx="60" cy="60" r="' + radius + '"/>' +
      '<circle class="ring-fill" cx="60" cy="60" r="' + radius + '" stroke-dasharray="' + circumference + '" stroke-dashoffset="' + circumference + '"/></svg>' +
      '<div class="ring-label"><b>' + score + '</b><span>of ' + total + ' ' + label + '</span></div>';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        ring.querySelector('.ring-fill').style.strokeDashoffset = String(circumference * (1 - (total ? score / total : 0)));
      });
    });
    return ring;
  }

  function btn(cls, label, onclick, glyph) {
    return el('button', { type: 'button', class: 'btn ' + cls + ' btn-lg', onclick: onclick }, glyph ? icon(glyph) : null, label);
  }

  /* ----- results after the full review or a skill (learning reviews) ----- */

  function renderLearnDone() {
    var mains = run.order.filter(function (key) { return run.items[key].kind === 'main'; });
    var st = function (key) { return run.status[key]; };
    var first = mains.filter(function (key) { return st(key).firstTry; });
    var helped = mains.filter(function (key) { return st(key).state === 'correct' && !st(key).firstTry; });
    var shown = mains.filter(function (key) { return st(key).state === 'revealed'; });
    var untouched = mains.filter(function (key) { return st(key).state === 'new' || st(key).state === 'tried'; });
    var comebacks = run.order.filter(function (key) { return run.items[key].kind === 'comeback' && st(key).state !== 'new'; });
    var recalled = comebacks.filter(function (key) { return st(key).firstTry; });
    var total = mains.length;
    var answered = total - untouched.length;

    var heading, lead;
    if (!answered) { heading = 'Ready when you are'; lead = 'You haven\'t answered any problems yet. Jump back in whenever you like.'; }
    else if (first.length === total) { heading = 'A perfect review!'; lead = 'Every problem right on the first try. Try Quiz me to prove it to yourself.'; }
    else if (first.length / total >= 0.8) { heading = 'Great work!'; lead = 'You\'re in good shape. Practice the few that needed help, then try Quiz me.'; }
    else if (first.length / total >= 0.5) { heading = 'Good progress'; lead = 'You\'ve got a solid start. Go back through the ones that needed help to lock them in.'; }
    else { heading = 'Keep practicing'; lead = 'Every problem you work through makes the next one easier. Practice the ones that needed help, then come back tomorrow.'; }

    var needHelp = mains.filter(function (key) { return !st(key).firstTry && st(key).state !== 'new'; }).map(function (key) { return run.items[key].pid; });
    var skipped = mains.filter(function (key) { return st(key).state === 'new'; });
    var actions = el('div', { class: 'done-actions' });
    if (skipped.length && skipped.length < total) {
      actions.appendChild(btn('btn-primary', 'Finish the ' + plural(skipped.length, 'problem') + ' I skipped', function () { renderRunShell(); showProblem(run.order.indexOf(skipped[0])); }));
    }
    if (needHelp.length) {
      actions.appendChild(btn(actions.children.length ? 'btn-outline' : 'btn-primary', 'Practice the ' + (needHelp.length === 1 ? 'one' : needHelp.length) + ' that needed help', function () { startRun(needHelp, 'Needed help'); }, 'target'));
    }
    actions.appendChild(btn(actions.children.length ? 'btn-outline' : 'btn-primary', 'Quiz me', function () { startRun(buildQuiz(), 'Practice quiz', 'quiz'); }, 'target'));
    actions.appendChild(btn('btn-ghost', 'Back to overview', renderIntro));

    var chips = el('div', { class: 'result-chips' },
      el('span', { class: 'chip-first' }, el('b', { text: String(first.length) }), ' first try'),
      el('span', { class: 'chip-help' }, el('b', { text: String(helped.length) }), ' with help'),
      el('span', { class: 'chip-shown' }, el('b', { text: String(shown.length) }), ' steps shown'),
      comebacks.length ? el('span', { class: 'chip-memory' }, el('b', { text: recalled.length + ' of ' + comebacks.length }), ' from memory later') : null
    );

    var rows = review.sections.map(function (section) {
      var keys = mains.filter(function (key) { return problemAt(key).section === section.id; });
      if (!keys.length) return null;
      var f = keys.filter(function (key) { return st(key).firstTry; }).length;
      var h = keys.filter(function (key) { return st(key).state === 'correct' && !st(key).firstTry; }).length;
      var a = el('i', { class: f / keys.length < 0.6 ? 'is-low' : null }); a.style.width = (f / keys.length * 100) + '%';
      var b = el('i', { class: 'is-help' }); b.style.width = (h / keys.length * 100) + '%';
      return el('div', { class: 'break-row' },
        el('div', { class: 'break-name', text: section.title }),
        el('div', { class: 'break-bar' }, a, b),
        el('div', { class: 'break-score', text: f + ' / ' + keys.length })
      );
    });

    setView(el('div', null,
      el('section', { class: 'done-card' },
        scoreRing(first.length, total, 'first try'),
        el('h1', { text: heading }),
        el('p', { class: 'lead', text: lead }),
        chips,
        actions
      ),
      el('div', { class: 'section-heading' },
        el('h2', { text: 'How you did by skill' }),
        el('span', { class: 'legend' }, el('i', { class: 'lg-first' }), 'first try ', el('i', { class: 'lg-help' }), 'with help')
      ),
      el('div', { class: 'breakdown' }, rows),
      needHelp.length ? el('p', { class: 'saved-note', text: 'The problems that needed help are saved on this device. Next time you open this review, you can try them again from memory.' }) : null
    ));
    if (answered && first.length / total >= 0.8) celebrate(60);
  }

  /* ----- results after "Quiz me": feedback comes here, at the end ----- */

  function renderQuizDone() {
    var keys = run.order;
    var st = function (key) { return run.status[key]; };
    var right = keys.filter(function (key) { return st(key).state === 'correct'; });
    var total = keys.length;
    var percent = total ? right.length / total : 0;
    var heading = percent === 1 ? 'Perfect quiz!' : percent >= 0.8 ? 'Great quiz!' : percent >= 0.5 ? 'Good effort' : 'Now you know what to study';
    var lead = percent === 1 ? 'You know this material. Take another quiz tomorrow to make it stick.'
      : 'This quiz shows exactly where to spend your study time. Practice the skills marked below, then take a new quiz another day.';

    var weak = [];
    var rows = review.sections.map(function (section) {
      var mine = keys.filter(function (key) { return problemAt(key).section === section.id; });
      if (!mine.length) return null;
      var ok = mine.filter(function (key) { return st(key).state === 'correct'; }).length;
      if (ok < mine.length) weak.push(section.id);
      return el('div', { class: 'quiz-row' + (ok < mine.length ? ' is-weak' : '') },
        el('div', { class: 'break-name', text: section.title }),
        el('div', { class: 'quiz-marks' }, mine.map(function (key) {
          var s = st(key).state;
          return el('span', { class: 'qm ' + (s === 'correct' ? 'is-right' : s === 'wrong' ? 'is-wrong' : 'is-skip'), title: s === 'correct' ? 'right' : s === 'wrong' ? 'wrong' : 'skipped' },
            s === 'correct' ? icon('check') : s === 'wrong' ? icon('x') : '–');
        })),
        ok < mine.length
          ? el('button', { type: 'button', class: 'btn btn-outline btn-sm', onclick: function () {
              startRun(review.problems.filter(function (p) { return p.section === section.id; }).map(function (p) { return p.id; }), section.title);
            } }, 'Practice this skill')
          : el('span', { class: 'quiz-ok', text: 'Got it' })
      );
    });

    var list = keys.map(function (key, i) {
      var problem = problemAt(key);
      var s = st(key).state;
      var stepsBox = el('div');
      var toggle = el('button', { type: 'button', class: 'btn btn-ghost btn-sm' }, icon('eye'), 'Show steps');
      toggle.addEventListener('click', function () {
        if (stepsBox.firstChild) { stepsBox.innerHTML = ''; toggle.lastChild.textContent = 'Show steps'; return; }
        stepsBox.appendChild(el('ol', { class: 'steps' }, problem.steps.map(function (step) {
          return el('li', { class: /^\*\*Answer/.test(step) ? 'is-answer' : null, html: UI.inline(step) });
        })));
        toggle.lastChild.textContent = 'Hide steps';
      });
      return el('div', { class: 'quiz-item' },
        el('div', { class: 'quiz-item-head' },
          el('span', { class: 'qm ' + (s === 'correct' ? 'is-right' : s === 'wrong' ? 'is-wrong' : 'is-skip') }, s === 'correct' ? icon('check') : s === 'wrong' ? icon('x') : '–'),
          el('b', { text: 'Question ' + (i + 1) }),
          el('span', { class: 'quiz-item-skill', text: sectionById[problem.section].title }),
          toggle
        ),
        el('div', { class: 'quiz-item-prompt', html: UI.rich(problem.prompt) }),
        stepsBox
      );
    });

    var actions = el('div', { class: 'done-actions' });
    if (weak.length) {
      actions.appendChild(btn('btn-primary', 'Practice the skills I missed', function () {
        startRun(review.problems.filter(function (p) { return weak.indexOf(p.section) >= 0; }).map(function (p) { return p.id; }), 'Skills to practice');
      }, 'target'));
    }
    actions.appendChild(btn(weak.length ? 'btn-outline' : 'btn-primary', 'Take a new quiz', function () { startRun(buildQuiz(), 'Practice quiz', 'quiz'); }, 'refresh'));
    actions.appendChild(btn('btn-ghost', 'Back to overview', renderIntro));

    setView(el('div', null,
      el('section', { class: 'done-card' },
        scoreRing(right.length, total, 'correct'),
        el('h1', { text: heading }),
        el('p', { class: 'lead', text: lead }),
        actions
      ),
      el('div', { class: 'section-heading' }, el('h2', { text: 'Your quiz by skill' })),
      el('div', { class: 'breakdown' }, rows),
      el('div', { class: 'section-heading' }, el('h2', { text: 'Check your answers' }), el('span', { text: 'Open the steps for any question' })),
      el('div', { class: 'quiz-list' }, list)
    ));
    if (percent >= 0.8) celebrate(60);
  }

  /* ======================================================================
     A little celebration
     ====================================================================== */

  function celebrate(pieces) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var colors = ['#0e4507', '#2a7d20', '#101310', '#7fb873', '#c9e0c4', '#4a524b'];
    var layer = el('div', { class: 'confetti', 'aria-hidden': 'true' });
    for (var i = 0; i < pieces; i++) {
      var piece = document.createElement('i');
      piece.style.left = (5 + Math.random() * 90) + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      piece.style.setProperty('--rot', (Math.random() * 900 - 450) + 'deg');
      piece.style.animationDelay = (Math.random() * 0.25) + 's';
      piece.style.animationDuration = (1.1 + Math.random() * 0.8) + 's';
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 2400);
  }

  load();
})();
