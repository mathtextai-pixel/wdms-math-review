/* home.js — the home page: grade tabs and the list of reviews. */
(function () {
  'use strict';
  var el = UI.el;
  var GRADES = [6, 7];
  /* Printable paper study guides, one Google Drive folder per grade. */
  var GUIDE_FOLDERS = {
    6: 'https://drive.google.com/drive/folders/1iNLUR5MEMQbLSMIO_pHtovG8dn4pan6G?usp=sharing',
    7: 'https://drive.google.com/drive/folders/1_td4aHYpIicvpbBkEcEjv7KL1g1Icga9?usp=sharing'
  };
  var tabsNode = document.getElementById('grade-tabs');
  var listNode = document.getElementById('reviews');

  function startingGrade() {
    var match = /[?&]grade=(\d)/.exec(location.search);
    var wanted = match ? Number(match[1]) : null;
    return GRADES.indexOf(wanted) >= 0 ? wanted : GRADES[0];
  }

  function card(review) {
    var study = 'review.html?id=' + encodeURIComponent(review.id);
    return el('article', { class: 'review-card' },
      el('div', { class: 'card-top' },
        el('span', { class: 'pill' }, 'Grade ' + review.grade + ' · ' + review.label),
        el('span', { class: 'pill pill-dark' }, review.problems + ' problems')
      ),
      el('h2', null, el('a', { class: 'card-title-link', href: study, text: review.title })),
      el('p', { class: 'sub', text: review.subtitle }),
      el('ul', { class: 'skill-tags' }, (review.skills || []).map(function (skill) { return el('li', { text: skill }); })),
      el('div', { class: 'card-actions' },
        el('a', { class: 'btn btn-primary', href: study }, 'Start reviewing', UI.icon('arrowRight')),
        review.jeopardy ? el('a', { class: 'btn btn-dark', href: 'jeopardy.html?id=' + encodeURIComponent(review.id) }, 'Play Jeopardy') : null
      )
    );
  }

  function guideBanner(grade) {
    var url = GUIDE_FOLDERS[grade];
    if (!url) return null;
    return el('aside', { class: 'guide-banner' },
      el('span', { class: 'guide-icon', 'aria-hidden': 'true' }, UI.icon('printer')),
      el('div', { class: 'guide-text' },
        el('h2', { text: 'Printable study guides' }),
        el('p', { text: 'Want to practice on paper? Every Grade ' + grade + ' review has a study guide you can print or open on your Chromebook.' })
      ),
      el('a', { class: 'btn btn-dark guide-btn', href: url, target: '_blank', rel: 'noopener' }, 'Grade ' + grade + ' study guides', UI.icon('arrowRight'))
    );
  }

  function show(grade) {
    Array.prototype.forEach.call(tabsNode.children, function (tab) {
      var on = Number(tab.getAttribute('data-grade')) === grade;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    var reviews = WDMS.catalog.filter(function (r) { return r.grade === grade; });
    listNode.innerHTML = '';
    var banner = guideBanner(grade);
    if (banner) listNode.appendChild(banner);
    if (!reviews.length) {
      listNode.appendChild(el('div', { class: 'empty' },
        el('div', { class: 'empty-mark', 'aria-hidden': 'true' }, '✎'),
        el('h2', { text: 'Grade ' + grade + ' reviews are on the way' }),
        el('p', { text: 'A review will show up here before your next test or quiz.' })
      ));
      return;
    }
    listNode.appendChild(el('div', { class: 'review-grid' }, reviews.map(card)));
  }

  GRADES.forEach(function (grade) {
    tabsNode.appendChild(el('button', {
      class: 'grade-tab', role: 'tab', type: 'button', 'data-grade': grade,
      onclick: function () { show(grade); }
    }, 'Grade ' + grade));
  });
  tabsNode.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    var tabs = Array.prototype.slice.call(tabsNode.children);
    var index = tabs.indexOf(document.activeElement);
    var next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus(); next.click();
  });

  show(startingGrade());
})();
