/* Worker của Từng Khoảnh Khắc: API và metadata chia sẻ truyện. */
import { onRequest } from './functions/api/[[path]].js';

var STORY_ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;
var SITE_TITLE = 'Từng Khoảnh Khắc';
var SITE_DESCRIPTION = 'Những câu chuyện nhỏ và phương ngôn tiếp thêm sức, đọc chậm mỗi ngày một ít.';

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function titleText(value) { return String(value == null ? '' : value).replace(/\s+/g, ' ').trim(); }
function plainText(value) {
  return String(value == null ? '' : value).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}
function storySlug(value) {
  return titleText(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100) || 'truyen';
}
function excerpt(value) {
  var text = plainText(value);
  if (text.length <= 160) return text || SITE_DESCRIPTION;
  var cut = text.slice(0, 160), at = cut.lastIndexOf(' ');
  if (at > 0) cut = cut.slice(0, at);
  return cut.replace(/[.,;:!?…\s]+$/, '') + '…';
}
function storyDescription(story) {
  var paragraphs = Array.isArray(story.paras) ? story.paras : [];
  if (!paragraphs.length) return excerpt(story.description);
  var first = plainText(paragraphs[0]);
  if (first.length >= 80) return excerpt(first);
  var combined = first;
  for (var i = 1; i < paragraphs.length && combined.length < 160; i++) {
    var part = plainText(paragraphs[i]);
    if (part) combined += (combined ? ' ' : '') + part;
  }
  return excerpt(combined || story.description);
}
async function staticStories(env, request) {
  try {
    var url = new URL('/stories-meta.json', request.url);
    var response = await env.ASSETS.fetch(new Request(url, { method: 'GET' }));
    if (!response.ok) return null;
    var data = await response.json();
    return data && Array.isArray(data.stories) ? data : null;
  } catch (e) { return null; }
}
async function findStory(env, request, id) {
  var fallback = await staticStories(env, request);
  try {
    if (env.STORE) {
      var raw = await env.STORE.get('data:stories', { type: 'json', cacheTtl: 60 });
      if (raw && Number(raw.version) === Number(fallback && fallback.version) && Array.isArray(raw.stories)) {
        return { story: raw.stories.find(function (s) { return s && s.id === id; }) || null, source: 'kv' };
      }
    }
  } catch (e) { /* KV lỗi: tiếp tục dùng dữ liệu tĩnh của build. */ }
  return { story: fallback && fallback.stories.find(function (s) { return s && s.id === id; }) || null, source: 'static' };
}
function metaMarkup(meta) {
  var tags = [
    '<meta name="description" content="' + escapeHtml(meta.description) + '">',
    '<meta property="og:type" content="' + escapeHtml(meta.type || 'website') + '">',
    '<meta property="og:locale" content="vi_VN">',
    '<meta property="og:url" content="' + escapeHtml(meta.url) + '">',
    '<meta property="og:title" content="' + escapeHtml(meta.title) + '">',
    '<meta property="og:description" content="' + escapeHtml(meta.description) + '">',
    '<meta property="og:image" content="' + escapeHtml(meta.image) + '">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + escapeHtml(meta.title) + '">',
    '<meta name="twitter:description" content="' + escapeHtml(meta.description) + '">',
    '<meta name="twitter:image" content="' + escapeHtml(meta.image) + '">',
    '<link rel="canonical" href="' + escapeHtml(meta.url) + '">'
  ];
  if (meta.noindex) tags.push('<meta name="robots" content="noindex, nofollow">');
  return tags.join('');
}
async function storyResponse(request, env) {
  var url = new URL(request.url), match = url.pathname.match(/^\/truyen\/([^/]+)(?:\/[^/]*)?\/?$/);
  var id = '';
  try { id = match ? decodeURIComponent(match[1]) : ''; } catch (e) {}
  var valid = STORY_ID_RE.test(id);
  var found = valid ? await findStory(env, request, id) : null;
  var story = found && found.story;
  var exists = !!(story && story.title && ((Array.isArray(story.paras) && story.paras.length) || story.description));
  var path = exists ? '/truyen/' + encodeURIComponent(id) + '/' + storySlug(titleText(story.title)) : url.pathname;
  var canonical = 'https://' + url.host + path;
  var image = 'https://' + url.host + '/og.png';
  var meta = exists ? {
    title: titleText(story.title) || SITE_TITLE,
    description: storyDescription(story),
    url: canonical, image: image, type: 'article'
  } : {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: canonical, image: image, type: 'website', noindex: true
  };

  /* Lấy shell ở / để tránh trường hợp ASSETS chuyển /index.html về /. */
  var shellUrl = new URL('/', request.url);
  var shellRequestHeaders = new Headers(request.headers);
  ['if-none-match', 'if-modified-since', 'if-match', 'if-unmodified-since', 'if-range', 'range']
    .forEach(function (name) { shellRequestHeaders.delete(name); });
  var shell = await env.ASSETS.fetch(new Request(shellUrl, { method: 'GET', headers: shellRequestHeaders }));
  if (!shell.ok) return shell;
  var markup = metaMarkup(meta);
  var transformed = await new HTMLRewriter()
    .on('title', { element: function (el) { el.setInnerContent(meta.title); } })
    .on('meta[name="description"]', { element: function (el) { el.remove(); } })
    .on('meta[property^="og:"]', { element: function (el) { el.remove(); } })
    .on('meta[name^="twitter:"]', { element: function (el) { el.remove(); } })
    .on('meta[name="robots"]', { element: function (el) { el.remove(); } })
    .on('link[rel="canonical"]', { element: function (el) { el.remove(); } })
    .on('head', { element: function (el) { el.append(markup, { html: true }); } })
    .transform(shell);
  var headers = new Headers(transformed.headers);
  ['etag', 'last-modified', 'content-length', 'content-encoding']
    .forEach(function (name) { headers.delete(name); });
  headers.set('content-type', 'text/html; charset=utf-8');
  headers.set('cache-control', 'public, max-age=0, must-revalidate');
  headers.set('x-content-type-options', 'nosniff');
  var status = exists ? 200 : 404;
  var response = new Response(transformed.body, { status: status, headers: headers });
  return request.method === 'HEAD' ? new Response(null, { status: status, headers: headers }) : response;
}

export default {
  async fetch(request, env, ctx) {
    var url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return onRequest({ request: request, env: env, ctx: ctx });
    }
    if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname.startsWith('/truyen/')) {
      return storyResponse(request, env);
    }
    return env.ASSETS.fetch(request);
  }
};
