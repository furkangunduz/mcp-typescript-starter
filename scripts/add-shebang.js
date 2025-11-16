#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs';

const filePath = 'dist/index.js';
const content = readFileSync(filePath, 'utf8');

if (!content.startsWith('#!/usr/bin/env node')) {
  writeFileSync(filePath, '#!/usr/bin/env node\n' + content);
  console.log('✓ Shebang added to dist/index.js');
}

