// Is a PHP file a web page or a program for the console? Decided from what is written in it.
const outside = (s) => s.replace(/<\?(?:php\b|=)[\s\S]*?(?:\?>|$)/gi, ' ');
const clean = (s) => s.replace(/\/\*[\s\S]*?\*\/|(^|[^:'"\\])(?:\/\/|#(?!\[))[^\n]*/g, '$1');
const ASKS = /\breadline\s*\(|\bSTDIN\b|php:\/\/stdin|\$argv\b/;
const WEB = /\$_(?:GET|POST|REQUEST|SESSION|COOKIE|FILES)\b|\$_SERVER\s*\[\s*['"](?:REQUEST_|QUERY_|HTTP_|PATH_INFO|PHP_SELF)|\b(?:session_start|setcookie|http_response_code|header)\s*\(/i;
const TAG = /<(?:!doctype|html|head|body|h[1-6]|p|br|hr|ul|ol|li|table|tr|td|th|div|span|form|input|button|a|b|i|strong|em|img|style|main|section|header|footer|nav|label|select)\b[^<>]*>/i;
export function isWebPhp(text) { if (TAG.test(outside(text))) return true; const code = clean(text); if (ASKS.test(code)) return false; return WEB.test(code) || TAG.test(code); }
/** Files that another file takes in. */
export function parts(text) { return [...clean(text).matchAll(/\b(?:require|include)(?:_once)?\b[^;]*?['"]([^'"]+\.php)['"]/gi)].map((m) => m[1].replace(/^\.?\//, '')); }
/** A value the way PHP writes it. */
export const written = (v) => (v === null || v === undefined ? 'null' : typeof v === 'string' ? JSON.stringify(v).replace(/\$/g, '\\$') : typeof v !== 'object' ? String(v) : Array.isArray(v) ? `[${v.map(written).join(', ')}]` : `[${Object.entries(v).map(([k, x]) => `${/^\d+$/.test(k) ? k : JSON.stringify(k)} => ${written(x)}`).join(', ')}]`);
