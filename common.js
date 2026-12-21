/* ==========================================================================
   VenkySpace common.js — Global Theme (Light/Dark/Auto) & Direct Personalizer
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. GLOBAL THEME (LIGHT / DARK / AUTO) + PREFERENCES + GREETING
     ------------------------------------------------------------------------ */
  function isNightNow() {
    var hr = new Date().getHours();
    return hr < 6 || hr >= 18;
  }

  function applyGlobalTheme() {
    try {
      var mode = localStorage.getItem('venky-theme-mode');
      if (!mode) {
        mode = localStorage.getItem('venky-theme') === 'dark' ? 'dark' : 'light';
      }
      var effectiveDark = mode === 'dark' || (mode === 'auto' && isNightNow());
      var root = document.documentElement;

      if (effectiveDark) root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');

      localStorage.setItem('venky-theme', effectiveDark ? 'dark' : 'light');

      var toggleBtn = document.getElementById('theme-toggle');
      if (toggleBtn && toggleBtn.hasAttribute('aria-checked')) {
        toggleBtn.setAttribute('aria-checked', String(effectiveDark));
      }

      var prefs = JSON.parse(localStorage.getItem('venky-workspace-prefs') || '{}');
      root.classList.toggle('vs-reduce-motion', !!prefs.reduceMotion);
      root.classList.toggle('vs-compact', !!prefs.compactCards);
      if (prefs.skipSplash) {
        try { sessionStorage.setItem('venky-splash-seen', '1'); } catch (err) {}
      }
    } catch (e) {}
  }

  function syncLegacyThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      setTimeout(function () {
        var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        try {
          localStorage.setItem('venky-theme-mode', isDark ? 'dark' : 'light');
          localStorage.setItem('venky-theme', isDark ? 'dark' : 'light');
        } catch (e) {}
      }, 0);
    });
  }

  function applyGreeting() {
    try {
      var profile = JSON.parse(localStorage.getItem('venky-student-profile') || '{}');
      var greet = document.getElementById('dynamic-greeting');
      if (greet && profile.name && profile.name.trim()) {
        var hr = new Date().getHours();
        greet.textContent =
          'Good ' + (hr < 12 ? 'morning' : hr < 17 ? 'afternoon' : 'evening') +
          ', ' + profile.name.trim();
      }
    } catch (e) {}
  }

  applyGlobalTheme();
  setInterval(function () {
    try {
      if ((localStorage.getItem('venky-theme-mode') || 'light') === 'auto') {
        applyGlobalTheme();
      }
    } catch (e) {}
  }, 60000);

  /* ------------------------------------------------------------------------
     2. COURSE RULES (Unified across pyqs.html, syllabus.html, timetable.html)
     ------------------------------------------------------------------------ */
  var COURSE_RULES = {
    'B.Sc. (Hons.) Physics':             { exact: ['b.sc. (honours) physics', 'physics'], avoid: [], tt: 'B.Sc. (Hons.) Physics' },
    'B.Sc. (Hons.) Chemistry':           { exact: ['b.sc. (honours) chemistry', 'chemistry'], avoid: ['biochemistry'], tt: 'B.Sc. (Hons.) Chemistry' },
    'B.Sc. (Hons.) Mathematics':         { exact: ['b.sc. (honours) mathematics', 'mathematics'], avoid: [], tt: 'B.Sc. (Hons.) Mathematics' },
    'B.Sc. (Hons.) Statistics':          { exact: ['b.sc. (honours) statistics', 'statistics'], avoid: [], tt: 'B.Sc. (Hons.) Statistics' },
    'B.Sc. (Hons.) Electronics':         { exact: ['b.sc. (honours) electronics', 'electronics'], avoid: [], tt: 'B.Sc. (Hons.) Electronics' },
    'B.Sc. (Hons.) Botany':              { exact: ['b.sc. (honours) botany', 'botany'], avoid: [], tt: 'B.Sc. (Hons.) Botany' },
    'B.Sc. (Hons.) Zoology':             { exact: ['b.sc. (honours) zoology', 'zoology'], avoid: [], tt: 'B.Sc. (Hons.) Zoology' },
    'B.Sc. (Hons.) Biochemistry':        { exact: ['b.sc. (honours) biochemistry', 'biochemistry'], avoid: [], tt: 'B.Sc. (Hons.) Biochemistry' },
    'B.Sc. (Hons.) Biological Sciences': { exact: ['b.sc. (honours) biological sciences', 'biological sciences'], avoid: [], tt: 'B.Sc. (Hons.) Biological Sciences' },
    'B.Sc. (Prog.) Life Sciences':       { exact: ['life sciences'], avoid: [], tt: 'Life Sciences' },
    'B.Com (Hons.)':                     { exact: ['bachelor of commerce (honours)', 'bachelors of commerce', 'b.com. (honours)', 'b.com. (hons)', 'b.com (honours)', 'b.com (hons.)', 'commerce (honours)'], avoid: ['programme', '(prog)'], tt: 'B.Com. (Hons.)' },
    'B.Com (Programme)':                 { exact: ['bachelor of commerce (programme)', 'bachelors of commerce (programme)', 'b.com. (programme)', 'b.com. (prog)', 'b.com (programme)', 'commerce (programme)'], avoid: ['honours', 'hons'], tt: 'B.Com. (Programme)' },
    'B.A. (Hons.) Economics':            { exact: ['b.a. (honours) economics', 'economics'], avoid: [], tt: 'B.A. (Hons.) Economics' },
    'B.A. (Hons.) English':              { exact: ['b.a. (honours) english', 'english'], avoid: [], tt: 'B.A. (Hons.) English' },
    'B.A. (Hons.) Hindi':                { exact: ['b.a. (honours) hindi', 'hindi'], avoid: [], tt: 'B.A. (Hons.) Hindi' },
    'B.A. (Hons.) History':              { exact: ['b.a. (honours) history', 'history'], avoid: [], tt: 'B.A. (Hons.) History' },
    'B.A. (Hons.) Political Science':    { exact: ['b.a. (honours) political science', 'political science'], avoid: [], tt: 'B.A. (Hons.) Political Science' },
    'B.A. (Hons.) Sanskrit':             { exact: ['b.a. (honours) sanskrit', 'sanskrit'], avoid: [], tt: 'B.A. (Hons.) Sanskrit' },
    'B.A. (Hons.) Sociology':            { exact: ['b.a. (honours) sociology', 'sociology'], avoid: [], tt: 'B.A. (Hons.) Sociology' },
    'B.A. (Programme)':                  { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], tt: 'B.A. Programme' },

    // 11 B.A. Programme Major + Minor Combinations
    'B.A. (Prog.) Tamil + Political Science':   { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['tamil + political science'], tt: 'B.A. Programme' },
    'B.A. (Prog.) Tamil + History':             { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['tamil + history'], tt: 'B.A. Programme' },
    'B.A. (Prog.) Telugu + Political Science':  { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['telugu + political science'], tt: 'B.A. Programme' },
    'B.A. (Prog.) Telugu + History':            { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['telugu + history'], tt: 'B.A. Programme' },
    'B.A. (Prog.) Hindi + Sociology':           { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['hindi + sociology'], tt: 'B.A. Programme' },
    'B.A. (Prog.) Sanskrit + History':          { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['sanskrit + history'], tt: 'B.A. Programme' },
    'B.A. (Prog.) English + Economics':         { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['english + economics'], tt: 'B.A. Programme' },
    'B.A. (Prog.) History + Political Science': { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['history + political science'], tt: 'B.A. Programme' },
    'B.A. (Prog.) Political Science + History': { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['political science + history', 'history + political science'], tt: 'B.A. Programme' },
    'B.A. (Prog.) Economics + Mathematics':     { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['economics + mathematics'], tt: 'B.A. Programme' },
    'B.A. (Prog.) Economics + Statistics':      { exact: ['b.a. programme', 'bachelor of arts (programme)', 'b.a. (prog)'], avoid: ['honours', 'hons'], comboAlts: ['economics + statistics'], tt: 'B.A. Programme' }
  };

  var SEM_NUM = {
    'Semester I': '1', 'Semester II': '2', 'Semester III': '3', 'Semester IV': '4',
    'Semester V': '5', 'Semester VI': '6', 'Semester VII': '7', 'Semester VIII': '8'
  };

  function getProfileContext() {
    var profile = {};
    try { profile = JSON.parse(localStorage.getItem('venky-student-profile') || '{}'); } catch (e) {}
    var course = (profile.course || '').trim();
    var sem = (profile.sem || 'Semester I').trim();
    var semNum = SEM_NUM[sem] || '1';
    var rule = COURSE_RULES[course] || null;

    if (!rule && course) {
      var clean = course.replace(/b\.?sc\.?|b\.?com\.?|b\.?a\.?|\(hons\.?\)|\(prog\.?\)|programme/gi, '').trim().toLowerCase();
      rule = { exact: [course.toLowerCase(), clean].filter(Boolean), avoid: [], tt: course };
    }

    return { profile: profile, course: course, sem: sem, semNum: semNum, rule: rule };
  }

  function matchesCourseText(text, rule) {
    if (!rule) return false;
    var t = String(text || '').toLowerCase().replace(/\s+/g, ' ').trim();
    if (rule.avoid && rule.avoid.some(function (bad) { return t.indexOf(bad) > -1; })) {
      return false;
    }
    for (var i = 0; i < rule.exact.length; i++) {
      var term = rule.exact[i];
      if (!term) continue;
      var escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var rx = new RegExp('(?:^|[^a-z0-9])' + escaped + '(?:$|[^a-z0-9])', 'i');
      if (rx.test(t)) return true;
    }
    return false;
  }

  function getTargetPage() {
    var path = (window.location.pathname || '').toLowerCase();
    if (path.indexOf('pyqs') > -1) return 'pyqs';
    if (path.indexOf('syllabus') > -1) return 'syllabus';
    if (path.indexOf('timetable') > -1) return 'timetable';
    return null;
  }

  function isVisible(el) {
    return !!(el && !el.hidden && el.style.display !== 'none');
  }

  /* ------------------------------------------------------------------------
     3. LOCK BACK BUTTON & BREADCRUMBS SO USERS NEVER GO BACK TO COURSE/SEM
     ------------------------------------------------------------------------ */
  function injectLockStyles() {
    if (document.getElementById('vs-lock-css')) return;
    var st = document.createElement('style');
    st.id = 'vs-lock-css';
    st.textContent = '.vs-crumb-hidden{display:none!important}.vs-crumb-first::before{display:none!important}';
    document.head.appendChild(st);
  }

  function isOnPersonalizedRoot(ctx) {
    var catScreen = document.getElementById('screen-categories');
    var subScreen = document.getElementById('screen-subjects');

    if (ctx.rule && ctx.rule.comboAlts && ctx.rule.comboAlts.length) {
      if (isVisible(subScreen)) {
        try {
          if (typeof state !== 'undefined' && (state.category === 'MAJOR_MINOR' || (state.category && state.category.id === 'major-minor'))) {
            return true;
          }
        } catch (e) {}
      }
    }
    return isVisible(catScreen);
  }

  function lockBreadcrumbsAndBack(ctx) {
    var navBackBtn = document.getElementById('nav-back-btn');
    if (navBackBtn && isOnPersonalizedRoot(ctx)) {
      var labelEl = document.getElementById('back-label') || navBackBtn.querySelector('span');
      if (labelEl) labelEl.textContent = 'Dashboard';
    }

    var hasCombo = !!(ctx.rule && ctx.rule.comboAlts && ctx.rule.comboAlts.length);

    // 1. pyqs.html breadcrumbs (#crumbs li)
    var pyqCrumbs = document.getElementById('crumbs');
    if (pyqCrumbs) {
      var lis = pyqCrumbs.querySelectorAll('li');
      var hideLabels = hasCombo
        ? ['Department', 'Semester', 'Category', 'Major - Minor']
        : ['Department', 'Semester'];
      var firstShown = false;

      lis.forEach(function (li) {
        var txt = li.textContent.trim();
        li.classList.remove('vs-crumb-hidden', 'vs-crumb-first');
        if (hideLabels.indexOf(txt) > -1) {
          li.classList.add('vs-crumb-hidden');
        } else if (!firstShown) {
          li.classList.add('vs-crumb-first');
          firstShown = true;
        }
      });
    }

    // 2. syllabus.html breadcrumbs (.breadcrumb-trail)
    var sylTrail = document.querySelector('.breadcrumb-trail');
    if (sylTrail) {
      var kids = Array.prototype.slice.call(sylTrail.children);
      var hideIds = hasCombo
        ? ['crumb-courses', 'crumb-semesters', 'crumb-categories', 'crumb-combos']
        : ['crumb-courses', 'crumb-semesters'];

      var firstVisibleStepSeen = false;
      kids.forEach(function (el) {
        if (el.classList.contains('breadcrumb-step')) {
          var txt = el.textContent.trim();
          var shouldHide = hideIds.indexOf(el.id) > -1 || (hasCombo && (txt === 'Major - Minor' || txt.indexOf('+') > -1));
          el.classList.toggle('vs-crumb-hidden', shouldHide);

          var prev = el.previousElementSibling;
          if (prev && prev.classList.contains('breadcrumb-separator')) {
            prev.classList.toggle('vs-crumb-hidden', shouldHide || !firstVisibleStepSeen);
          }
          if (!shouldHide) firstVisibleStepSeen = true;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. PYQS & SYLLABUS AUTO-JUMP (With Zero Intermediate Browser History)
     ------------------------------------------------------------------------ */
  function jumpToPyqOrSyllabus(ctx) {
    if (!ctx.rule) return false;

    var allBtn = document.getElementById('chip-all') || document.querySelector('.category-chip[data-stream="all"]');
    if (allBtn && !allBtn.classList.contains('active') && allBtn.getAttribute('aria-pressed') !== 'true') {
      allBtn.click();
    }

    var coursesGrid = document.getElementById('courses-grid');
    if (!coursesGrid) return false;

    var deptCards = coursesGrid.querySelectorAll('.card, .bento-card');
    var matchedDept = null;
    for (var i = 0; i < deptCards.length; i++) {
      if (matchesCourseText(deptCards[i].textContent, ctx.rule)) {
        matchedDept = deptCards[i];
        break;
      }
    }
    if (!matchedDept) return false;

    // Prevent intermediate history entries so browser Back goes straight to Dashboard
    var origPush = window.history.pushState;
    window.history.pushState = function (s, t, u) {
      return window.history.replaceState.call(window.history, s, t, u);
    };

    try {
      matchedDept.click();

      var semGrid = document.getElementById('semesters-grid');
      if (semGrid) {
        var semCards = semGrid.querySelectorAll('.card, .bento-card');
        var targetRx = new RegExp('\\bSemester\\s+' + ctx.semNum + '\\b', 'i');
        for (var j = 0; j < semCards.length; j++) {
          if (targetRx.test(semCards[j].textContent)) {
            semCards[j].click();
            break;
          }
        }
      }

      if (ctx.rule.comboAlts && ctx.rule.comboAlts.length) {
        var catGrid = document.getElementById('categories-grid');
        var catCards = catGrid ? catGrid.querySelectorAll('.card, .bento-card') : [];
        for (var k = 0; k < catCards.length; k++) {
          if (/major\s*-\s*minor/i.test(catCards[k].textContent)) {
            catCards[k].click();
            var combosGrid = document.getElementById('combos-grid');
            var comboCards = combosGrid ? combosGrid.querySelectorAll('.card, .bento-card') : [];
            for (var a = 0; a < ctx.rule.comboAlts.length; a++) {
              var alt = ctx.rule.comboAlts[a];
              for (var m = 0; m < comboCards.length; m++) {
                if (comboCards[m].textContent.toLowerCase().indexOf(alt) > -1) {
                  comboCards[m].click();
                  return true;
                }
              }
            }
            break;
          }
        }
      }
    } finally {
      window.history.pushState = origPush;
    }

    return true;
  }

  /* ------------------------------------------------------------------------
     5. TIMETABLE.HTML SYNC ENGINE (Silent sync, no ribbon)
     ------------------------------------------------------------------------ */
  function syncTimetableFromProfile(ctx) {
    if (!ctx.course || !ctx.rule) return;

    var ttCourse = ctx.rule.tt || ctx.course;
    var ttSem = Number(ctx.semNum) || 1;
    var existing = {};
    try { existing = JSON.parse(localStorage.getItem('venky-personal-profile-v1') || '{}'); } catch (e) {}

    var updated = {
      course: ttCourse,
      semester: ttSem,
      ge: existing.ge || '__NONE__',
      sec: existing.sec || '__NONE__',
      vac: existing.vac || '__NONE__',
      aec: existing.aec || '__NONE__'
    };

    try { localStorage.setItem('venky-personal-profile-v1', JSON.stringify(updated)); } catch (e) {}

    try {
      if (typeof personalProfile !== 'undefined') {
        personalProfile.course = updated.course;
        personalProfile.semester = updated.semester;
        personalProfile.ge = updated.ge;
        personalProfile.sec = updated.sec;
        personalProfile.vac = updated.vac;
        personalProfile.aec = updated.aec;
      }
      if (typeof renderAll === 'function') renderAll();
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     6. INITIALIZE PAGE PERSONALIZATION
     ------------------------------------------------------------------------ */
  function initVaultPersonalization() {
    var page = getTargetPage();
    if (!page) return;

    // Clean up any old ribbon if cached
    var oldBar = document.getElementById('vs-pers-bar');
    if (oldBar) oldBar.remove();

    var ctx = getProfileContext();
    if (!ctx.course) return;

    if (page === 'timetable') {
      syncTimetableFromProfile(ctx);
      return;
    }

    injectLockStyles();

    var hasHash = window.location.hash && window.location.hash.length > 2;
    var hasCat = new URLSearchParams(window.location.search || '').has('cat');
    if (hasCat) return;

    if (!hasHash) {
      jumpToPyqOrSyllabus(ctx);
    }

    // Intercept Back button in capture phase when on the personalized root screen
    var navBackBtn = document.getElementById('nav-back-btn');
    if (navBackBtn) {
      navBackBtn.addEventListener('click', function (e) {
        if (isOnPersonalizedRoot(ctx)) {
          e.preventDefault();
          e.stopImmediatePropagation();
          window.location.href = '../index.html';
        }
      }, true);
    }

    // Keep Back button label & breadcrumbs locked whenever screens change
    var syncTimer = null;
    function scheduleLock() {
      clearTimeout(syncTimer);
      syncTimer = setTimeout(function () { lockBreadcrumbsAndBack(ctx); }, 0);
    }

    var obs = new MutationObserver(scheduleLock);
    ['screen-categories', 'screen-subjects', 'crumbs'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el, { attributes: true, childList: true, attributeFilter: ['hidden', 'style'] });
    });
    var trail = document.querySelector('.breadcrumb-trail');
    if (trail) obs.observe(trail, { childList: true });

    window.addEventListener('popstate', scheduleLock);
    window.addEventListener('hashchange', scheduleLock);

    lockBreadcrumbsAndBack(ctx);
  }

  window.VenkySpaceProfile = {
    get: getProfileContext,
    applyTheme: applyGlobalTheme
  };

  function boot() {
    applyGlobalTheme();
    syncLegacyThemeToggle();
    applyGreeting();
    initVaultPersonalization();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();