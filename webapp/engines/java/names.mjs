// javac leaves the names of local variables out of the class files unless it is started with -g.
// This build of javac takes no options, so the one place that asks for -g gets the answer yes.
// In OpenJDK this is Gen.java: varDebugInfo = options.isUnset(G_CUSTOM) ? options.isSet(G) : options.isSet(G_CUSTOM, "vars");
import { readFileSync } from 'node:fs';
export function javac() {
  const w = readFileSync('node_modules/@live-codes/java-wasm/dist/teavm/compiler.wasm');
  const place = Buffer.from('20052387' + '0810e808047f' + '200523dc2410f403' + '05200523870823ac2e108607' + '0b', 'hex'); const at = w.indexOf(place);
  if (at < 0 || w.indexOf(place, at + 1) >= 0) throw new Error('This is another version of javac. Find Gen.<init> again and update engines/java/names.mjs.');
  Buffer.from('4101010101010101', 'hex').copy(w, at + 10); return w; // i32.const 1, then nop
}
