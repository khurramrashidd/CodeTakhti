// What a console program can use besides the language itself. Pages use the real browser types instead.
interface Console {
  /** Prints values on one line. */
  log(...data: any[]): void;
  info(...data: any[]): void;
  debug(...data: any[]): void;
  /** Prints in the colour of warnings. */
  warn(...data: any[]): void;
  /** Prints in the colour of errors. */
  error(...data: any[]): void;
  /** Prints an array or object as a table. */
  table(data: any, columns?: string[]): void;
  /** Prints an error text if the condition is false. */
  assert(condition?: boolean, ...data: any[]): void;
  /** Moves everything after it to the right, until groupEnd. */
  group(...data: any[]): void;
  groupCollapsed(...data: any[]): void;
  groupEnd(): void;
  count(label?: string): void;
  countReset(label?: string): void;
  /** Starts a stopwatch. timeEnd prints how long it took. */
  time(label?: string): void;
  timeEnd(label?: string): void;
  dir(item?: any): void;
  trace(...data: any[]): void;
  clear(): void;
}
declare var console: Console;
/** Asks a question and gives back what was typed, or null if there was no answer. */
declare function prompt(message?: string, start?: string): string | null;
/** Asks a yes or no question. */
declare function confirm(message?: string): boolean;
declare function alert(message?: any): void;
/** Runs a function once, after some milliseconds. */
declare function setTimeout<A extends any[]>(run: (...args: A) => void, milliseconds?: number, ...args: A): number;
/** Runs a function again and again. */
declare function setInterval<A extends any[]>(run: (...args: A) => void, milliseconds?: number, ...args: A): number;
declare function clearTimeout(id: number | undefined): void;
declare function clearInterval(id: number | undefined): void;
declare function queueMicrotask(run: () => void): void;
/** Makes a deep copy. */
declare function structuredClone<T>(value: T): T;
declare function atob(data: string): string;
declare function btoa(data: string): string;
declare var performance: { now(): number; readonly timeOrigin: number };
declare var crypto: { randomUUID(): `${string}-${string}-${string}-${string}-${string}`; getRandomValues<T extends ArrayBufferView>(array: T): T };

interface AbortSignal { readonly aborted: boolean; readonly reason: any; throwIfAborted(): void }
declare class AbortController { readonly signal: AbortSignal; abort(reason?: any): void }
interface Headers { get(name: string): string | null; has(name: string): boolean; set(name: string, value: string): void; append(name: string, value: string): void; delete(name: string): void; forEach(run: (value: string, name: string) => void): void }
declare var Headers: { new (start?: Record<string, string> | [string, string][]): Headers };
interface Response {
  readonly ok: boolean; readonly status: number; readonly statusText: string; readonly url: string; readonly headers: Headers;
  /** The answer as data. TypeScript cannot know its shape, so give it a type. */
  json(): Promise<any>;
  text(): Promise<string>;
  arrayBuffer(): Promise<ArrayBuffer>;
}
interface RequestInit { method?: string; headers?: Headers | Record<string, string> | [string, string][]; body?: string | URLSearchParams | ArrayBuffer | null; signal?: AbortSignal | null; cache?: "default" | "no-store" | "reload" | "no-cache" | "force-cache"; credentials?: "omit" | "same-origin" | "include"; mode?: "cors" | "no-cors" | "same-origin" }
/** Loads something from the internet. */
declare function fetch(address: string | URL, options?: RequestInit): Promise<Response>;
declare class URLSearchParams {
  constructor(start?: string | Record<string, string> | [string, string][]);
  append(name: string, value: string): void; delete(name: string): void; get(name: string): string | null; getAll(name: string): string[]; has(name: string): boolean; set(name: string, value: string): void; sort(): void; toString(): string;
  forEach(run: (value: string, name: string) => void): void; entries(): IterableIterator<[string, string]>; keys(): IterableIterator<string>; values(): IterableIterator<string>; [Symbol.iterator](): IterableIterator<[string, string]>;
}
declare class URL { constructor(address: string, base?: string | URL); href: string; readonly origin: string; protocol: string; host: string; hostname: string; port: string; pathname: string; search: string; hash: string; readonly searchParams: URLSearchParams; toString(): string }
declare class TextEncoder { encode(text?: string): Uint8Array<ArrayBuffer> }
declare class TextDecoder { constructor(label?: string); decode(data?: ArrayBuffer | ArrayBufferView): string }
