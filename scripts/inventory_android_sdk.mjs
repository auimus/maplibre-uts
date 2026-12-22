/**
 * Generate inventory from the actual SDK's classes.jar, not from guessed documentation.
 * Usage: node scripts/inventory_android_sdk.mjs <classes.jar> [output.md]
 * Requires JDK jar and javap on PATH (or set JAVA_HOME).
 */
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
const [jarArg, out = 'docs/android-sdk-api-inventory.md'] = process.argv.slice(2);
if (!jarArg) throw Error('Expected extracted MapLibre Android classes.jar');
const jar = resolve(jarArg);
const bin = name => process.env.JAVA_HOME ? join(process.env.JAVA_HOME, 'bin', name + (process.platform === 'win32' ? '.exe' : '')) : name;
function run(program, args) {
  const result = spawnSync(bin(program), args, { encoding: 'utf8', maxBuffer: 80 * 1024 * 1024 });
  if (result.error || result.status !== 0) throw Error(result.error?.message || result.stderr);
  return result.stdout;
}
const roots = /^(org\/maplibre\/android\/(?:maps|camera|geometry|style|location|offline|annotations|snapshotter|storage|net|http)\/|org\/maplibre\/android\/MapLibre(?:\$|\.))/;
const names = run('jar', ['tf', jar]).split(/\r?\n/)
  .filter(x => roots.test(x) && x.endsWith('.class') && !/\$(?:\d|WhenMappings|DefaultImpls)|\/R(?:\$|\.)/.test(x))
  .map(x => x.slice(0,-6).replace(/\//g,'.')).sort();
const entries = [];
for (let i=0; i<names.length; i+=35) {
  const output = run('javap', ['-public','-classpath',jar,...names.slice(i,i+35)]);
  let current;
  for (const line of output.split(/\r?\n/)) {
    const m = /^public\s+(?:(?:final|abstract|static|sealed|non-sealed)\s+)*(?:class|interface|enum)\s+([\w.$]+)/.exec(line);
    if (m) { current = {name:m[1], methods:[]}; entries.push(current); continue; }
    if (/^}/.test(line)) {current=undefined; continue;}
    if (current && /^\s+public\s+.*\(.*\).*;$/.test(line) && !/\$(?:default|annotations)\(/.test(line)) current.methods.push(line.trim());
  }
}
const total = entries.reduce((n,e) => n+e.methods.length,0);
const header = [
  '# Android Native SDK API inventory (13.6.1 OpenGL ES)',
  '',
  'Generated from the pinned MapLibre SDK classes.jar with JDK javap -public.',
  'Scope: MapLibre entry point, map/camera/geometry/style/location/offline/annotations/snapshotter/storage/net/http packages. Includes constructors, overloads and publicly declared JVM signatures; some JVM-public classes are SDK implementation details, not a supported application API. Inherited members are listed on their declaring types. Does not make every JVM method a safe cross-platform JavaScript API.',
  '',
  'Classes: **'+entries.length+'**; declared public signatures: **'+total+'**.',
  '',
  'For the supported JSON facade and native UTS escape hatch, see [Android usage](android-usage.md) and [coverage plan](android-sdk-coverage.md).',
  ''
];
const sections = entries.map(e => ['## '+e.name, '', '~~~java', ...e.methods, '~~~',''].join('\n'));
writeFileSync(resolve(out), [...header,...sections].join('\n'), 'utf8');
console.log('Inventory: '+entries.length+' classes, '+total+' public signatures');
