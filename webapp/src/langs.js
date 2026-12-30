// Every programming language CodeTakhti can run. A new one needs an entry here, a worker,
// lessons in learn.js, problems in problems.js, suggestions in snippets.js and rules in errors.js.
const C_KEYS = ['Tab', ';', '(', ')', '{', '}', '"', '%', '&', '*', '<', '>', '=', '[', ']', '+', '-', '#', "'", '/', '!', '|', ',', '.', '_', ':', '\\'];
const JAVA_KEYS = ['Tab', ';', '(', ')', '{', '}', '"', '.', '=', '[', ']', '<', '>', '+', '-', '*', '/', '%', '!', '&', '|', "'", ',', ':', '?', '@', '_', '->', '\\'];
const TS_KEYS = ['Tab', '{', '}', '(', ')', ':', ';', '=', '"', '`', '.', '<', '>', '|', '[', ']', '?', '=>', '!', '&', '$', ',', '+', '-', '*', '/', "'", '_', '\\'];
const PHP_KEYS = ['Tab', '$', ';', '(', ')', '"', '{', '}', '=', '->', '=>', '[', ']', "'", '.', ',', '<', '>', '?', ':', '!', '&', '|', '+', '-', '*', '/', '%', '_', '#', '\\'];
const GO_KEYS = ['Tab', ':=', '(', ')', '{', '}', '"', '.', ',', '[', ']', '=', '<', '>', '!', '&', '|', '+', '-', '*', '/', '%', ':', ';', '_', '<-', '`', "'", '\\'];
export const LANGS = {
  py: { name: 'Python', kind: 'python', ext: ['py'], main: 'main.py', worker: '/py-worker.js', module: true, start: 'print("Hello from CodeTakhti")\n', repl: true, trace: true, wait: 'Starting Python. The first run takes a few seconds.', check: 'Checking. Python may need a few seconds to start.' },
  js: { name: 'JavaScript', kind: 'js', trace: true, ext: ['js', 'mjs', 'cjs', 'jsx'], main: 'main.js', worker: '/js-worker.js', start: 'console.log("Hello from CodeTakhti");\n', repl: true },
  ts: { name: 'TypeScript', kind: 'ts', trace: true, ext: ['ts', 'tsx', 'mts', 'cts'], main: 'main.ts', worker: '/js-worker.js', typed: true, start: 'const greeting: string = "Hello from CodeTakhti";\nconsole.log(greeting);\n', keys: TS_KEYS, wait: 'Starting TypeScript. The first run takes a few seconds.', check: 'Checking. TypeScript may need a few seconds to start.' },
  c: { name: 'C', kind: 'c', trace: true, ext: ['c', 'h'], main: 'main.c', worker: '/c-worker.js', compiler: true, start: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello from CodeTakhti\\n");\n    return 0;\n}\n', keys: C_KEYS, wait: 'Starting the C compiler. The first run takes a few seconds.', check: 'Checking. The C compiler may need a few seconds to start.' },
  cpp: { name: 'C++', kind: 'cpp', trace: true, ext: ['cpp', 'cc', 'cxx', 'hpp'], main: 'main.cpp', shares: 'c', compiler: true, start: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello from CodeTakhti" << endl;\n    return 0;\n}\n', keys: C_KEYS, wait: 'Starting the C++ compiler. The first run takes a few seconds.', check: 'Checking. The C++ compiler may need a few seconds to start.' },
  java: { name: 'Java', kind: 'java', ext: ['java'], main: 'Main.java', worker: '/java-worker.js', compiler: true, trace: true, start: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from CodeTakhti");\n    }\n}\n', keys: JAVA_KEYS, wait: 'Starting Java. The first run takes a few seconds.', check: 'Checking. Java may need a few seconds to start.' },
  go: { name: 'Go', kind: 'go', trace: true, ext: ['go'], main: 'main.go', worker: '/go-worker.js', compiler: true, start: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello from CodeTakhti")\n}\n', keys: GO_KEYS, wait: 'Starting Go. The first run takes a few seconds.', check: 'Checking. Go may need a few seconds to start.' },
  php: { name: 'PHP', kind: 'php', trace: true, ext: ['php'], main: 'main.php', worker: '/php-worker.js', compiler: true, start: '<?php\n\necho "Hello from CodeTakhti\\n";\n', keys: PHP_KEYS, wait: 'Starting PHP. The first run takes a moment.', check: 'Checking. PHP may need a moment to start.' },
};
export const RUNNABLE = Object.keys(LANGS);
export const langName = (k) => (LANGS[k] ? LANGS[k].name : k);
/** The file name used for answers to practice problems. */
export const answerFile = (k) => 'solution.' + LANGS[k].ext[0];
export const byKind = (kind) => RUNNABLE.find((k) => LANGS[k].kind === kind);
