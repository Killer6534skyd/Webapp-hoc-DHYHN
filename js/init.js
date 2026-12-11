window.addEventListener('DOMContentLoaded', function () {
  if (typeof initAppTheme === 'function') initAppTheme();
  if (typeof initSidebarState === 'function') initSidebarState();
  if (typeof initStudyDisplayPrefs === 'function') initStudyDisplayPrefs();
  if (typeof loadStudyAdvPrefs === 'function') loadStudyAdvPrefs();
  if (typeof syncBrowserNotifyButtonsUI === 'function') syncBrowserNotifyButtonsUI();
  switchActiveCourse(activeCourseId, false);
  startGlobalSessionClock();
  if (typeof renderPomodoroUI === 'function') renderPomodoroUI();
  if (typeof updateDailyQuotaTelemetryUI === 'function') updateDailyQuotaTelemetryUI();
  if (typeof renderExamRecoveryBanner === 'function') renderExamRecoveryBanner();
  const hasChallengeHash = typeof location !== 'undefined' && location.hash && location.hash.startsWith('#challenge=');
  const hasPackHash = typeof location !== 'undefined' && location.hash && location.hash.startsWith('#pack=');
  const hideOnStart = localStorage.getItem('hmu_hide_course_hub_on_startup_v1') === '1';
  if (!hideOnStart && !hasChallengeHash && !hasPackHash) {
    openCourseHubModal();
  }
  if (hasChallengeHash && typeof checkUrlHashForExamChallenge === 'function') {
    checkUrlHashForExamChallenge();
  }
  if (hasPackHash && typeof checkUrlHashForStudyPack === 'function') {
    checkUrlHashForStudyPack();
  }
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
});

