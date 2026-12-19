/* Build: chép thư mục public/ sang dist/, đóng dấu phiên bản riêng vào service worker mỗi lần build,
   rồi làm rối ở mức vừa các file logic (app.js, admin.js).
   node build.mjs            đầy đủ, có làm rối (Cloudflare chạy lệnh này)
   node build.mjs --plain    không làm rối, để thử trên máy (npm run dev)
   node build.mjs --no-obfuscate */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { randomBytes } from 'node:crypto';

const args = new Set(process.argv.slice(2));
const plain = args.has('--plain');
const noObf = plain || args.has('--no-obfuscate');
const SRC = 'public';
const OUT = 'dist';

if (!plain && /"id"\s*:\s*"DAN-ID-KV-VAO-DAY"/.test(fs.readFileSync('wrangler.jsonc', 'utf8'))) {
  console.error('Chưa điền ID của KV namespace vào wrangler.jsonc (chỗ DAN-ID-KV-VAO-DAY). Xem README.');
  process.exit(1);
}

// Chặn bản hỏng: một lỗi cú pháp trong file nội dung sẽ làm trắng cả sách.
// Build dừng ở đây thì Cloudflare giữ nguyên bản đang chạy.
function checkSources() {
  const load = (f) => new vm.Script(fs.readFileSync(path.join(SRC, f), 'utf8'), { filename: path.join(SRC, f) });
  for (const f of ['js/app.js', 'js/admin.js', 'sw.js']) load(f);
  const sandbox = { window: {} };
  load('js/content.js').runInNewContext(sandbox);
  load('js/chiem-nghiem.js').runInNewContext(sandbox);
  const stories = sandbox.window.BOOK?.stories;
  if (!Array.isArray(stories) || !stories.length) throw new Error('content.js: không có truyện nào');
  const seen = new Set();
  stories.forEach((s, k) => {
    if (!s?.id || !s.title || !Array.isArray(s.paras) || !s.paras.length || !s.proverb?.text) {
      throw new Error('content.js: truyện thứ ' + (k + 1) + ' thiếu id, title, paras hoặc proverb.text');
    }
    if (seen.has(s.id)) throw new Error('content.js: trùng id ' + s.id);
    seen.add(s.id);
  });
  if (!Array.isArray(sandbox.window.CHIEM_NGHIEM?.sections)) throw new Error('chiem-nghiem.js: thiếu sections');
}
checkSources();

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, { recursive: true });

// Metadata gọn cho Worker tạo Open Graph; đọc content.js bằng vm như checkSources().
const metaSandbox = { window: {} };
new vm.Script(fs.readFileSync(path.join(SRC, 'js/content.js'), 'utf8'), { filename: path.join(SRC, 'js/content.js') })
  .runInNewContext(metaSandbox);
const metaBook = metaSandbox.window.BOOK;
const storiesMeta = {
  version: Number(metaBook.storyVersion) || 1,
  stories: metaBook.stories.map((story) => {
    const paragraphs = (story.paras || []).map((part) => String(part || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
    let description = paragraphs[0] || '';
    if (description.length < 80) {
      for (let i = 1; i < paragraphs.length && description.length < 160; i++) {
        description += (description ? ' ' : '') + paragraphs[i];
      }
    }
    return { id: story.id, title: story.title, description };
  })
};
fs.writeFileSync(path.join(OUT, 'stories-meta.json'), JSON.stringify(storiesMeta));

// Danh sách nhạc nền: quét public/audio rồi ghi audio/music-list.json để trang admin chọn bài nhạc.
const AUDIO_EXT = /\.(mp3|m4a|wav|ogg)$/i;
const audioDir = path.join(OUT, 'audio');
const tracks = fs.existsSync(audioDir)
  ? fs.readdirSync(audioDir).filter((f) => AUDIO_EXT.test(f) && fs.statSync(path.join(audioDir, f)).isFile()).sort((x, y) => x.localeCompare(y, 'vi'))
  : [];
fs.mkdirSync(audioDir, { recursive: true });
fs.writeFileSync(path.join(audioDir, 'music-list.json'), JSON.stringify({ tracks }));
console.log('Nhạc nền tìm thấy: ' + (tracks.length ? tracks.join(', ') : '(chưa có file nào trong public/audio)'));

// Đóng dấu riêng cho từng build để trình duyệt luôn nhận ra service worker mới.
const swPath = path.join(OUT, 'sw.js');
const stamp = Date.now().toString(36) + '-' + randomBytes(4).toString('hex');
const swSource = fs.readFileSync(swPath, 'utf8');
if (!swSource.includes("var VERSION = 'tkk-dev';")) throw new Error('Không tìm thấy dấu phiên bản trong public/sw.js');
fs.writeFileSync(swPath, swSource.replace("var VERSION = 'tkk-dev';", "var VERSION = 'tkk-" + stamp + "';"));

if (noObf) {
  console.log(plain ? 'build:plain xong, không làm rối -> dist/' : 'Bỏ qua bước làm rối (--no-obfuscate) -> dist/');
  process.exit(0);
}

let JavaScriptObfuscator;
try {
  ({ default: JavaScriptObfuscator } = await import('javascript-obfuscator'));
} catch (e) {
  console.error('Thiếu gói javascript-obfuscator. Chạy "npm install" trước, hoặc dùng "node build.mjs --no-obfuscate".');
  process.exit(1);
}

const options = {
  sourceType: 'script',               // app.js và admin.js là script thường, không phải module
  compact: true,
  simplify: true,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,               // giữ window.BOOK, window.CHIEM_NGHIEM
  renameProperties: false,            // giữ tên thuộc tính để không hỏng API trình duyệt và dữ liệu
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.75,
  rotateStringArray: true,
  shuffleStringArray: true,
  stringArrayWrappersCount: 1,
  splitStrings: false,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.15,
  controlFlowFlattening: false,       // nặng và làm chậm trên điện thoại cũ
  selfDefending: false,
  debugProtection: false,
  disableConsoleOutput: false,
  transformObjectKeys: false,
  unicodeEscapeSequence: false,
  target: 'browser'
};

for (const f of ['app.js', 'admin.js']) {
  const file = path.join(OUT, 'js', f);
  const before = fs.statSync(file).size;
  const out = JavaScriptObfuscator.obfuscate(fs.readFileSync(file, 'utf8'), options).getObfuscatedCode();
  fs.writeFileSync(file, out);
  console.log(`  làm rối ${f}: ${before} -> ${out.length} byte`);
}
console.log('build xong -> dist/');
