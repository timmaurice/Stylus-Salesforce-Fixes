/**
 * Verifies that the built style.user.css survives the *second* compile that the Stylus
 * extension performs in the browser.
 *
 * The local `npm run build` only flattens nesting; @var identifiers are deliberately left
 * unresolved for Stylus to substitute and compile again at install time. A build can
 * therefore succeed while the shipped file is broken for every user, so this script
 * reproduces stage 2: it reads the @var declarations out of the metadata block, prepends
 * them as stylus assignments exactly as Stylus does, and compiles.
 */
const fs = require('fs');
const path = require('path');
const stylus = require('stylus');

const FILE = path.join(__dirname, '..', 'style.user.css');
const source = fs.readFileSync(FILE, 'utf8');

const META = /\/\*\s*==UserStyle==([\s\S]*?)==\/UserStyle==\s*\*\//;
const metaMatch = source.match(META);
if (!metaMatch) {
  console.error('FAIL: no ==UserStyle== metadata block found in style.user.css');
  process.exit(1);
}
const body = source.replace(META, '');

// @var <type> <name> "<label>" <default>
const vars = [];
for (const line of metaMatch[1].split('\n')) {
  const m = line.match(/^@var\s+(\S+)\s+(\S+)\s+"([^"]*)"\s+(.+?)\s*$/);
  if (m) vars.push({ type: m[1], name: m[2], default: m[4] });
}
if (!vars.length) {
  console.error('FAIL: metadata block declares no @var');
  process.exit(1);
}

// Derived vars assigned in the shipped file itself (e.g. color-primary-light) must also
// be consumed by stage 2 rather than leaking through as literal text.
const derived = [...body.matchAll(/^([A-Za-z][\w-]*)\s*=\s*.+$/gm)].map((m) => m[1]);
const allNames = [...new Set([...vars.map((v) => v.name), ...derived])];

// The extension parses the metadata block itself, before the preprocessor runs, so an
// @var color default has to be a literal colour — a function call there is never evaluated
// and the whole style fails to install with "is not a color".
const LITERAL_COLOR = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([^)]*\)|[a-z]+)$/i;
let metaBad = false;
for (const v of vars) {
  if (v.type === 'color' && !LITERAL_COLOR.test(v.default)) {
    console.error(`FAIL: @var color ${v.name} default "${v.default}" is not a literal colour.`);
    console.error("      Stylus rejects this at install time. Derive it in the body via s('...') instead.");
    metaBad = true;
  }
  if (v.type === 'checkbox' && !/^[01]$/.test(v.default)) {
    console.error(`FAIL: @var checkbox ${v.name} default "${v.default}" must be 0 or 1.`);
    metaBad = true;
  }
}
if (metaBad) process.exit(1);

// Stylus injects text values raw, not quoted:
// `@var text myFontSize "..." 14px` becomes `myFontSize = 14px`.
const inject = (v, override) => {
  const raw = override !== undefined ? override : v.default;
  return `${v.name} = ${v.type === 'text' ? String(raw).replace(/^"|"$/g, '') : raw}`;
};

const render = (code) =>
  new Promise((resolve, reject) =>
    stylus.render(code, { filename: 'style.user.css' }, (err, css) => (err ? reject(err) : resolve(css))),
  );

const scenarios = [
  {
    name: 'defaults, monospace on',
    overrides: { 'apply-monospace-styles': 1 },
    expect: [
      'domain("my.salesforce-setup.com")',
      // Single line breaks in validation rules
      'tbody:has(#Active_chkbox) .data2Col br',
      // No empty lines in list tables
      '.data2Col:not(:has(.dataCell))',
    ],
  },
  {
    // A non-default color proves nothing baked the default in at build time, which is the
    // failure mode that silently removes the user's colour option.
    name: 'non-default color, monospace off',
    overrides: { 'color-primary': '#3366FF', 'apply-monospace-styles': 0 },
    expect: ['@-moz-document'],
    reject: ['.data2Col', 'babc16'],
  },
];

(async () => {
  let failed = false;
  for (const s of scenarios) {
    const preamble = vars.map((v) => inject(v, s.overrides[v.name])).join('\n');
    let css;
    try {
      css = await render(`${preamble}\n${body}`);
    } catch (err) {
      console.error(`FAIL [${s.name}]: stage-2 compile threw`);
      console.error(
        String(err.message || err)
          .split('\n')
          .slice(0, 8)
          .join('\n'),
      );
      failed = true;
      continue;
    }

    const leaked = allNames.filter((n) => new RegExp(`\\b${n}\\b`).test(css));
    if (leaked.length) {
      console.error(`FAIL [${s.name}]: unresolved identifier(s) in output: ${leaked.join(', ')}`);
      failed = true;
    }
    for (const needle of s.expect || []) {
      if (!css.includes(needle)) {
        console.error(`FAIL [${s.name}]: expected output to contain ${needle}`);
        failed = true;
      }
    }
    for (const needle of s.reject || []) {
      if (css.toLowerCase().includes(needle.toLowerCase())) {
        console.error(`FAIL [${s.name}]: output must not contain ${needle}`);
        failed = true;
      }
    }
    if (!failed) console.log(`ok   [${s.name}] compiled, ${css.split('\n').length} lines`);
  }

  if (failed) {
    console.error('\nstyle.user.css is not correct for the Stylus extension. Run npm run build and re-check.');
    process.exit(1);
  }
  console.log(`\nAll scenarios passed (${allNames.length} variables checked: ${allNames.join(', ')}).`);
})();
