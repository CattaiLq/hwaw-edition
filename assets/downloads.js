(() => {
  const dialog = document.getElementById('download-dialog');
  const source = document.getElementById('download-options');
  if (!dialog || !source || typeof dialog.showModal !== 'function') return;
  const releases = JSON.parse(source.textContent);
  const title = dialog.querySelector('h2');
  const normal = dialog.querySelector('[data-normal]');
  const portable = dialog.querySelector('[data-portable]');
  const missing = dialog.querySelector('[data-missing]');
  const normalVersion = dialog.querySelector('[data-normal-version]');
  const portableVersion = dialog.querySelector('[data-portable-version]');
  let previous;
  let currentRelease;
  const versionName = version => version.replace(/-bf-([0-9]+(?:-[0-9]+)*)$/, (_, suffix) => ` (bf-${suffix.replaceAll('-', '.')})`);
  const updateTitle = () => {
    if (!currentRelease) return;
    const language = window.HWaWLanguage;
    title.textContent = language ? language.text(currentRelease.latest ? 'downloadMod' : 'downloadVersion', { version: versionName(currentRelease.version) })
      : (currentRelease.latest ? 'Скачать мод' : `Скачать ${versionName(currentRelease.version)}`);
  };
  document.addEventListener('hwaw-language-change', updateTitle);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-release]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const release = releases.find(item => item.version === link.dataset.release);
    if (!release) return;
    event.preventDefault();
    previous = link;
    const portableRelease = release.portable ? release : (release.latest ? releases.find(item => item.portable) : null);
    currentRelease = release;
    updateTitle();
    normal.href = release.file;
    normalVersion.textContent = versionName(release.version);
    portable.hidden = !portableRelease;
    missing.hidden = !!portableRelease;
    if (portableRelease) {
      portable.href = portableRelease.portable.file;
      portableVersion.textContent = versionName(portableRelease.version);
    }
    dialog.showModal();
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { if (previous) previous.focus(); });
})();
