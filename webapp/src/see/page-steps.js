// Records the scripts of a web page, see jstrace.js and workers/steps.js.
import { recorder } from '../workers/steps.js';
if (!window.__ctSteps) { window.__ctSteps = recorder(); window.__ctSteps.watch(window); }
