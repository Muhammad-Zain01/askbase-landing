import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';

const api = new URL('../src/content/docs/docs/api/', import.meta.url);

for (const page of ['responses', 'feedback', 'public']) {
  const source = readFileSync(new URL(page + '.mdx', api), 'utf8');
  const sections = source.split(/^## /m);
  const examples = sections.filter(section => section.includes('<Tabs '));

  test(page + ' examples match the endpoint, credentials and response format', () => {
    assert.equal(examples.length, page === 'public' ? 3 : 1);
    for (const section of examples) {
      const [, method, path] = section.match(/^(GET|POST) (\/api\/v1\/\S+)/m);
      const snippets = [...section.matchAll(/^```(bash|js|python)\n([\s\S]*?)^```/gm)];
      assert.deepEqual(snippets.map(match => match[1]), ['bash', 'js', 'python']);
      for (const [, language, code] of snippets) {
        const url = code.match(/https:\/\/askbase\.example\.com(\/api\/v1\/[^'"]+)/)?.[1];
        assert.equal(url?.replace('CHANNEL_ID', '{channel_id}').replace(/[0-9a-f]{32}/, '{exchange_id}'), path);
        if (page === 'public') {
          assert.doesNotMatch(code, /Authorization|ASKBASE_API_KEY/);
        } else {
          assert.match(code, /Authorization/);
          assert.ok(code.includes({bash: '$ASKBASE_API_KEY', js: 'process.env.ASKBASE_API_KEY', python: "os.environ['ASKBASE_API_KEY']"}[language]));
        }
        if (method === 'GET') assert.doesNotMatch(code, /body:|json=|-d /);
        if (path.endsWith('/feedback')) {
          assert.match(code, /value/);
          assert.doesNotMatch(code, /response\.json\(/);
        }
        if (path.endsWith('/chat')) {
          assert.ok(code.includes({bash: 'curl -N', js: 'response.body', python: 'iter_lines'}[language]));
          assert.doesNotMatch(code, /response\.json\(/);
          if (language !== 'bash') {
            for (const event of ['run.completed', 'run.failed', 'run.cancelled']) assert.ok(code.includes(event));
          }
        }
      }
    }
  });
}
