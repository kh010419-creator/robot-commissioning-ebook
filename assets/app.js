/* ============================================================
   Landing page behaviour — no dependencies, no network calls.
   1) language switcher   2) purchase links   3) sample quiz
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. language switcher ---------- */
  var langSelect = document.querySelector('[data-lang-select]');
  if (langSelect) {
    langSelect.addEventListener('change', function () {
      var value = langSelect.value;
      if (!value) return;
      if (value.indexOf('#') === 0) {
        var target = document.querySelector(value);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        langSelect.blur();
        return;
      }
      window.location.href = value;
    });
  }

  /* ---------- 2. purchase links ---------- */
  var cfg = window.EBOOK_CONFIG || {};
  var soonLabels = {
    ko: '곧 공개',
    en: 'Coming soon'
  };

  document.querySelectorAll('[data-buy]').forEach(function (el) {
    var key = el.getAttribute('data-buy');
    var url = cfg[key];
    if (url && typeof url === 'string' && url.trim() !== '') {
      el.setAttribute('href', url.trim());
      if (el.getAttribute('data-external') === 'yes') {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
      el.classList.remove('is-soon');
      el.removeAttribute('aria-disabled');
      el.removeAttribute('tabindex');
    } else {
      el.classList.add('is-soon');
      el.setAttribute('href', '#buy');
      el.setAttribute('aria-disabled', 'true');
      var lang = el.getAttribute('data-lang') || 'ko';
      var label = soonLabels[lang] || soonLabels.ko;
      if (el.hasAttribute('data-keep-label')) {
        var small = el.querySelector('.soon-tag');
        if (!small) {
          small = document.createElement('span');
          small.className = 'soon-tag';
          small.textContent = ' · ' + label;
          small.style.fontWeight = '500';
          small.style.fontSize = '.88em';
          small.style.opacity = '.85';
          el.appendChild(small);
        }
      } else {
        el.textContent = label;
      }
    }
  });

  /* ---------- 2b. per-language edition links ---------- */
  document.querySelectorAll('[data-edition]').forEach(function (el) {
    var code = el.getAttribute('data-edition');
    var url = cfg.editions && cfg.editions[code];
    var li = el.closest('li') || el;
    if (url && typeof url === 'string' && url.trim() !== '') {
      el.setAttribute('href', url.trim());
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      li.classList.remove('is-soon');
    } else {
      el.setAttribute('aria-disabled', 'true');
      el.removeAttribute('target');
      li.classList.add('is-soon');
      var lang = el.getAttribute('data-lang') || 'ko';
      var suffix = lang === 'en' ? ' — coming soon' : ' — 준비 중';
      if (el.textContent.indexOf('—') === -1) el.textContent += suffix;
    }
  });

  /* ---------- 3. sample quiz ---------- */
  var quiz = document.querySelector('[data-quiz]');
  if (!quiz) return;

  var questions = quiz.querySelectorAll('.q');
  var scoreEl = document.querySelector('[data-score]'); // sits in the quiz heading, outside [data-quiz]
  var answered = 0;
  var correct = 0;

  function updateScore() {
    if (!scoreEl) return;
    scoreEl.textContent = String(correct) + ' / ' + String(questions.length);
    scoreEl.setAttribute('aria-label', correct + ' of ' + questions.length + ' correct');
  }

  quiz.querySelectorAll('.q').forEach(function (q) {
    var answer = q.getAttribute('data-answer');
    var feedback = q.querySelector('.feedback');
    var verdict = q.querySelector('.verdict');
    var buttons = q.querySelectorAll('button.opt');
    var answeredThis = false;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (answeredThis) return;
        answeredThis = true;
        var picked = btn.getAttribute('data-key');
        var ok = picked === answer;

        buttons.forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute('data-key') === answer) b.classList.add('correct');
        });
        if (!ok) btn.classList.add('wrong');

        if (feedback) feedback.hidden = false;
        if (verdict) {
          var text = ok ? verdict.getAttribute('data-ok') : verdict.getAttribute('data-no');
          verdict.textContent = text || (ok ? 'Correct' : 'Not quite');
          verdict.className = 'verdict ' + (ok ? 'ok' : 'no');
          verdict.setAttribute('role', 'status');
        }

        answered += 1;
        if (ok) correct += 1;
        updateScore();

        if (answered === questions.length) {
          var done = quiz.querySelector('[data-done]');
          if (done) done.hidden = false;
        }
      });
    });
  });

  var reset = quiz.querySelector('[data-reset]');
  if (reset) {
    reset.addEventListener('click', function () {
      answered = 0;
      correct = 0;
      questions.forEach(function (q) {
        var feedback = q.querySelector('.feedback');
        var verdict = q.querySelector('.verdict');
        if (feedback) feedback.hidden = true;
        if (verdict) { verdict.textContent = ''; verdict.className = 'verdict'; }
        q.querySelectorAll('button.opt').forEach(function (b) {
          b.disabled = false;
          b.classList.remove('correct', 'wrong');
        });
      });
      var done = quiz.querySelector('[data-done]');
      if (done) done.hidden = true;
      updateScore();
      var first = quiz.querySelector('button.opt');
      if (first) first.focus({ preventScroll: true });
    });
  }

  updateScore();
})();
