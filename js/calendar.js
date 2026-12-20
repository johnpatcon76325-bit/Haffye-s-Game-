(function (root) {
  const TZ = "America/New_York";

  function nyDateString(date) {
    const d = date instanceof Date ? date : new Date();
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(d);
  }

  function parseYmd(ymd) {
    const [y, m, d] = ymd.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  }

  function addDays(ymd, days) {
    const dt = new Date(parseYmd(ymd) + days * 86400000);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
    const d = String(dt.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function diffDays(fromYmd, toYmd) {
    return Math.round((parseYmd(toYmd) - parseYmd(fromYmd)) / 86400000);
  }

  function formatLong(ymd) {
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 16));
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "UTC",
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    }).format(dt);
  }

  function nextMidnightEtLabel(todayYmd) {
    return "12:00 AM ET on " + formatLong(addDays(todayYmd, 1));
  }

  function levelUnlockDate(campaignStart, levelNumber) {
    return addDays(campaignStart, levelNumber - 1);
  }

  function unlockedCount(campaignStart, todayYmd, totalLevels) {
    const delta = diffDays(campaignStart, todayYmd);
    if (delta < 0) return 0;
    return Math.min(totalLevels, delta + 1);
  }

  function isUnlocked(campaignStart, todayYmd, levelNumber) {
    return levelNumber <= unlockedCount(campaignStart, todayYmd, levelNumber);
  }

  root.SummitCalendar = {
    TZ,
    nyDateString,
    addDays,
    diffDays,
    formatLong,
    nextMidnightEtLabel,
    levelUnlockDate,
    unlockedCount,
    isUnlocked
  };
})(typeof window !== "undefined" ? window : globalThis);
