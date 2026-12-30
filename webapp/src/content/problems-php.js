// 20 PHP problems. Most ask for a function, two for a whole program.
const P = (id, lv, t, d, hint, start, sol, tests) => ({ id, lang: 'php', lv, t, d, hint, start, sol, tests });
const f = (fn, list) => list.map(([args, want]) => ({ fn, args, want }));
const io = (list) => list.map(([stdin, want]) => ({ stdin, want }));
const R = String.raw;
export const PHP_PROBLEMS = [
P('php01', 1, 'Say hello', 'Return `"Namaste, NAME!"` with the name that was given.', 'Double quotes put a variable into the text: `"Namaste, $name!"`.', R`<?php
function greet(string $name): string
{
    // your code
    return "";
}
`, R`<?php
function greet(string $name): string
{
    return "Namaste, $name!";
}
`, f('greet', [[['Asha'], 'Namaste, Asha!'], [['Zoya'], 'Namaste, Zoya!'], [['आशा'], 'Namaste, आशा!'], [[''], 'Namaste, !']])),
P('php02', 1, 'Price with GST', 'Return the price with the tax added, rounded to two decimals. For 200 and 18 percent the answer is 236.', 'The tax is `$price * $percent / 100`. Then `round($x, 2)`.', R`<?php
function withGst(float $price, float $percent): float
{
    return $price;
}
`, R`<?php
function withGst(float $price, float $percent): float
{
    return round($price + $price * $percent / 100, 2);
}
`, f('withGst', [[[200, 18], 236], [[100, 5], 105], [[0, 18], 0], [[49.5, 12], 55.44], [[33.33, 18], 39.33], [[80, 0], 80]])),
P('php03', 1, 'Sum of two inputs', 'Read two numbers, one per line, and print their sum. This is a whole program, so use `readline` and `echo`.', '`(float) readline()` reads one number.', R`<?php
$a = (float) readline();
// read the second number and print the sum
`, R`<?php
$a = (float) readline();
$b = (float) readline();
echo $a + $b;
`, io([['4\n5', '9'], ['-3\n3', '0'], ['2.5\n1', '3.5'], ['100\n250', '350']])),
P('php04', 1, 'Grade of an exam', 'Return the grade for marks from 0 to 100: `"A"` from 90, `"B"` from 75, `"C"` from 50, and `"F"` below that.', 'Ask for the highest grade first. `match (true)` works too.', R`<?php
function grade(int $marks): string
{
    return "";
}
`, R`<?php
function grade(int $marks): string
{
    return match (true) {
        $marks >= 90 => "A",
        $marks >= 75 => "B",
        $marks >= 50 => "C",
        default => "F",
    };
}
`, f('grade', [[[95], 'A'], [[90], 'A'], [[89], 'B'], [[75], 'B'], [[50], 'C'], [[49], 'F'], [[0], 'F']])),
P('php05', 1, 'Multiplication table', 'Read a number and print its table from 1 to 10. For 7 the first line is `7 x 1 = 7`.', 'A `for` loop from 1 to 10, and `"\\n"` at the end of every line.', R`<?php
$n = (int) readline();
// print ten lines
`, R`<?php
$n = (int) readline();
for ($i = 1; $i <= 10; $i++) {
    echo "$n x $i = ", $n * $i, "\n";
}
`, io([7, 1, 12, 0].map((n) => [String(n), Array.from({ length: 10 }, (_, i) => `${n} x ${i + 1} = ${n * (i + 1)}`).join('\n')]))),
P('php06', 1, 'Sum of the even numbers', 'Return the sum of all even numbers in the array.', 'A number is even when `$n % 2 === 0`.', R`<?php
function evenSum(array $numbers): int
{
    $sum = 0;
    // your code
    return $sum;
}
`, R`<?php
function evenSum(array $numbers): int
{
    $sum = 0;
    foreach ($numbers as $n) {
        if ($n % 2 === 0) {
            $sum += $n;
        }
    }
    return $sum;
}
`, f('evenSum', [[[[1, 2, 3, 4]], 6], [[[10, 20]], 30], [[[1, 3, 5]], 0], [[[]], 0], [[[-2, -3, 4]], 2]])),
P('php07', 1, 'Turn the words around', 'Return the sentence with its words in the opposite order. `"I like PHP"` becomes `"PHP like I"`.', '`explode`, `array_reverse` and `implode`.', R`<?php
function turnAround(string $text): string
{
    return $text;
}
`, R`<?php
function turnAround(string $text): string
{
    return implode(" ", array_reverse(explode(" ", $text)));
}
`, f('turnAround', [[['I like PHP'], 'PHP like I'], [['one'], 'one'], [['मुझे चाय पसंद है'], 'है पसंद चाय मुझे'], [[''], ''], [['a b c d'], 'd c b a']])),
P('php08', 2, 'Count the words', 'Return an array with every word as key and how often it occurs as value. Capital letters do not matter, and the text has only words and spaces.', 'Use `strtolower`, `explode`, and `$count[$w] = ($count[$w] ?? 0) + 1`.', R`<?php
function countWords(string $text): array
{
    $count = [];
    // your code
    return $count;
}
`, R`<?php
function countWords(string $text): array
{
    $count = [];
    foreach (preg_split("/\s+/", strtolower($text), -1, PREG_SPLIT_NO_EMPTY) as $w) {
        $count[$w] = ($count[$w] ?? 0) + 1;
    }
    return $count;
}
`, f('countWords', [[['the cat and the dog'], { the: 2, cat: 1, and: 1, dog: 1 }], [['Yes yes YES'], { yes: 3 }], [['one'], { one: 1 }], [['  two  spaces two '], { two: 2, spaces: 1 }], [[''], []]])),
P('php09', 2, 'Who is the best?', 'The array has names as keys and marks as values. Return the name with the most marks. If two are equal, take the one that comes first. For an empty array return `null`.', 'Remember the best name while you go through the array. `foreach ($marks as $name => $m)`.', R`<?php
function topper(array $marks): ?string
{
    $best = null;
    // your code
    return $best;
}
`, R`<?php
function topper(array $marks): ?string
{
    $best = null;
    foreach ($marks as $name => $m) {
        if ($best === null || $m > $marks[$best]) {
            $best = $name;
        }
    }
    return $best;
}
`, f('topper', [[[{ Asha: 82, Ravi: 91, Zoya: 88 }], 'Ravi'], [[{ A: 50, B: 50 }], 'A'], [[{ Meena: 7 }], 'Meena'], [[{ X: -5, Y: -2 }], 'Y'], [[[]], null]])),
P('php10', 2, 'Is it prime?', 'Return `true` when the number can only be divided by 1 and itself. 0 and 1 are not prime.', 'It is enough to try numbers up to the square root: `$i * $i <= $n`.', R`<?php
function isPrime(int $n): bool
{
    return false;
}
`, R`<?php
function isPrime(int $n): bool
{
    if ($n < 2) {
        return false;
    }
    for ($i = 2; $i * $i <= $n; $i++) {
        if ($n % $i === 0) {
            return false;
        }
    }
    return true;
}
`, f('isPrime', [[[7], true], [[9], false], [[2], true], [[1], false], [[0], false], [[97], true], [[1000003], true], [[1000001], false]])),
P('php11', 2, 'A title for the address bar', 'Turn a title into the form used in web addresses: small letters, a single `-` between the words, nothing else. `"Hello World, PHP 8!"` becomes `"hello-world-php-8"`.', '`preg_replace("/[^a-z0-9]+/", "-", ...)` and then `trim($s, "-")`.', R`<?php
function slug(string $title): string
{
    return $title;
}
`, R`<?php
function slug(string $title): string
{
    return trim(preg_replace("/[^a-z0-9]+/", "-", strtolower($title)), "-");
}
`, f('slug', [[['Hello World, PHP 8!'], 'hello-world-php-8'], [['  My   Page  '], 'my-page'], [['A--B'], 'a-b'], [['100% cotton'], '100-cotton'], [['???'], '']])),
P('php12', 2, 'Cheap products', 'Each product is an array such as `["name" => "Pen", "price" => 10]`. Return the names of all products that cost at most `$max`, the cheapest first.', '`array_filter`, `usort` with `<=>`, and `array_column($list, "name")`.', R`<?php
function cheap(array $products, int $max): array
{
    return [];
}
`, R`<?php
function cheap(array $products, int $max): array
{
    $list = array_filter($products, fn($p) => $p["price"] <= $max);
    usort($list, fn($a, $b) => $a["price"] <=> $b["price"]);
    return array_column($list, "name");
}
`, (() => { const all = [{ name: 'Bag', price: 700 }, { name: 'Pen', price: 10 }, { name: 'Book', price: 250 }, { name: 'Ruler', price: 25 }]; return f('cheap', [[[all, 250], ['Pen', 'Ruler', 'Book']], [[all, 20], ['Pen']], [[all, 5], []], [[all, 1000], ['Pen', 'Ruler', 'Book', 'Bag']], [[[], 100], []]]); })()),
P('php13', 2, 'Shorten a text', 'Return the text as it is when it has at most `$max` signs. Otherwise return its first `$max` signs and then `...`. It must also work with Hindi.', 'Use `mb_strlen` and `mb_substr`, since `strlen` counts bytes.', R`<?php
function shorten(string $text, int $max): string
{
    return $text;
}
`, R`<?php
function shorten(string $text, int $max): string
{
    if (mb_strlen($text) <= $max) {
        return $text;
    }
    return mb_substr($text, 0, $max) . "...";
}
`, f('shorten', [[['Programming', 7], 'Program...'], [['PHP', 7], 'PHP'], [['भारत देश', 4], 'भारत...'], [['सागर', 4], 'सागर'], [['abc', 0], '...'], [['', 3], '']])),
P('php14', 2, 'Read a CSV table', 'The first line has the names of the columns. Return one array per line below it, with those names as keys. All values stay texts.', '`explode("\\n", trim($csv))` gives the lines, `str_getcsv($line, escape: "")` the values, and `array_combine($head, $values)` joins them.', R`<?php
function readTable(string $csv): array
{
    $rows = [];
    // your code
    return $rows;
}
`, R`<?php
function readTable(string $csv): array
{
    $lines = explode("\n", trim($csv));
    $head = str_getcsv(array_shift($lines), escape: "");
    $rows = [];
    foreach ($lines as $line) {
        $rows[] = array_combine($head, str_getcsv($line, escape: ""));
    }
    return $rows;
}
`, f('readTable', [[['name,marks\nAsha,82\nRavi,74'], [{ name: 'Asha', marks: '82' }, { name: 'Ravi', marks: '74' }]], [['city\nPune\n'], [{ city: 'Pune' }]], [['name,marks\n"Rao, Asha",91'], [{ name: 'Rao, Asha', marks: '91' }]], [['a,b,c'], []], [['x,y\n1,\n,2'], [{ x: '1', y: '' }, { x: '', y: '2' }]]])),
P('php15', 2, 'Total of a cart', 'The JSON text holds a list such as `[{"price": 40, "qty": 2}]`. Return the sum of price times quantity. When the text is not valid JSON or not a list, return 0.', '`json_decode($json, true)` gives `null` for a broken text. Check with `is_array`.', R`<?php
function cartTotal(string $json): float
{
    $items = json_decode($json, true);
    // your code
    return 0;
}
`, R`<?php
function cartTotal(string $json): float
{
    $items = json_decode($json, true);
    if (!is_array($items)) {
        return 0;
    }
    $sum = 0;
    foreach ($items as $item) {
        $sum += $item["price"] * $item["qty"];
    }
    return $sum;
}
`, f('cartTotal', [[['[{"price": 40, "qty": 2}, {"price": 12.5, "qty": 4}]'], 130], [['[]'], 0], [['[{"price": 5, "qty": 1}]'], 5], [['[{"price": 5,'], 0], [['7'], 0], [[''], 0]])),
P('php16', 3, 'A bank account', 'Finish the class. `deposit` and `withdraw` throw an `InvalidArgumentException` with the text `Bad amount` when the amount is not more than 0. `withdraw` throws a `RuntimeException` with the text `Not enough money` when the balance is too small. The function `run` below uses your class; leave it as it is.', 'Check first, then change the balance: `if ($amount <= 0) throw new InvalidArgumentException("Bad amount");`.', R`<?php
class Account
{
    private int $balance = 0;

    public function deposit(int $amount): void
    {
        // your code
    }

    public function withdraw(int $amount): void
    {
        // your code
    }

    public function balance(): int
    {
        return $this->balance;
    }
}

function run(array $steps): string
{
    $a = new Account();
    try {
        foreach ($steps as [$what, $amount]) {
            $a->$what($amount);
        }
    } catch (InvalidArgumentException | RuntimeException $e) {
        return get_class($e) . ": " . $e->getMessage() . ", balance " . $a->balance();
    }
    return "balance " . $a->balance();
}
`, R`<?php
class Account
{
    private int $balance = 0;

    public function deposit(int $amount): void
    {
        $this->check($amount);
        $this->balance += $amount;
    }

    public function withdraw(int $amount): void
    {
        $this->check($amount);
        if ($amount > $this->balance) {
            throw new RuntimeException("Not enough money");
        }
        $this->balance -= $amount;
    }

    public function balance(): int
    {
        return $this->balance;
    }

    private function check(int $amount): void
    {
        if ($amount <= 0) {
            throw new InvalidArgumentException("Bad amount");
        }
    }
}

function run(array $steps): string
{
    $a = new Account();
    try {
        foreach ($steps as [$what, $amount]) {
            $a->$what($amount);
        }
    } catch (InvalidArgumentException | RuntimeException $e) {
        return get_class($e) . ": " . $e->getMessage() . ", balance " . $a->balance();
    }
    return "balance " . $a->balance();
}
`, f('run', [[[[['deposit', 500], ['withdraw', 120]]], 'balance 380'], [[[['deposit', 100], ['withdraw', 101]]], 'RuntimeException: Not enough money, balance 100'], [[[['deposit', 0]]], 'InvalidArgumentException: Bad amount, balance 0'], [[[['deposit', 50], ['withdraw', -5]]], 'InvalidArgumentException: Bad amount, balance 50'], [[[['deposit', 50], ['withdraw', 50]]], 'balance 0'], [[[]], 'balance 0']])),
P('php17', 3, 'A safe table', 'Return an HTML table without spaces or line breaks between the tags: `<table><tr><td>Asha</td><td>82</td></tr></table>`. Every inner array is one row. The values come from people, so make them safe.', '`htmlspecialchars((string) $value)` for each value.', R`<?php
function table(array $rows): string
{
    $html = "<table>";
    // your code
    return $html . "</table>";
}
`, R`<?php
function table(array $rows): string
{
    $html = "<table>";
    foreach ($rows as $row) {
        $html .= "<tr>";
        foreach ($row as $value) {
            $html .= "<td>" . htmlspecialchars((string) $value) . "</td>";
        }
        $html .= "</tr>";
    }
    return $html . "</table>";
}
`, f('table', [[[[['Asha', 82]]], '<table><tr><td>Asha</td><td>82</td></tr></table>'], [[[['<b>x</b>'], ['Tom & Co']]], '<table><tr><td>&lt;b&gt;x&lt;/b&gt;</td></tr><tr><td>Tom &amp; Co</td></tr></table>'], [[[]], '<table></table>'], [[[['a', 'b', 'c']]], '<table><tr><td>a</td><td>b</td><td>c</td></tr></table>'], [[[['say "hi"']]], '<table><tr><td>say &quot;hi&quot;</td></tr></table>']])),
P('php18', 3, 'Check a form', 'You get the values of a form as an array, like `$_POST`. Return an array of mistakes with the fields as keys. `name` gets `"Name is missing"` when it is not there or only spaces. `age` gets `"Age must be 1 to 120"` when it is not a whole number in that range. `email` gets `"Email is not valid"` when it is not an address. When everything is right, return an empty array.', '`trim($post["name"] ?? "")`, `filter_var($x, FILTER_VALIDATE_INT)` and `filter_var($x, FILTER_VALIDATE_EMAIL)`. Compare with `=== false`.', R`<?php
function check(array $post): array
{
    $errors = [];
    // your code
    return $errors;
}
`, R`<?php
function check(array $post): array
{
    $errors = [];
    if (trim($post["name"] ?? "") === "") {
        $errors["name"] = "Name is missing";
    }
    $age = filter_var($post["age"] ?? "", FILTER_VALIDATE_INT);
    if ($age === false || $age < 1 || $age > 120) {
        $errors["age"] = "Age must be 1 to 120";
    }
    if (filter_var($post["email"] ?? "", FILTER_VALIDATE_EMAIL) === false) {
        $errors["email"] = "Email is not valid";
    }
    return $errors;
}
`, (() => { const N = 'Name is missing'; const A = 'Age must be 1 to 120'; const M = 'Email is not valid'; return f('check', [[[{ name: 'Asha', age: '19', email: 'asha@example.com' }], []], [[{ name: '  ', age: '19', email: 'asha@example' }], { name: N, email: M }], [[[]], { name: N, age: A, email: M }], [[{ name: 'R', age: '0', email: 'r@x.in' }], { age: A }], [[{ name: 'R', age: '12.5', email: 'r@x.in' }], { age: A }], [[{ name: 'R', age: '120', email: 'r x@x.in' }], { email: M }], [[{ name: '0', age: '1', email: 'a.b@c.org' }], []]]); })()),
P('php19', 3, 'Search in a database', 'The function gets a database with the table `books (title, price)`. Return the titles that contain `$word`, sorted by title. The word comes from a visitor, so it must not become part of the SQL text. The function `search` fills the database; leave it as it is.', '`$st = $db->prepare("SELECT title FROM books WHERE title LIKE ? ORDER BY title")`, then `execute(["%$word%"])` and `fetchAll(PDO::FETCH_COLUMN)`.', R`<?php
function find(PDO $db, string $word): array
{
    // your code
    return [];
}

function search(array $books, string $word): array
{
    $db = new PDO("sqlite::memory:");
    $db->exec("CREATE TABLE books (title TEXT, price INTEGER)");
    $add = $db->prepare("INSERT INTO books VALUES (?, ?)");
    foreach ($books as $title => $price) {
        $add->execute([$title, $price]);
    }
    return find($db, $word);
}
`, R`<?php
function find(PDO $db, string $word): array
{
    $st = $db->prepare("SELECT title FROM books WHERE title LIKE ? ORDER BY title");
    $st->execute(["%$word%"]);
    return $st->fetchAll(PDO::FETCH_COLUMN);
}

function search(array $books, string $word): array
{
    $db = new PDO("sqlite::memory:");
    $db->exec("CREATE TABLE books (title TEXT, price INTEGER)");
    $add = $db->prepare("INSERT INTO books VALUES (?, ?)");
    foreach ($books as $title => $price) {
        $add->execute([$title, $price]);
    }
    return find($db, $word);
}
`, (() => { const all = { Godan: 180, 'Malgudi Days': 250, 'God\'s Plan': 90, 'Wings of Fire': 300 }; return f('search', [[[all, 'god'], ["God's Plan", 'Godan']], [[all, "d's"], ["God's Plan"]], [[all, 'zzz'], []], [[all, "' OR 1=1 --"], []], [[all, ''], ["God's Plan", 'Godan', 'Malgudi Days', 'Wings of Fire']], [[all, 'Fire'], ['Wings of Fire']]]); })()),
P('php20', 3, 'Page by page', 'Long lists are shown in pages. Return an array with two keys: `items` has the values of page `$page` (the first page is 1) with `$size` values on each, and `pages` is the number of pages. An empty list has 1 page. A page that is too high or too low becomes the nearest one that exists.', '`ceil(count($list) / $size)` gives the pages, `max` and `min` keep `$page` in range, and `array_slice($list, $start, $size)` cuts the part.', R`<?php
function page(array $list, int $size, int $page): array
{
    return ["items" => $list, "pages" => 1];
}
`, R`<?php
function page(array $list, int $size, int $page): array
{
    $pages = max(1, (int) ceil(count($list) / $size));
    $page = max(1, min($page, $pages));
    return [
        "items" => array_slice($list, ($page - 1) * $size, $size),
        "pages" => $pages,
    ];
}
`, f('page', [[[['a', 'b', 'c', 'd', 'e'], 2, 1], { items: ['a', 'b'], pages: 3 }], [[['a', 'b', 'c', 'd', 'e'], 2, 3], { items: ['e'], pages: 3 }], [[['a', 'b', 'c', 'd', 'e'], 2, 9], { items: ['e'], pages: 3 }], [[['a', 'b'], 2, 0], { items: ['a', 'b'], pages: 1 }], [[[], 5, 1], { items: [], pages: 1 }], [[[1, 2, 3, 4], 2, 2], { items: [3, 4], pages: 2 }]])),
];
