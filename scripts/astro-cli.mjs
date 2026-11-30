#!/usr/bin/env node
import { spawn } from 'node:child_process';
import path from 'node:path';

process.env.ASTRO_TELEMETRY_DISABLED = '1';

const astroBin = path.join(process.cwd(), 'node_modules', 'astro', 'astro.js');
const child = spawn(process.execPath, [astroBin, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: process.env,
});

child.on('exit', (code) => process.exit(code ?? 0));
