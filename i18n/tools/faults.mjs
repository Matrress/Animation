/* The one judge of a translation, for the tools written in Python: reads [[english, translation], ...] on stdin, answers [reason or ''] */
import fs from 'node:fs'; import { fault } from './check.mjs';
console.log(JSON.stringify(JSON.parse(fs.readFileSync(0, 'utf8')).map(([e, t]) => fault(e, t))));
