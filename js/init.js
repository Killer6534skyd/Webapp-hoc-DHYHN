window.addEventListener('DOMContentLoaded', function () {
  if (typeof initAppTheme === 'function') initAppTheme();
  if (typeof initSidebarState === 'function') initSidebarState();
  if (typeof initStudyDisplayPrefs === 'function') initStudyDisplayPrefs();
  switchActiveCourse(activeCourseId, false);
  startGlobalSessionClock();
  if (typeof renderPomodoroUI === 'function') renderPomodoroUI();
  if (typeof updateDailyQuotaTelemetryUI === 'function') updateDailyQuotaTelemetryUI();
  if (typeof renderExamRecoveryBanner === 'function') renderExamRecoveryBanner();
  const hasChallengeHash = typeof location !== 'undefined' && location.hash && location.hash.startsWith('#challenge=');
  const hideOnStart = localStorage.getItem('hmu_hide_course_hub_on_startup_v1') === '1';
  if (!hideOnStart && !hasChallengeHash) {
    openCourseHubModal();
  }
  if (hasChallengeHash && typeof checkUrlHashForExamChallenge === 'function') {
    checkUrlHashForExamChallenge();
  }
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
});

