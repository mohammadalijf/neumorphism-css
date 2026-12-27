// Demo page only. The library itself needs no JavaScript.
(function () {
  'use strict';

  const root = document.documentElement;
  const darkMode = document.getElementById('darkMode');
  const customClay = document.getElementById('customClay');
  const customAccent = document.getElementById('customAccent');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('neo-demo')) || {}; } catch {}

  function save(changes) {
    Object.assign(saved, changes); // undefined values are dropped by JSON
    try { localStorage.setItem('neo-demo', JSON.stringify(saved)); } catch {}
    render();
  }

  function setData(name, value) {
    if (value) root.dataset[name] = value;
    else delete root.dataset[name];
  }

  function setToken(name, value) {
    if (value) root.style.setProperty(name, value);
    else root.style.removeProperty(name);
  }

  function render() {
    root.dataset.theme = saved.theme || (systemDark.matches ? 'dark' : 'light');
    setData('clay', saved.clay);
    setData('accent', saved.accent);
    setToken('--neo-bg', saved.bg);
    setToken('--neo-primary', saved.primary);

    darkMode.checked = root.dataset.theme === 'dark';
    for (const radio of document.querySelectorAll('[name="clay"]')) {
      radio.checked = !saved.bg && radio.value === (saved.clay || 'mist');
    }
    for (const radio of document.querySelectorAll('[name="accent"]')) {
      radio.checked = !saved.primary && radio.value === (saved.accent || 'indigo');
    }
    customClay.classList.toggle('is-active', Boolean(saved.bg));
    customAccent.classList.toggle('is-active', Boolean(saved.primary));
    if (saved.bg) customClay.value = saved.bg;
    if (saved.primary) customAccent.value = saved.primary;
  }

  // Store a theme only when it differs from the system, so that switching
  // back resumes following it.
  function themeChoice(theme) {
    return theme === (systemDark.matches ? 'dark' : 'light') ? undefined : theme;
  }

  function isDark(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return 0.299 * r + 0.587 * g + 0.114 * b < 128;
  }

  document.addEventListener('change', ({ target }) => {
    if (target.name === 'clay') save({ clay: target.value, bg: undefined });
    if (target.name === 'accent') save({ accent: target.value, primary: undefined });
  });

  // A custom clay belongs to one theme, so changing theme lets go of it.
  darkMode.addEventListener('change', () => {
    save({ theme: themeChoice(darkMode.checked ? 'dark' : 'light'), bg: undefined });
  });

  // A custom clay picks the light or dark preset that suits it, explicitly:
  // it must not flip when the system does.
  customClay.addEventListener('input', () => {
    save({ bg: customClay.value, clay: undefined, theme: isDark(customClay.value) ? 'dark' : 'light' });
  });
  customAccent.addEventListener('input', () => {
    save({ primary: customAccent.value, accent: undefined });
  });

  systemDark.addEventListener('change', render);
  render();

  // Fill each slider's groove up to its knob.
  document.addEventListener('input', ({ target }) => {
    if (target.matches('.neo-slider')) target.style.setProperty('--neo-value', target.value);
  });

  // Indeterminate can only be set from script.
  for (const box of document.querySelectorAll('[data-indeterminate]')) box.indeterminate = true;
})();
