import { format } from 'prettier/standalone';
import * as babel from 'prettier/plugins/babel';
import * as estree from 'prettier/plugins/estree';
import * as html from 'prettier/plugins/html';
import * as css from 'prettier/plugins/postcss';
import * as markdown from 'prettier/plugins/markdown';
const PARSER = { js: 'babel', html: 'html', css: 'css', json: 'json', md: 'markdown' };
export const formatWeb = (code, lang) => format(code, { parser: PARSER[lang], plugins: [babel, estree, html, css, markdown], printWidth: 90, tabWidth: 2 });
