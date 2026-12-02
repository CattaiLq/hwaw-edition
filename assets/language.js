(() => {
  const messages = {
    ru: {
      downloads: 'Скачивания', thanks: 'Отдельная благодарность', report: 'Сообщить об ошибке',
      navigation: 'Разделы сайта', language: 'Язык сайта', latestRelease: 'Последний релиз',
      latestStatus: 'Актуальная версия', olderVersions: 'Предыдущие версии', outdated: 'Устаревшая',
      archived: '{count} в архиве', downloadMod: 'Скачать мод', downloadVersion: 'Скачать {version}',
      downloadLauncher: 'Скачать лаунчер', close: 'Закрыть', standard: 'Обычная · ZIP',
      portable: 'Портативная · EXE', unavailable: 'Портативная пока не подготовлена',
      downloadHint: 'ZIP нужно распаковать. Портативный EXE запускается одним файлом; сохранения и настройки хранятся рядом с ним. Для EXE нужен .NET Framework 4.7.2 или новее.',
      workingTitle: 'HWaW Edition — рабочее название мода, не окончательное.',
      disclaimer: 'Мод не связан с Electronic Arts и PopCap и не одобрен ими.',
      creatorDisclaimer: 'Мод не связан с ютубером How, What And Why и не разрабатывается им.',
      playtesting: 'За плейтест мода.', streamReaction: 'За реакцию на некоторых зомби на стриме.',
      thanksPageTitle: 'Отдельная благодарность — HWaW Edition', megabytes: 'МБ'
    },
    en: {
      downloads: 'Downloads', thanks: 'Special thanks', report: 'Report a bug',
      navigation: 'Site navigation', language: 'Site language', latestRelease: 'Latest release',
      latestStatus: 'Latest version', olderVersions: 'Previous versions', outdated: 'Outdated',
      archived: '{count} archived', downloadMod: 'Download mod', downloadVersion: 'Download {version}',
      downloadLauncher: 'Download launcher', close: 'Close', standard: 'Standard · ZIP',
      portable: 'Portable · EXE', unavailable: 'Portable version is not available yet',
      downloadHint: 'Extract the ZIP before playing. The portable EXE runs as a single file; saves and settings are stored beside it. The EXE requires .NET Framework 4.7.2 or later.',
      workingTitle: 'HWaW Edition is the mod’s working title, not its final name.',
      disclaimer: 'This mod is not affiliated with or endorsed by Electronic Arts or PopCap.',
      creatorDisclaimer: 'This mod is not affiliated with or developed by the YouTuber How, What And Why.',
      playtesting: 'For playtesting the mod.', streamReaction: 'For reacting to some of the zombies on stream.',
      thanksPageTitle: 'Special thanks — HWaW Edition', megabytes: 'MB'
    }
  };
  const storageKey = 'hwaw-language';
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const browserLanguage = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  let language = saved === 'ru' || saved === 'en' ? saved : (/^ru(?:-|$)/i.test(browserLanguage) ? 'ru' : 'en');
  const text = (key, values = {}) => (messages[language][key] || key).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
  const apply = () => {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = text(element.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => { element.setAttribute('aria-label', text(element.dataset.i18nAriaLabel)); });
    document.querySelectorAll('[data-language]').forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.language === language)); });
    document.querySelectorAll('[data-date]').forEach(element => {
      const date = new Date(element.dataset.date + 'T12:00:00Z');
      if (Number.isNaN(date.getTime())) return;
      const options = element.dataset.dateStyle === 'long'
        ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
        : { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' };
      element.textContent = new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : 'en-GB', options).format(date);
    });
    document.querySelectorAll('[data-megabytes]').forEach(element => {
      element.textContent = new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Number(element.dataset.megabytes)) + ' ' + text('megabytes');
    });
    document.querySelectorAll('[data-archive-count]').forEach(element => { element.textContent = text('archived', { count: element.dataset.archiveCount }); });
    document.dispatchEvent(new CustomEvent('hwaw-language-change', { detail: { language } }));
  };
  const setLanguage = value => {
    if (value !== 'ru' && value !== 'en') return;
    language = value;
    try { localStorage.setItem(storageKey, value); } catch {}
    apply();
  };
  window.HWaWLanguage = { get language() { return language; }, text, setLanguage };
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  apply();
})();
