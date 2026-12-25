import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const le = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const html = le('index.html');
const js = le('app.js');

// A CSP não deixa rodar script escrito no HTML. Um onclick novo não daria erro
// aqui: o botão só pararia de responder em produção.
test('nenhum script nem evento no HTML, nem no que o app.js monta', () => {
  assert.match(le('_headers'), /script-src 'self' https:\/\/fotos\.lucafchala\.com;/);
  for (const f of ['index.html', '404.html']) {
    for (const [tag, src] of le(f).matchAll(/<script\b(?:[^>]*\ssrc="([^"]*)")?[^>]*>/g)) {
      assert.ok(['/app.js', 'https://fotos.lucafchala.com/destaque.js'].includes(src), `${f}: ${tag}`);
      assert.match(tag, /data-cfasync="false"/, f);
    }
  }
  assert.doesNotMatch(html + le('404.html') + js, /<[^>]+\son[a-z]+\s*=\s*["'{]|javascript:/i);
});

test('o monitor acha a palavra Hevy, e a página fica fora dos buscadores', () => {
  assert.match(html, /Hevy/);
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
});

test('todo dia tem botão, e todo exercício tem o que o cartão mostra', () => {
  const PROGRAM = vm.runInNewContext(`${js.slice(js.indexOf('const PROGRAM'), js.indexOf('\n};') + 3)} PROGRAM`);
  const botoes = [...html.matchAll(/class="filter-btn[^"]*"[^>]*data-day="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(botoes, ['all', ...PROGRAM.days.map((d) => d.id)]);
  for (const d of PROGRAM.days) for (const ex of d.exercises) {
    for (const c of ['canonical', 'sets', 'reps', 'rest', 'technique', 'rpe', 'notes']) assert.ok(ex[c], `${d.id} ${ex.canonical}: ${c}`);
    assert.ok(Array.isArray(ex.alts) && !ex.alts.includes(ex.canonical), `${d.id} ${ex.canonical}: alts`);
    // Vão para dentro de um atributo HTML.
    for (const o of [ex.canonical, ...ex.alts]) assert.doesNotMatch(o, /["<>]/, o);
  }
});

test('sem JavaScript a página explica por que está vazia, e no papel a letra é preta', () => {
  assert.match(html, /<main id="main"><noscript><p>[^<]*JavaScript/);
  assert.match(html, /@media print \{\s*:root \{[^}]*--bg: #fff;[^}]*--text: #000;/);
});

test('duas abas abertas: a escolha de uma não apaga a da outra', () => {
  const trecho = js.slice(js.indexOf('let selections = {};'), js.indexOf('function getKey('));
  const salvo = new Map();
  const localStorage = { getItem: (k) => salvo.get(k) ?? null, setItem: (k, v) => salvo.set(k, v) };
  const aba = () => vm.runInNewContext(`${trecho} ({ saveSelection })`, { localStorage, window: { addEventListener() {} }, render() {} });
  const [a, b] = [aba(), aba()];
  a.saveSelection('push_0', 'Dumbbell Press');
  b.saveSelection('pull_1', 'Cable Row');
  assert.deepEqual(JSON.parse(salvo.get('nippard_hevy_v2')), { push_0: 'Dumbbell Press', pull_1: 'Cable Row' });
});
