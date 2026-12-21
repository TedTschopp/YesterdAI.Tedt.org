import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../../_includes/analytics-init.js', import.meta.url), 'utf8');
function visit(idleSupported = true) {
  const events = new Map(), scripts = [], tasks = [];
  const attributes = [
    {name: 'src', value: 'https://tedt.org/assets/analytics/v1/analytics.js'},
    {name: 'data-privacy', value: 'standard'}, {name: 'defer', value: ''}
  ];
  const slot = {
    content: {querySelector: () => ({attributes})},
    replaceWith: script => scripts.push(script)
  };
  const window = {
    addEventListener: (key, fn) => events.set(key, fn),
    removeEventListener: key => events.delete(key),
    setTimeout: (fn, delay) => {
      assert.equal(delay, 2500);
      tasks.push(fn);
    }
  };
  if (idleSupported) window.requestIdleCallback = fn => tasks.push(fn);
  const document = {
    getElementById: id => id === 'publication-analytics' ? slot : null,
    createElement: () => ({setAttribute(name, value) {this[name] = value;}})
  };
  vm.runInNewContext(source, {window, document});
  return {scripts, emit: key => events.get(key)?.(), flush: () => tasks.splice(0).forEach(fn => fn())};
}
for (const idle of [true, false]) {
  test('an untouched visit loads the shared runtime once, idle API ' + idle, () => {
    const page = visit(idle);
    page.emit('load');
    assert.equal(page.scripts.length, 0);
    page.flush();
    if (idle) {
      assert.equal(page.scripts.length, 0);
      page.flush();
    }
    assert.equal(page.scripts.length, 1);
    assert.equal(page.scripts[0].src, 'https://tedt.org/assets/analytics/v1/analytics.js');
    assert.equal(page.scripts[0]['data-privacy'], 'standard');
    assert.equal(page.scripts[0].defer, '');
  });
}
test('early interaction and navigation do not double-load analytics', () => {
  for (const event of ['pointerdown', 'scroll', 'keydown', 'pagehide']) {
    const page = visit();
    page.emit('load');
    page.emit(event);
    assert.equal(page.scripts.length, 1);
    page.emit('scroll');
    page.flush();
    assert.equal(page.scripts.length, 1);
  }
});
test('interaction during the idle wait takes priority and runs only once', () => {
  const page = visit();
  page.emit('load');
  page.flush();
  page.emit('keydown');
  assert.equal(page.scripts.length, 1);
  page.flush();
  assert.equal(page.scripts.length, 1);
});
