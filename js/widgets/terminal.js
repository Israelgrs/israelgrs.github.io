import { t } from '../i18n.js';
import { reducedMotion } from '../dom.js';
import { terminal, terminalDone } from '../data/fragments.js';

export function mountTerminal(el) {
  const lines = [...terminal.map((l, i) => (i ? `✓ ${t(l)}` : t(l))), `✓ ${t(terminalDone)}`];
  const addLine = (i, text) => {
    const row = document.createElement('div');
    if (i === lines.length - 1) row.className = 'ok';
    row.textContent = text;
    el.append(row);
    return row;
  };
  if (reducedMotion()) {
    lines.forEach((l, i) => addLine(i, l));
    return () => {};
  }

  let timer = null;
  let started = false;
  const caret = document.createElement('span');
  caret.className = 'caret';

  function type(line, char, row) {
    if (line === lines.length) return;
    row ??= addLine(line, '');
    row.textContent = lines[line].slice(0, char);
    row.append(caret);
    if (char < lines[line].length) timer = setTimeout(type, 22, line, char + 1, row);
    else timer = setTimeout(type, 420, line + 1, 0, null);
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || started) return;
    started = true;
    type(0, 0, null);
  });
  observer.observe(el);
  return () => { clearTimeout(timer); observer.disconnect(); };
}
