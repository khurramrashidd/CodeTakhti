import { format } from 'prettier/standalone';
import * as babel from 'prettier/plugins/babel';
import * as estree from 'prettier/plugins/estree';
import * as html from 'prettier/plugins/html';
import * as css from 'prettier/plugins/postcss';
import * as markdown from 'prettier/plugins/markdown';
import * as phpPlugin from '@prettier/plugin-php/standalone';
const PARSER = { js: 'babel', html: 'html', css: 'css', json: 'json', md: 'markdown', php: 'php' };
export const formatWeb = (code, lang) => format(code, { parser: PARSER[lang], plugins: [babel, estree, html, css, markdown, phpPlugin.default || phpPlugin], printWidth: 90, tabWidth: lang === 'php' ? 4 : 2, phpVersion: '8.4' });
