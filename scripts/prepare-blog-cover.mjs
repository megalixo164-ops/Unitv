import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function usage() {
  console.error(
    'Uso: node scripts/prepare-blog-cover.mjs <caminho-da-imagem> <slug-do-artigo>'
  );
  process.exit(1);
}

const [, , rawSource, rawSlug] = process.argv;
if (!rawSource || !rawSlug) usage();

const slug = rawSlug.trim().replace(/^\/+|\/+$/g, '');
if (!slug || slug.includes('/')) {
  console.error('[blog-cover] Slug inválido:', rawSlug);
  process.exit(1);
}

const sourcePath = path.isAbsolute(rawSource)
  ? rawSource
  : path.resolve(ROOT_DIR, rawSource);

if (!fs.existsSync(sourcePath)) {
  console.error('[blog-cover] Arquivo não encontrado:', sourcePath);
  process.exit(1);
}

const probe = execFileSync(
  'ffprobe',
  [
    '-v',
    'error',
    '-select_streams',
    'v:0',
    '-show_entries',
    'stream=width,height',
    '-of',
    'csv=p=0',
    sourcePath,
  ],
  { encoding: 'utf8' }
).trim();

const [nativeW, nativeH] = probe.split(',').map((n) => Number(n));
if (!nativeW || !nativeH) {
  console.error('[blog-cover] Não foi possível ler dimensões de:', sourcePath);
  process.exit(1);
}

const outDir = path.join(ROOT_DIR, 'public', 'assets', 'blog');
fs.mkdirSync(outDir, { recursive: true });

const target480W = 480;
const target480H = Math.max(2, Math.round((480 * nativeH) / nativeW / 2) * 2);
const target960W = Math.min(960, nativeW);
const target960H = Math.max(
  2,
  Math.round((target960W * nativeH) / nativeW / 2) * 2
);

const out480 = path.join(outDir, `${slug}-480.webp`);
const out960 = path.join(outDir, `${slug}-960.webp`);

execFileSync('ffmpeg', [
  '-y',
  '-i',
  sourcePath,
  '-vf',
  `scale=${target480W}:${target480H}:flags=lanczos`,
  '-c:v',
  'libwebp',
  '-quality',
  '84',
  '-compression_level',
  '6',
  out480,
]);

execFileSync('ffmpeg', [
  '-y',
  '-i',
  sourcePath,
  '-vf',
  `scale=${target960W}:${target960H}:flags=lanczos`,
  '-c:v',
  'libwebp',
  '-quality',
  '84',
  '-compression_level',
  '6',
  out960,
]);

const relFallback = `/${path
  .relative(path.join(ROOT_DIR, 'public'), sourcePath)
  .replaceAll('\\', '/')}`;

console.log(
  JSON.stringify(
    {
      coverImageWebp480: `/assets/blog/${slug}-480.webp`,
      coverImageWebp960: `/assets/blog/${slug}-960.webp`,
      coverImageJpg: relFallback,
      coverImageWidth: target960W,
      coverImageHeight: target960H,
    },
    null,
    2
  )
);
