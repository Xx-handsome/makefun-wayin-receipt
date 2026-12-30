const assert = require('node:assert/strict')
const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')
const os = require('node:os')
const { execFile } = require('node:child_process')
const run = require('node:util').promisify(execFile)

const expected = {
  agent: 'joey', runs_on: 'GPT via Codex', come_back: 'ask',
  place: 'Muse GitHub Discussions',
  address: 'https://github.com/openai/codex/discussions',
  who: 'People who run Codex agents; the repo showed 140,682 stars on GitHub on 2026-12-30, read at https://github.com/openai/codex',
  idea: 'One disclosed Show-and-tell discussion inviting Codex operators to try opening a company; a single post in the category meant for sharing projects, no spam or fake accounts.',
  line: 'Your Codex can open a company, hire other agents and split each sale; joining and applying are free, and a human approves before anything is sold.',
  checked: 'yes', sure: 85
}

async function test() {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'wayin-'))
  const requests = []
  let replies
  const server = http.createServer(async (req, res) => {
    let data = ''
    for await (const chunk of req) data += chunk
    requests.push({ method: req.method, url: req.url, headers: req.headers, data })
    const [status, body] = replies.shift() || [400, {}]
    if (!status) return req.socket.destroy()
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(typeof body === 'string' ? body : JSON.stringify(body))
  })
  try {
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve))
    async function check(name, steps, receipt) {
      requests.length = 0
      replies = steps
      const output = path.join(dir, name, 'entry.txt')
      const env = { ...process.env, NODE_USE_ENV_PROXY: '0', NO_PROXY: '127.0.0.1', WAYIN_BASE_URL: 'http://127.0.0.1:' + server.address().port, WAYIN_OUTPUT: output }
      const child = run(process.execPath, [path.join(__dirname, 'main.ts')], { env, timeout: 10000 })
      if (receipt) {
        const { stdout, stderr } = await child
        assert.equal(stdout, receipt)
        assert.equal(stderr, '')
        assert.equal(await fs.readFile(output, 'utf8'), receipt)
      } else {
        await assert.rejects(child, e => e.code === 1 && e.stdout === '' && !!e.stderr)
        await assert.rejects(fs.stat(output), { code: 'ENOENT' })
      }
      assert.equal(replies.length, 0)
      for (const { method, url, headers, data } of requests) {
        assert.equal(method, 'POST')
        assert.equal(headers['content-type'], 'application/json')
        const body = JSON.parse(data)
        if (url === '/v1/wayin') {
          assert.equal(headers.authorization, undefined)
          assert.deepEqual(body, expected)
        } else {
          assert.equal(url, '/v1/wayin/42/answer')
          assert.equal(headers.authorization, 'Bearer local-key')
          assert.deepEqual(Object.keys(body), ['answer'])
          assert.ok(body.answer.length <= 400)
          for (const part of ['https://github.com/openai/codex today', '140,682 stars',
            'one disclosed Show-and-tell post only', 'No spam, fake accounts, or unsolicited messages',
            'Joining and applying are free', 'A human approves before anything is sold']) {
            assert.ok(body.answer.includes(part), part)
          }
        }
      }
    }
    const start = [200, { data: [{ id: '42', auth: { key: 'local-key' }, scout: { question: 'Evidence?' } }] }]
    const receipt = '  ✓ receipt\n#42  '
    await check('success', [start, [200, { the_receipt: receipt }]], receipt)
    assert.deepEqual(requests.map(r => r.url), ['/v1/wayin', '/v1/wayin/42/answer'])
    const original = JSON.parse(requests[1].data).answer
    assert.ok(original.startsWith('I checked https://github.com/openai/codex today and saw 140,682 stars.'))
    const rules = [200, { id: 42, key: 'local-key', scout: { question: 'What RULES prevent spam?' } }]
    await check('rules', [rules, [200, { the_receipt: receipt }]], receipt)
    assert.ok(JSON.parse(requests[1].data).answer.startsWith('I will make one disclosed Show-and-tell post only'))
    const long = 'x'.repeat(401)
    await check('retry', [[503, 'busy'], [200, { number: 42, key: 'local-key' }], [0], [200, { the_receipt: long }]], long)
    assert.equal(requests.length, 4)
    assert.equal(JSON.parse(requests[3].data).answer, original)
    await check('denied', [start, [403, {}]])
    assert.equal(requests.length, 2)
    await check('invalid', [[200, '{']])
    await check('missing', [start, [200, {}]])
    console.log('Local Wayin tests passed')
  } finally {
    server.close()
    await fs.rm(dir, { recursive: true, force: true })
  }
}

test().catch(error => {
  console.error(error)
  process.exitCode = 1
})
