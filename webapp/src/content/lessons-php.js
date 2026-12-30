// 20 PHP lessons, in English. Every example is run by test/content.mjs.
// The right answer moves to a place that depends on the question, so it is not always in the middle.
const q = (ask, options, right, why) => { const o = [...options]; const to = [...ask].reduce((n, c) => n + c.charCodeAt(0), 0) % o.length; [o[right], o[to]] = [o[to], o[right]]; return [ask, '', o, to, why, '']; };
const T = (s) => [s]; // an answer in words; a plain string is shown as code
const R = String.raw;
export const PHP = [
{ id: 'php01', t: 'Your first PHP program', practise: ['php01'],
  b: 'PHP is the language behind a very large part of the web: WordPress, Wikipedia and many shops and college sites. It runs on the server and makes the page that you see. Here the server is your phone.\n\nA PHP file starts with `<?php`. Everything after it is code.\n\n- `echo` prints text or numbers.\n- Every statement ends with `;`.\n- `"\\n"` starts a new line in the output.\n- A line after `//` or `#` is a comment.\n\nWith commas, `echo` prints several things one after another. The first fifteen lessons print into the console. From lesson 16 on you make real web pages.',
  code: R`<?php
// My first PHP program
echo "Namaste, world!\n";
echo "7 + 5 = ", 7 + 5, "\n";

$city = "Pune";
echo "I live in $city.\n";`,
  task: 'Print two more lines: your name and your college.',
  q: [q('How does a PHP file begin?', ['<?php', '<php>', '#php'], 0, 'Everything before this sign is sent out as it is.'),
      q('What is missing in `echo "Hi"`?', [T('A semicolon at the end'), T('Brackets around the text'), T('The word print')], 0, 'Every statement ends with a semicolon.'),
      q('What does `"\\n"` do?', [T('It prints the letter n'), T('It starts a new line'), T('It ends the program')], 1, 'In double quotes, \\n is the sign for a new line.')] },
{ id: 'php02', t: 'Variables and types', practise: ['php02'],
  b: 'Every variable begins with `$`. You do not announce it first: `$age = 19;` makes it.\n\nPHP looks at the value and knows the type:\n\n- `string` is text: `"Asha"`\n- `int` is a whole number: `19`\n- `float` is a decimal number: `87.5`\n- `bool` is `true` or `false`\n- `null` means that there is no value\n\n`var_dump($x);` prints the type together with the value. It is the best friend of every PHP programmer, because it shows what is really in a variable.\n\nCapital letters matter in names: `$name` and `$Name` are two variables. A value that never changes can be a constant: `const TAX = 18;`. A constant has no `$`.',
  code: R`<?php
$name = "Asha";
$age = 19;
$marks = 87.5;
$passed = true;

$age = $age + 1;
$marks += 2;

echo "$name is $age years old.\n";
var_dump($name, $age, $marks, $passed);

const TAX = 18;
echo "Tax: ", TAX, " percent\n";`,
  task: 'Add a variable for your college and one for the year you finish, and print both in one sentence.',
  q: [q('Which name is right for a variable?', ['$total', 'total', '#total'], 0, 'Every variable begins with a dollar sign.'),
      q('What type is `87.5`?', ['float', 'int', 'string'], 0, 'Numbers with a decimal point are floats.'),
      q('What does `var_dump` show?', [T('Only the value'), T('The type and the value'), T('The name of the variable')], 1, 'That is why it helps to find mistakes.')] },
{ id: 'php03', t: 'Text and numbers', practise: ['php02'],
  b: 'Two texts are joined with a **dot**, not with plus: `$first . " " . $last`.\n\n**Double quotes** put variables into the text and understand `\\n`. **Single quotes** print everything exactly as written, so `\'$name\'` prints a dollar sign and the word name. Curly brackets show where a name ends: `"{$n}th"`.\n\nUseful functions for text: `strlen`, `strtoupper`, `ucfirst`, `str_replace`, `substr`, `str_repeat`, `trim`.\n\nFor numbers there are `+ - * / %` and `**` for powers. `7 / 2` is `3.5`. For a whole number use `intdiv(7, 2)`. `round($x, 2)` rounds, and `number_format($x, 2)` makes a text with two decimals and commas.\n\n`printf` prints with a pattern: `%d` is a whole number, `%s` a text and `%.2f` a number with two decimals.',
  code: R`<?php
$first = "asha";
$last = "Rao";
$full = ucfirst($first) . " " . $last;
echo "Hello $full, your name has ", strlen($full), " letters.\n";
echo 'In single quotes $full stays as it is.', "\n";
echo str_replace("Rao", "Patil", $full), "\n";

$price = 249.5;
$total = $price * 3;
printf("3 books cost Rs %.2f\n", $total);
echo number_format(1250000), "\n";
echo 7 / 2, " ", intdiv(7, 2), " ", 7 % 2, " ", 2 ** 10, "\n";`,
  task: 'Take 18 percent off `$total` and print the new price with two decimals.',
  q: [q('How do you join `$a` and `$b` as text?', ['$a + $b', '$a . $b', '$a & $b'], 1, 'Plus adds numbers. The dot joins texts.'),
      q('What does `echo \'$n\';` print when `$n` is 5?', ['5', '$n', "'5'"], 1, 'Single quotes do not look inside.'),
      q('What is `intdiv(17, 5)`?', ['3', '3.4', '2'], 0, 'It divides and drops the rest.')] },
{ id: 'php04', t: 'Input with readline', practise: ['php03'],
  b: '`readline("Your name: ")` prints the question and waits for the answer. The answer is always **text**.\n\n- `(int) "42"` turns text into a whole number, `(float) "2.5"` into a decimal.\n- `(int) "abc"` is `0`, without any warning. So check first.\n- `is_numeric($s)` tells you whether the text is a number.\n- `trim($s)` removes spaces at both ends.\n\n`readline` is for programs in the console. Web pages get their input from forms, which you meet in lesson 17.',
  code: R`<?php
$name = trim(readline("Your name: "));
$year = readline("Year of birth: ");

if (is_numeric($year)) {
    $age = 2026 - (int) $year;
    echo "$name, you turn $age in 2026.\n";
} else {
    echo "That is not a year.\n";
}`,
  stdin: 'Meena\n2007',
  task: 'Also ask for the height in metres and print it with one decimal.',
  q: [q('What type does `readline` give?', ['string', 'int', 'float'], 0, 'Whatever you type arrives as text.'),
      q('What is `(int) "12 rupees"`?', ['12', '0', T('An error')], 0, 'PHP reads the number at the beginning and drops the rest.'),
      q('Which test finds out whether `$s` is a number?', ['is_numeric($s)', 'number($s)', '$s == int'], 0, 'It gives true or false.')] },
{ id: 'php05', t: 'Decisions', practise: ['php04'],
  b: '`if (condition) { ... } elseif (...) { ... } else { ... }` runs one of the blocks.\n\n**Use three equal signs.** `===` asks whether value and type are the same. `==` first changes the types, so `"1" == "01"` is true, which surprises everybody. `!==` is the opposite.\n\nJoin conditions with `&&` (and), `||` (or) and `!` (not).\n\n`match` compares one value with several cases and gives back a result. It uses `===`, and `default` covers everything else.\n\nTwo short forms you will see everywhere:\n\n- `$x ? "yes" : "no"` chooses between two values.\n- `$a ?? "nothing"` takes `$a`, or the second value when `$a` does not exist or is `null`.',
  code: R`<?php
$marks = 82;

if ($marks >= 90) {
    $grade = "A";
} elseif ($marks >= 75) {
    $grade = "B";
} else {
    $grade = "C";
}
echo "Grade $grade\n";

$day = 6;
$plan = match ($day) {
    1, 2, 3, 4, 5 => "college",
    6 => "sports",
    default => "rest",
};
echo "Day $day: $plan\n";

echo $marks >= 40 ? "Passed\n" : "Try again\n";
echo $nickname ?? "No nickname", "\n";
var_dump("1" == "01", "1" === "01");`,
  task: 'Add a grade D below 50 and test it with a few marks.',
  q: [q('What does `===` compare?', [T('Only the value'), T('The value and the type'), T('Only the type')], 1, 'So 5 === "5" is false.'),
      q('What is `$city ?? "Pune"` when `$city` does not exist?', ['"Pune"', 'null', T('An error')], 0, 'The two question marks give a value for the empty case.'),
      q('What does `match` do when nothing fits and there is no `default`?', [T('It gives null'), T('It stops with an error'), T('It takes the first case')], 1, 'It throws an UnhandledMatchError, so no case is forgotten silently.')] },
{ id: 'php06', t: 'Loops', practise: ['php05'],
  b: 'A loop repeats a block.\n\n- `for ($i = 1; $i <= 5; $i++)` counts.\n- `while (condition)` repeats as long as the condition is true.\n- `do { ... } while (condition);` runs at least once.\n\n`break` leaves the loop. `continue` jumps to the next round.\n\n`$sum += $i` adds to a total, and `$text .= "a"` adds to the end of a text.\n\nA loop that never ends can be stopped with the Stop button. Usually the reason is that nothing inside changes the condition.',
  code: R`<?php
for ($i = 1; $i <= 5; $i++) {
    echo $i, " x 7 = ", $i * 7, "\n";
}

$sum = 0;
$n = 1;
while ($sum < 20) {
    $sum += $n;
    $n++;
}
echo "Sum: $sum\n";

for ($row = 1; $row <= 4; $row++) {
    if ($row === 2) {
        continue;
    }
    echo str_repeat("* ", $row), "\n";
}`,
  task: 'Print the numbers from 10 down to 1 in one line, and then `Go!`.',
  q: [q('How often does `for ($i = 0; $i < 4; $i++)` run?', ['4', '3', '5'], 0, 'For 0, 1, 2 and 3.'),
      q('What does `continue` do?', [T('It leaves the loop'), T('It goes to the next round'), T('It starts the loop again')], 1, 'The rest of this round is skipped.'),
      q('Which loop always runs at least once?', ['do ... while', 'while', 'for'], 0, 'Its condition is checked at the end.')] },
{ id: 'php07', t: 'Arrays', practise: ['php06', 'php07'],
  b: 'An array keeps many values under one name: `$marks = [82, 91, 67];`.\n\n- `$marks[0]` is the first one, because counting starts at 0.\n- `$marks[] = 75;` adds one at the end.\n- `count($marks)` is how many there are.\n- `foreach ($marks as $m)` goes through all of them.\n\nPHP brings many functions for arrays: `sort`, `rsort`, `array_sum`, `max`, `min`, `in_array`, `array_reverse`, `array_slice`.\n\n`implode(", ", $list)` joins an array to a text, and `explode(" ", $text)` cuts a text into an array.\n\n`print_r($list)` shows a whole array. An array given to another variable is **copied**, so changing the copy leaves the first one alone.',
  code: R`<?php
$marks = [82, 91, 67];
$marks[] = 75;

foreach ($marks as $i => $m) {
    echo $i + 1, ". $m\n";
}
echo "Average: ", array_sum($marks) / count($marks), "\n";

rsort($marks);
echo "Best first: ", implode(", ", $marks), "\n";
echo in_array(100, $marks) ? "Full marks!\n" : "Nobody has 100.\n";

$words = explode(" ", "learn a little every day");
print_r(array_slice($words, 0, 3));`,
  task: 'Make an array with five cities, sort it and print it with commas.',
  q: [q('What is the last element of an array with 5 values?', ['$a[5]', '$a[4]', '$a[-1]'], 1, 'Counting starts at 0.'),
      q('How do you add a value at the end?', ['$a[] = 5;', '$a + 5;', '$a = 5;'], 0, 'Empty brackets mean the next free place.'),
      q('What does `explode(",", "a,b,c")` give?', [T('A text without commas'), T('An array with three texts'), T('The number 3')], 1, 'implode is the way back.')] },
{ id: 'php08', t: 'Arrays with keys', practise: ['php08', 'php09'],
  b: 'The keys of an array can also be texts. Then it works like a table with two columns:\n\n`$age = ["Asha" => 19, "Ravi" => 21];`\n\n- `$age["Asha"]` is `19`, and `$age["Zoya"] = 20;` adds or changes.\n- `isset($age["Meena"])` asks whether the key exists.\n- `unset($age["Ravi"])` removes it.\n- `foreach ($age as $name => $years)` gives key and value.\n\nReading a key that does not exist gives a **warning** and `null`. Write `$age["Meena"] ?? 0` when you are not sure.\n\n`asort` sorts by value and keeps the keys, `arsort` the same from high to low, `ksort` sorts by key.\n\nArrays inside arrays are the usual form for records, such as rows of a database.',
  code: R`<?php
$age = ["Asha" => 19, "Ravi" => 21];
$age["Zoya"] = 20;

arsort($age);
foreach ($age as $name => $years) {
    echo str_pad($name, 8), $years, "\n";
}
echo "Meena: ", $age["Meena"] ?? "not known", "\n";

$students = [
    ["name" => "Asha", "marks" => 88],
    ["name" => "Ravi", "marks" => 74],
];
foreach ($students as $s) {
    echo "{$s['name']} has {$s['marks']} marks.\n";
}

$count = [];
foreach (str_split("banana") as $letter) {
    $count[$letter] = ($count[$letter] ?? 0) + 1;
}
print_r($count);`,
  task: 'Add a third student and print only those with more than 80 marks.',
  q: [q('How do you read the age of Asha?', ['$age->Asha', '$age["Asha"]', '$age(Asha)'], 1, 'The key stands in square brackets.'),
      q('Which function asks whether a key exists?', ['isset', 'exists', 'find'], 0, 'It is false for missing keys and for null.'),
      q('What does `arsort` do?', [T('It sorts by key'), T('It sorts by value, highest first, and keeps the keys'), T('It turns the array around')], 1, 'The r stands for reverse, the a for associative.')] },
{ id: 'php09', t: 'Functions', practise: ['php10'],
  b: 'A function gives a name to a piece of work:\n\n```\nfunction area(float $w, float $h): float\n{\n    return $w * $h;\n}\n```\n\nThe types before the names say what may come in, and the type after `:` says what comes out. A wrong value stops the program with a clear message.\n\n- A parameter can have a normal value: `int $times = 1`.\n- `?string` means a text or `null`. `int|float` means either of them.\n- With names you can skip parameters: `greet("Asha", loud: true)`.\n- `void` means that nothing comes back.\n\n**Variables inside a function are separate.** A function does not see the variables outside. Give it what it needs as parameters.\n\n`declare(strict_types=1);` in the first line makes PHP stricter: then `"5"` is not accepted as an `int`.',
  code: R`<?php
declare(strict_types=1);

function area(float $w, float $h): float
{
    return $w * $h;
}

function greet(string $name, string $word = "Hello", bool $loud = false): string
{
    $text = "$word, $name!";
    return $loud ? strtoupper($text) : $text;
}

function average(int ...$numbers): float
{
    return array_sum($numbers) / count($numbers);
}

echo area(4, 2.5), "\n";
echo greet("Asha"), "\n";
echo greet("Ravi", loud: true), "\n";
echo average(80, 90, 70), "\n";`,
  task: 'Write `isEven(int $n): bool` and print the result for 7 and 10.',
  q: [q('What does `: float` after the brackets mean?', [T('The function takes a float'), T('The function gives back a float'), T('The function is fast')], 1, 'It is the type of the result.'),
      q('Can a function read `$total` from outside?', [T('Yes, always'), T('No, it has to get it as a parameter'), T('Only in the evening')], 1, 'Its own variables are separate.'),
      q('What is `?string`?', [T('A text that may also be null'), T('A question'), T('An empty text')], 0, 'It is short for string|null.')] },
{ id: 'php10', t: 'Functions as values', practise: ['php12'],
  b: 'A function can be given to another function. The short form is the arrow function: `fn($x) => $x * 2`.\n\n- `array_map(fn($x) => $x * 2, $list)` changes every value.\n- `array_filter($list, fn($x) => $x > 50)` keeps some. The old keys stay, so use `array_values` when you need 0, 1, 2 again.\n- `usort($list, fn($a, $b) => $a["price"] <=> $b["price"])` sorts by your own rule.\n\nThe sign `<=>` gives -1, 0 or 1: smaller, equal or larger. Exchange `$a` and `$b` to sort from high to low.\n\nArrow functions see the variables around them. The long form `function ($x) use ($limit) { ... }` can have several lines, and it has to name what it needs after `use`.',
  code: R`<?php
$prices = [120, 45, 300, 80];

$withTax = array_map(fn($p) => $p * 1.18, $prices);
echo implode(", ", $withTax), "\n";

$limit = 100;
$cheap = array_values(array_filter($prices, fn($p) => $p < $limit));
echo implode(", ", $cheap), "\n";

$books = [
    ["name" => "Maths", "price" => 250],
    ["name" => "Hindi", "price" => 180],
    ["name" => "Physics", "price" => 320],
];
usort($books, fn($a, $b) => $a["price"] <=> $b["price"]);
echo implode(", ", array_column($books, "name")), "\n";

$add = function (int $x) use ($limit): int {
    $sum = $x + $limit;
    return $sum;
};
echo $add(5), "\n";`,
  task: 'Sort the books by name instead. `strcmp($a, $b)` or `<=>` both work with texts.',
  q: [q('What does `array_map` do?', [T('It draws a map'), T('It makes a new array with every value changed'), T('It removes values')], 1, 'The function is called once for each value.'),
      q('What is `3 <=> 8`?', ['-1', '0', '1'], 0, 'The left side is smaller.'),
      q('Which keys does `array_filter` keep?', [T('New ones from 0'), T('The old ones'), T('None')], 1, 'array_values counts them again from 0.')] },
{ id: 'php11', t: 'Hindi text and patterns', practise: ['php11', 'php13'],
  b: '`strlen` counts **bytes**, not letters. A letter of Hindi needs three bytes, so `strlen("नमस्ते")` is 18. For all languages use the functions that begin with `mb_`: `mb_strlen`, `mb_substr`, `mb_strtoupper`, `mb_str_split`.\n\n**Patterns** look for a form instead of a fixed text:\n\n- `\\d` is a digit, `\\w` a letter or digit, `\\s` a space, `.` anything.\n- `+` means one or more, `*` none or more, `{6}` exactly six.\n- `^` is the beginning and `$` the end.\n\nA pattern stands between two slashes: `"/^\\d{6}$/"` fits a PIN code.\n\n- `preg_match($pattern, $text)` tells whether it fits.\n- `preg_match_all($pattern, $text, $found)` collects all places.\n- `preg_replace($pattern, $new, $text)` exchanges them.\n\nThe letter `u` after the last slash makes patterns work with Hindi.',
  code: R`<?php
$word = "नमस्ते";
echo strlen($word), " bytes, ", mb_strlen($word), " signs\n";
echo mb_substr("भारत देश", 0, 4), "\n";

$pin = "411001";
echo preg_match("/^\d{6}$/", $pin) ? "PIN is fine\n" : "Not a PIN\n";

$text = "Call 98200 12345 or 98765 43210 today.";
preg_match_all("/\d{5} \d{5}/", $text, $found);
print_r($found[0]);

echo preg_replace("/\d/", "*", $text), "\n";
echo preg_replace("/\s+/u", " ", "बहुत    सारे   खाली"), "\n";`,
  task: 'Write a pattern for a vehicle number such as `MH 46 AB 1234` and test it.',
  q: [q('Why is `strlen("क")` 3?', [T('It counts bytes'), T('The letter has three parts'), T('It is a mistake in PHP')], 0, 'mb_strlen counts signs.'),
      q('Which pattern fits exactly four digits?', ['"/\\d{4}/"', '"/^\\d{4}$/"', '"/4\\d/"'], 1, 'Without ^ and $ it also fits inside longer numbers.'),
      q('What does `preg_replace` do?', [T('It finds text that fits and puts other text there'), T('It only counts'), T('It prints the text')], 0, 'It gives back the new text.')] },
{ id: 'php12', t: 'Files, CSV and JSON', practise: ['php14', 'php15'],
  b: 'Two functions do most of the work with files:\n\n- `file_put_contents("a.txt", $text)` writes a file. With `FILE_APPEND` it adds to the end.\n- `file_get_contents("a.txt")` reads all of it, and `file("a.txt", FILE_IGNORE_NEW_LINES)` gives an array of lines.\n\nCheck with `file_exists` before you read. The files appear in your project.\n\n**CSV** is a table as text, and every spreadsheet program can open it. `str_getcsv($line, escape: "")` cuts a line correctly, even when a value in quotes holds a comma.\n\n**JSON** is the form in which programs exchange data. `json_encode($data)` makes the text. `json_decode($text, true)` makes an array again. The `true` is important, otherwise you get objects.',
  code: R`<?php
file_put_contents("marks.csv", "Asha,88\nRavi,74\n");
file_put_contents("marks.csv", "Zoya,91\n", FILE_APPEND);

$total = 0;
$lines = file("marks.csv", FILE_IGNORE_NEW_LINES);
foreach ($lines as $line) {
    [$name, $marks] = str_getcsv($line, escape: "");
    echo "$name: $marks\n";
    $total += (int) $marks;
}
echo "Average: ", round($total / count($lines), 1), "\n";

$data = ["city" => "पुणे", "pins" => [411001, 411002]];
$json = json_encode($data, JSON_UNESCAPED_UNICODE);
echo $json, "\n";

$back = json_decode($json, true);
echo $back["pins"][1], "\n";
echo file_exists("missing.txt") ? "yes" : "no", "\n";`,
  task: 'Add a student to the file each time the program runs: ask for name and marks with `readline`.',
  q: [q('What does `FILE_APPEND` do?', [T('It adds to the end of the file'), T('It opens the file faster'), T('It deletes the file')], 0, 'Without it the old content is replaced.'),
      q('What does `json_decode($s, true)` give?', [T('A text'), T('An array'), T('A file')], 1, 'Without true it gives an object.'),
      q('Why use `str_getcsv` and not `explode(",", $line)`?', [T('It is shorter'), T('Values in quotes may hold commas'), T('explode is forbidden')], 1, 'For example "Rao, Asha",88.')] },
{ id: 'php13', t: 'Classes and objects', practise: ['php16'],
  b: 'A **class** is a plan for objects. It joins data and the functions that work with it.\n\n```\nclass Account\n{\n    public function __construct(private string $owner) { }\n}\n```\n\n- `new Account("Asha")` makes an object and calls `__construct`.\n- `$this->owner` is the property of this object. Note: no second dollar sign.\n- Outside you write `$account->deposit(500)`.\n- `private` hides a property, so that only the class can change it. `public` is open to everybody.\n\n`private` or `public` in front of a parameter of the constructor makes the property at the same time. A `readonly` property gets its value once and never changes.\n\nObjects are not copied when you give them away. Two variables can stand for the **same** object.',
  code: R`<?php
class Account
{
    private float $balance = 0;

    public function __construct(public readonly string $owner)
    {
    }

    public function deposit(float $amount): void
    {
        $this->balance += $amount;
    }

    public function withdraw(float $amount): bool
    {
        if ($amount > $this->balance) {
            return false;
        }
        $this->balance -= $amount;
        return true;
    }

    public function balance(): float
    {
        return $this->balance;
    }
}

$a = new Account("Asha");
$a->deposit(500);
echo $a->withdraw(900) ? "Paid\n" : "Not enough money\n";
$a->withdraw(120);
echo "$a->owner has {$a->balance()} rupees.\n";

$same = $a;
$same->deposit(100);
echo $a->balance(), "\n";`,
  task: 'Add a method `transfer(Account $to, float $amount): bool` and move money between two accounts.',
  q: [q('How do you reach a property inside the class?', ['$this->$balance', '$this->balance', 'this.balance'], 1, 'The dollar sign stands only before this.'),
      q('Who can change a `private` property?', [T('Everybody'), T('Only code inside the class'), T('Nobody')], 1, 'So the class can check every change.'),
      q('What does `$b = $a;` do when `$a` is an object?', [T('It copies the object'), T('Both names stand for the same object'), T('It deletes $a')], 1, 'Write clone $a for a copy.')] },
{ id: 'php14', t: 'Interfaces, inheritance and enums', practise: ['php16'],
  b: 'An **interface** is a promise: every class that `implements` it has these methods. Code that needs an area does not have to know which shape it gets.\n\n`class Square extends Rectangle` takes everything over from `Rectangle` and can change parts. `parent::__construct(...)` calls the method of the class above. An `abstract` class is only a base and cannot be made with `new`.\n\nAn **enum** is a type with a fixed list of values:\n\n`enum Status: string { case Open = "open"; case Done = "done"; }`\n\n- `Status::Open` is one of them, and `->value` is its text.\n- `Status::from("done")` finds the case for a text.\n- `Status::cases()` lists all.\n\nAn enum is safer than plain texts, because a spelling mistake is found at once.\n\n`static` methods belong to the class itself. You call them with `::`, without an object.',
  code: R`<?php
interface Shape
{
    public function area(): float;
}

class Rectangle implements Shape
{
    public function __construct(protected float $w, protected float $h)
    {
    }

    public function area(): float
    {
        return $this->w * $this->h;
    }
}

class Square extends Rectangle
{
    public function __construct(float $side)
    {
        parent::__construct($side, $side);
    }
}

class Circle implements Shape
{
    public function __construct(private float $r)
    {
    }

    public function area(): float
    {
        return M_PI * $this->r ** 2;
    }
}

foreach ([new Rectangle(4, 2), new Square(3), new Circle(1)] as $s) {
    printf("%s: %.2f\n", $s::class, $s->area());
}

enum Status: string
{
    case Open = "open";
    case Done = "done";

    public function label(): string
    {
        return match ($this) {
            Status::Open => "Still to do",
            Status::Done => "Finished",
        };
    }
}

echo Status::from("done")->label(), "\n";
echo count(Status::cases()), " cases\n";`,
  task: 'Add a class `Triangle` and a third case `Later` to the enum.',
  q: [q('What does an interface contain?', [T('Methods without their code'), T('Only variables'), T('A web page')], 0, 'The classes write the code.'),
      q('How do you call the constructor of the class above?', ['parent::__construct()', 'super()', 'base->new()'], 0, 'parent stands for the class after extends.'),
      q('What is `Status::Open->value` here?', ['"open"', '"Open"', '0'], 0, 'It is the text written after the equals sign.')] },
{ id: 'php15', t: 'Errors and exceptions', practise: ['php16'],
  b: 'PHP knows two kinds of trouble.\n\nA **warning** is printed, and the program goes on. Example: a key that does not exist. Do not ignore it, since the next line works with a wrong value.\n\nAn **exception** stops the program, unless you catch it:\n\n```\ntry {\n    risky();\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage();\n} finally {\n    echo "Always runs";\n}\n```\n\n- `throw new InvalidArgumentException("Text")` raises one yourself.\n- `$e->getMessage()`, `$e->getLine()` tell more.\n- `intdiv(5, 0)` throws a `DivisionByZeroError`, a wrong type throws a `TypeError`.\n- `Throwable` catches everything. Use it only at the outer edge of a program.\n\nMake your own kind with `class NotFound extends Exception { }`. Catch only what you can deal with, and never leave a `catch` empty.',
  code: R`<?php
class TooMuch extends Exception
{
}

function pay(float $money, float $price): float
{
    if ($price <= 0) {
        throw new InvalidArgumentException("The price must be more than 0");
    }
    if ($price > $money) {
        throw new TooMuch("You need " . ($price - $money) . " more");
    }
    return $money - $price;
}

foreach ([80, 0, 150] as $price) {
    try {
        $left = pay(100, $price);
        echo "Left: $left\n";
    } catch (TooMuch $e) {
        echo "Too much: ", $e->getMessage(), "\n";
    } catch (InvalidArgumentException $e) {
        echo "Wrong input: ", $e->getMessage(), "\n";
    } finally {
        echo "Checked $price\n";
    }
}

try {
    echo intdiv(5, 0);
} catch (DivisionByZeroError $e) {
    echo $e->getMessage(), " in line ", $e->getLine(), "\n";
}`,
  task: 'Remove one of the `catch` blocks and read how PHP reports an exception that nobody catches.',
  q: [q('When does the `finally` block run?', [T('Only after an exception'), T('Always'), T('Only without an exception')], 1, 'It is the place to tidy up.'),
      q('What happens after a warning?', [T('The program goes on'), T('The program stops'), T('The phone restarts')], 0, 'Often with a wrong value, so repair the reason.'),
      q('How do you raise an exception?', ['throw new Exception("Text");', 'raise Exception;', 'return Exception;'], 0, 'throw needs an object.')] },
{ id: 'php16', t: 'PHP in a web page', practise: ['php17'],
  b: 'Now PHP does what it was made for. A file can mix HTML and PHP: everything outside `<?php ... ?>` is sent to the browser as it is.\n\n- `<?= $name ?>` prints a value. It is short for `<?php echo $name ?>`.\n- Around HTML, `foreach (...):` with `<?php endforeach ?>` is easier to read than brackets. The same works for `if (...):`, `else:` and `endif`.\n\nThe browser never sees your PHP. It only gets the finished HTML.\n\n**One rule for life:** everything that comes from people or from a database goes through `htmlspecialchars()` before it is printed. It turns `<` into a harmless sign. Without it, somebody could put a script into your page.\n\nTap Run. The app starts a small web server on your phone and opens the page in the preview.',
  code: { 'index.php': R`<?php
$title = "Science fair";
$teams = [
    ["name" => "Solar oven", "points" => 42],
    ["name" => "Water filter", "points" => 57],
    ["name" => "<b>Tricky</b> team", "points" => 31],
];
usort($teams, fn($a, $b) => $b["points"] <=> $a["points"]);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= $title ?></title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1><?= $title ?></h1>
  <table>
    <tr><th>Team</th><th>Points</th></tr>
    <?php foreach ($teams as $t): ?>
      <tr>
        <td><?= htmlspecialchars($t["name"]) ?></td>
        <td><?= $t["points"] ?></td>
      </tr>
    <?php endforeach ?>
  </table>
  <?php if (count($teams) > 2): ?>
    <p><?= count($teams) ?> teams take part.</p>
  <?php endif ?>
  <p>Made on <?= date("j F Y") ?></p>
</body>
</html>
`, 'style.css': 'body { font-family: sans-serif; padding: 16px; color: #14213d; }\ntable { border-collapse: collapse; }\nth, td { border: 1px solid #b8c0d0; padding: 8px 14px; text-align: left; }\nth { background: #e8edf6; }\n' },
  task: 'Remove `htmlspecialchars` from the name and look at the third team. Then put it back and mark the winner in bold.',
  q: [q('What does the browser get?', [T('The PHP code'), T('Only the HTML that PHP made'), T('Both')], 1, 'PHP runs on the server.'),
      q('What is `<?= $x ?>`?', [T('A comparison'), T('Short for echo $x'), T('A comment')], 1, 'It prints one value into the page.'),
      q('Why `htmlspecialchars`?', [T('It makes text larger'), T('It keeps foreign text from becoming HTML or a script'), T('It translates text')], 1, 'This attack is called cross-site scripting, XSS.')] },
{ id: 'php17', t: 'Forms', practise: ['php18'],
  b: 'A form sends what people type to a PHP file.\n\n- `method="get"` puts the values into the address: `search.php?word=php`. PHP finds them in `$_GET["word"]`. Good for searching.\n- `method="post"` sends them out of sight. PHP finds them in `$_POST`. Use it whenever something is saved or changed.\n\nThe `name` of a field becomes the key.\n\nOften one file shows the form and also receives it. `$_SERVER["REQUEST_METHOD"] === "POST"` tells which of the two is happening.\n\n**Never trust the input.** `required` and `type="number"` only help honest visitors. Check everything again in PHP: is it there, is it a number, is it in the right range? `filter_var($mail, FILTER_VALIDATE_EMAIL)` checks an email address.\n\nKeep what the person typed when there is a mistake. Nobody likes to fill in a form twice.',
  code: { 'index.php': R`<?php
$errors = [];
$name = trim($_POST["name"] ?? "");
$age = $_POST["age"] ?? "";
$done = false;

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if ($name === "") {
        $errors[] = "Please write your name.";
    }
    if (!is_numeric($age) || $age < 5 || $age > 100) {
        $errors[] = "The age must be between 5 and 100.";
    }
    $done = !$errors;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Join the club</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Join the coding club</h1>
  <?php if ($done): ?>
    <p>Welcome, <?= htmlspecialchars($name) ?>! In ten years you will be <?= $age + 10 ?>.</p>
    <p><a href="index.php">Add another person</a></p>
  <?php else: ?>
    <?php foreach ($errors as $e): ?>
      <p class="bad"><?= $e ?></p>
    <?php endforeach ?>
    <form method="post">
      <label>Name <input name="name" value="<?= htmlspecialchars($name) ?>"></label>
      <label>Age <input name="age" inputmode="numeric" value="<?= htmlspecialchars($age) ?>"></label>
      <button>Join</button>
    </form>
  <?php endif ?>
</body>
</html>
`, 'style.css': 'body { font-family: sans-serif; padding: 16px; color: #14213d; }\nlabel { display: block; margin: 12px 0; }\ninput { display: block; font-size: 16px; padding: 8px; }\nbutton { font-size: 16px; padding: 10px 18px; }\n.bad { color: #a4161a; }\n' },
  task: 'Add a field for the email address and check it with `filter_var`.',
  q: [q('Where does PHP put values sent with `method="post"`?', ['$_POST', '$_GET', '$_FORM'], 0, 'Values from the address are in $_GET.'),
      q('A field is `<input name="city">`. How do you read it?', ['$_POST["city"]', '$city', '$_POST->input'], 0, 'The name is the key.'),
      q('Is `required` in the HTML enough?', [T('Yes'), T('No, PHP has to check again'), T('Only on phones')], 1, 'Anybody can send a request without your form.')] },
{ id: 'php18', t: 'Cookies, sessions and redirects', practise: ['php18'],
  b: 'Every request starts from nothing. PHP forgets all variables when the page is finished. To remember a visitor you need help.\n\nA **cookie** is a small text that the browser keeps and sends along each time: `setcookie("theme", "dark", time() + 86400);`. The next request finds it in `$_COOKIE`. People can change cookies, so nothing secret belongs there.\n\nA **session** keeps the data on the server and gives the browser only a number. Write `session_start();` at the top of every page that needs it. Then `$_SESSION` is an array that stays.\n\n**Redirect after saving.** `header("Location: index.php"); exit;` sends the browser to another page. After a form is saved you should always do it, otherwise reloading sends the form again.\n\n`header`, `setcookie` and `session_start` must come **before** any output, even before an empty line.',
  code: { 'index.php': R`<?php
session_start();
$_SESSION["cart"] ??= [];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (isset($_POST["add"])) {
        $item = $_POST["add"];
        $_SESSION["cart"][$item] = ($_SESSION["cart"][$item] ?? 0) + 1;
    } else {
        $_SESSION["cart"] = [];
    }
    header("Location: index.php");
    exit;
}
$shop = ["Notebook" => 40, "Pen" => 10, "Eraser" => 5];
$total = 0;
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Small shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Small shop</h1>
  <form method="post">
    <?php foreach ($shop as $item => $price): ?>
      <button name="add" value="<?= $item ?>"><?= $item ?>, Rs <?= $price ?></button>
    <?php endforeach ?>
  </form>
  <h2>Your cart</h2>
  <?php foreach ($_SESSION["cart"] as $item => $n): ?>
    <?php $total += $n * ($shop[$item] ?? 0) ?>
    <p><?= $n ?> x <?= htmlspecialchars($item) ?></p>
  <?php endforeach ?>
  <p><b>Total: Rs <?= $total ?></b></p>
  <form method="post"><button name="clear">Empty the cart</button></form>
</body>
</html>
`, 'style.css': 'body { font-family: sans-serif; padding: 16px; color: #14213d; }\nbutton { font-size: 16px; padding: 10px 14px; margin: 4px 4px 4px 0; }\n' },
  task: 'Count in the session how often the page was opened and show the number.',
  q: [q('Where are the data of a session kept?', [T('In the browser'), T('On the server'), T('In the address')], 1, 'The browser only has the number of the session.'),
      q('Why redirect after a form was saved?', [T('It looks better'), T('So that reloading does not save it again'), T('PHP demands it')], 1, 'This is called post, redirect, get.'),
      q('What does "headers already sent" mean?', [T('Something was printed before header() was called'), T('The page is too long'), T('The session is full')], 0, 'Even one empty line before <?php counts as output.')] },
{ id: 'php19', t: 'A database with PDO', practise: ['php19'],
  b: 'PDO is the usual way from PHP to a database. In this app it works with **SQLite**, a real SQL database in one file. With MySQL on a server only the first line is different.\n\n- `new PDO("sqlite:shop.db")` opens the file, or makes it.\n- `$db->exec($sql)` runs a command without input.\n- `$db->query($sql)` gives rows that you can use with `foreach`.\n\n**With values from outside, always `prepare`:**\n\n```\n$st = $db->prepare("SELECT * FROM books WHERE title = ?");\n$st->execute([$title]);\n$rows = $st->fetchAll();\n```\n\nThe question mark keeps the value apart from the command. If you glue the value into the SQL text yourself, somebody can type SQL into your form and read or delete everything. This is called **SQL injection**, and it is one of the most common holes in websites.\n\n`PDO::FETCH_ASSOC` gives rows as arrays with the column names as keys.',
  code: R`<?php
$db = new PDO("sqlite::memory:"); // a database that lives only during this run
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

$db->exec("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, price INTEGER)");

$add = $db->prepare("INSERT INTO books (title, price) VALUES (?, ?)");
foreach ([["Godan", 180], ["Malgudi Days", 250], ["Wings of Fire", 300]] as $book) {
    $add->execute($book);
}
echo "Last id: ", $db->lastInsertId(), "\n";

$st = $db->prepare("SELECT title, price FROM books WHERE price <= :max ORDER BY price");
$st->execute(["max" => 250]);
foreach ($st->fetchAll() as $row) {
    echo "{$row['title']}: Rs {$row['price']}\n";
}

$evil = "x' OR '1'='1";
$st = $db->prepare("SELECT count(*) FROM books WHERE title = ?");
$st->execute([$evil]);
echo "Found with the evil text: ", $st->fetchColumn(), "\n";`,
  task: 'Change `sqlite::memory:` to `sqlite:books.db`, open it as a project and run it twice. What happens to the ids?',
  q: [q('How do you give a value from a form to SQL?', [T('Join it into the text with a dot'), T('With prepare and execute'), T('With echo')], 1, 'Then it can never become a command.'),
      q('What does `fetchAll()` give?', [T('An array with all rows'), T('The first row'), T('The number of rows')], 0, 'fetch() gives one row at a time.'),
      q('What is SQL injection?', [T('A faster kind of query'), T('Somebody puts SQL into an input field'), T('A backup')], 1, 'Prepared statements stop it.')] },
{ id: 'php20', t: 'A small web app', practise: ['php19', 'php20'],
  b: 'All parts together: a list of tasks that stays, with a form, a database and more than one file.\n\n- `db.php` opens the database and makes the table if it is missing. `require "db.php";` takes it into another file. `require` stops when the file is missing, `include` only warns.\n- `index.php` handles the form at the top and shows the page below. This order matters: first work, then output.\n- `htmlspecialchars` for every text, `prepare` for every value, a redirect after every change.\n\nLarger sites use a **framework** such as Laravel or Symfony. They bring ready parts for exactly these jobs: routes, database, forms, login. What you know now is what happens inside them.\n\nFor logins PHP has `password_hash($pw, PASSWORD_DEFAULT)` and `password_verify($pw, $hash)`. Never keep a password as plain text. The ready example **Notes with login in PHP** shows how it works.\n\nTo put a site online you need a host with PHP. Export the project as ZIP and upload it there.',
  code: { 'index.php': R`<?php
require "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $text = trim($_POST["text"] ?? "");
    if ($text !== "") {
        $db->prepare("INSERT INTO tasks (text) VALUES (?)")->execute([$text]);
    } elseif (isset($_POST["done"])) {
        $db->prepare("UPDATE tasks SET done = 1 - done WHERE id = ?")->execute([$_POST["done"]]);
    }
    header("Location: index.php");
    exit;
}
$tasks = $db->query("SELECT * FROM tasks ORDER BY done, id DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tasks</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Tasks</h1>
  <form method="post">
    <input name="text" placeholder="What is next?" aria-label="New task">
    <button>Add</button>
  </form>
  <form method="post">
    <?php foreach ($tasks as $t): ?>
      <p class="<?= $t["done"] ? "done" : "" ?>">
        <button name="done" value="<?= $t["id"] ?>"><?= $t["done"] ? "Undo" : "Done" ?></button>
        <?= htmlspecialchars($t["text"]) ?>
      </p>
    <?php endforeach ?>
  </form>
  <?php if (!$tasks): ?>
    <p>Nothing to do. Add your first task.</p>
  <?php endif ?>
</body>
</html>
`, 'db.php': R`<?php
$db = new PDO("sqlite:" . __DIR__ . "/tasks.db");
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$db->exec("CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    text TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
)");
`, 'style.css': 'body { font-family: sans-serif; padding: 16px; color: #14213d; }\ninput { font-size: 16px; padding: 9px; }\nbutton { font-size: 15px; padding: 8px 12px; }\n.done { color: #6b7280; text-decoration: line-through; }\n' },
  task: 'Add a button that deletes a task: a `DELETE` with `prepare`, and then the redirect.',
  q: [q('What does `require "db.php";` do?', [T('It takes the code of that file into this one'), T('It downloads a file'), T('It opens a new page')], 0, 'If the file is missing, the program stops.'),
      q('What belongs at the top of a page file?', [T('The work with form and database, before any output'), T('The closing tags'), T('Only comments')], 0, 'After output it is too late for redirects and cookies.'),
      q('How do you keep passwords?', [T('As plain text'), T('With password_hash'), T('In a cookie')], 1, 'Then nobody can read them, not even you.')] },
];
