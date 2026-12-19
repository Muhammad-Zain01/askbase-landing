import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {test} from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const root = 'src/content/docs/docs/';
const pages = readdirSync(new URL('../' + root, import.meta.url), {recursive: true})
  .filter(path => /\.mdx?$/.test(path));

test('internal guide links, including entry points from the landing page, have a destination', () => {
  const routes = new Set(pages.map(path => {
    const slug = path.replace(/\.mdx?$/, '');
    return slug === 'index' ? '/docs/' : '/docs/' + slug + '/';
  }));
  const components = readdirSync(new URL('../src/components/', import.meta.url), {recursive: true})
    .filter(path => path.endsWith('.astro'));
  for (const file of [...pages.map(path => root + path), ...components.map(path => 'src/components/' + path)]) {
    for (const [, path] of read(file).matchAll(/(?:href(?:=|: )["']|\]\()(\/docs\/[a-z0-9/-]*)/g)) {
      assert.ok(routes.has(path), file + ' links to ' + path);
    }
  }
});

test('the quickstart quotes the policy readers download', () => {
  const guide = read(root + 'quickstart.mdx');
  const [, sample] = guide.match(/href="(\/examples\/[^"]+)" download/);
  assert.ok(guide.includes('> ' + read('public' + sample).trim()));
});

test('the compatible client example uses the channel key and a single text message', () => {
  const example = read(root + 'api/openai.md').split('```bash')[1].split('```')[0];
  assert.ok(example.includes('https://askbase.example.com/v1/chat/completions'));
  assert.ok(example.includes('Authorization: Bearer $ASKBASE_API_KEY'));
  const body = JSON.parse(example.match(/-d '(.+)'/)[1]);
  assert.equal(body.model, 'askbase');
  assert.equal(body.messages.length, 1);
  assert.equal(body.messages[0].role, 'user');
  assert.equal(typeof body.messages[0].content, 'string');
});
