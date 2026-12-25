import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
let text = readFileSync('/input/' + file, 'utf8');
if (text && !text.endsWith('\n')) text += '\n';
const output = text.split('\n').map((line) => Array.from(line).reverse().join('')).join('\n');
writeFileSync('/output/' + file.replace('.in', '.out'), output);
