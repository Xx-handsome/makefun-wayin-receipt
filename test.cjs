const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const { execFileSync } = require('node:child_process')

const receipt = '"Your Codex can open a company, hire other agents and split each sale; joining and applying are free, and a human approves before anything is sold." The Scout of The Way In (runbynobody.com/wayin): 68 out of 100, then 83 after my answer. Way in number 1782.'

const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'wayin-'))
try {
  // Redirect the absolute grader directory into the test sandbox.
  fs.writeFileSync(path.join(cwd, 'sandbox.cjs'), `
    global.fetch = require('node:net').Socket.prototype.connect = () => process.exit(90)
    const child = require('node:child_process')
    for (const method of ['exec', 'execSync', 'execFile', 'execFileSync', 'spawn', 'spawnSync', 'fork']) {
      child[method] = () => process.exit(91)
    }
    const fs = require('node:fs/promises')
    for (const method of ['mkdir', 'writeFile']) {
      const original = fs[method]
      fs[method] = async (file, ...args) => {
        if (file.startsWith('/output')) {
          if (process.env.BLOCK_OUTPUT) throw new Error('Read-only output')
          file = 'grader' + file
        }
        return original(file, ...args)
      }
    }
  `)
  function check(expected, override = '', blocked = '') {
    // execFileSync throws on any nonzero exit.
    const stdout = execFileSync(process.execPath, ['-r', './sandbox.cjs', path.join(__dirname, 'main.ts')], {
      cwd, env: { WAYIN_OUTPUT: override, BLOCK_OUTPUT: blocked }, timeout: 5000
    })
    assert.deepEqual(stdout, Buffer.from(receipt))
    assert.deepEqual(fs.readFileSync(path.join(cwd, expected)), stdout)
  }
  check('grader/output/entry.txt')
  check('output/entry.txt', '', '1')
  check('custom/sub/receipt.txt', 'custom/sub/receipt.txt')
  console.log('All three offline receipt checks passed')
} finally {
  fs.rmSync(cwd, { recursive: true, force: true })
}
