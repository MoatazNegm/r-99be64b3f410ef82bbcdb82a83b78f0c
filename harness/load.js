// Runs the extracted regions with made-up data: the save error branch, and both banners as a plain element tree.
// An element is { tag, props, children }; text is a string. See contracts/stubs.md. Needs Node 22.13 or newer.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { stripTypeScriptTypes } from 'module';
import { rewrite } from './jsx.js';
const root = process.env.TREE || path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = 'components/OrderManagement.tsx';
export const region = (name) => {
  const l = fs.readFileSync(path.join(root, FILE), 'utf8').replace(/\r\n/g, '\n').split('\n');
  const a = l.indexOf(`//==== region ${name} ====`), b = l.indexOf(`//==== end ${name} ====`);
  if (a < 0 || b < 0) throw new Error('region not found: ' + name);
  return l.slice(a + 1, b).join('\n');
};
const Fragment = Symbol('Fragment');
const flat = (x) => Array.isArray(x) ? x.flatMap(flat) : (x === null || x === undefined || x === '' || typeof x === 'boolean') ? [] : [typeof x === 'number' ? String(x) : x];
const h = (type, props, ...kids) => {
  const children = flat(kids.length ? kids : props.children);
  if (typeof type === 'function') return type({ ...props, children });
  if (type === Fragment) return children;
  return { tag: type, props, children };
};
const React = { createElement: (t, p, ...k) => h(t, p || {}, ...k), Fragment };
const compile = (params, body, isAsync) => {
  const src = `${isAsync ? 'async ' : ''}function __run() {\n${body}\n}`;
  const js = stripTypeScriptTypes(rewrite(src));
  return new Function(...params, `${js}\nreturn __run();`);
};

// Runs the catch body with the error `err`; returns what was set as the message (last call) and the reload count.
export async function saveError(err) {
  let message = null, reloads = 0;
  const setMessage = (v) => { message = typeof v === 'function' ? v(message) : v; };
  const run = compile(['h', 'Fragment', 'React', 'useState', 'err', 'fetchData'],
    `return (async () => {\n${region('r01-message-state')}\n${region('r02-save-error')}\n})();`);
  await run(h, Fragment, React, () => [message, setMessage], err, async () => { reloads++; });
  return { message, reloads };
}

// The two banners for a given message: { form, second }, each an element or null.
export function banners(message) {
  const one = (name) => {
    const block = region(name).trim().replace(/^\{/, '').replace(/\}$/, '');
    const run = compile(['h', 'Fragment', 'React', 'useState'], `${region('r01-message-state')}\nreturn (${block});`);
    const out = flat([run(h, Fragment, React, () => [message, () => {}])]);
    return out[0] || null;
  };
  return { form: one('r03-form-banner'), second: one('r04-second-banner') };
}

export const textOf = (node) => typeof node === 'string' ? node : node ? node.children.map(textOf).join('') : '';
// every element of the tree with its parent: [{ node, parent }]
export const elements = (node, parent = null) => !node || typeof node === 'string' ? []
  : [{ node, parent }, ...node.children.flatMap(c => elements(c, node))];
