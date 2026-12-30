// 20 Go lessons, in English. Every example is run by test/content.mjs.
// The right answer moves to a place that depends on the question, so it is not always in the middle.
const q = (ask, options, right, why) => { const o = [...options]; const to = [...ask].reduce((n, c) => n + c.charCodeAt(0), 0) % o.length; [o[right], o[to]] = [o[to], o[right]]; return [ask, '', o, to, why, '']; };
const T = (s) => [s]; // an answer in words; a plain string is shown as code
const R = String.raw;
export const GO = [
{ id: 'go01', t: 'Your first Go program', practise: ['go01'],
  b: 'Go was made at Google for programs that serve millions of people. Docker, Kubernetes and many payment systems are written in it. It is a small language: you can learn all of it in a few weeks.\n\nEvery program has the same frame:\n\n- `package main` says that this is a program that can be started.\n- `import "fmt"` takes in the package for printing.\n- `func main()` is where the program begins.\n\n`fmt.Println(...)` prints its values with spaces between them and a new line at the end.\n\nThere are no semicolons at the ends of lines. The bracket `{` must stand on the same line as `func main()`, otherwise the program does not compile.\n\nThis app uses the real Go compiler. **Format code** in the menu puts everything into the usual form and also adds missing imports.',
  code: R`package main

import "fmt"

// My first Go program
func main() {
	fmt.Println("Namaste, world!")
	fmt.Println("7 + 5 =", 7+5)

	city := "Pune"
	fmt.Println("I live in", city)
}`,
  task: 'Print two more lines: your name and your college.',
  q: [q('Where does a Go program begin?', ['func main()', 'package fmt', 'import "fmt"'], 0, 'The function main in the package main is started first.'),
      q('What does `fmt.Println` add by itself?', [T('Spaces between the values and a new line'), T('A semicolon'), T('Quotes around text')], 0, 'So you do not have to write \\n.'),
      q('Where does the `{` of a function belong?', [T('On a line of its own'), T('On the same line as func'), T('It does not matter')], 1, 'On a new line the program does not compile.')] },
{ id: 'go02', t: 'Variables and types', practise: ['go02'],
  b: 'The short way to make a variable is `:=`. Go sees the type by itself:\n\n- `name := "Asha"` is a `string`\n- `age := 19` is an `int`\n- `marks := 87.5` is a `float64`\n- `passed := true` is a `bool`\n\nThe long way names the type: `var total int`. Without a value it gets its **zero value**: `0`, `""` or `false`. In Go there are no empty variables with rubbish inside.\n\nAfter that, change it with `=`: `age = 20`. A second `:=` for the same name is a mistake. The type never changes, so `age = "twenty"` does not compile.\n\n**Go does not allow unused variables or imports.** The program does not even start. It feels strict at first, but it finds many slips.\n\nA fixed value is a constant: `const tax = 18`.',
  code: R`package main

import "fmt"

const tax = 18

func main() {
	name := "Asha"
	age := 19
	marks := 87.5
	var passed bool
	var visits int

	age = age + 1
	marks += 2
	passed = marks >= 40
	visits++

	fmt.Println(name, "is", age, "years old.")
	fmt.Println("Marks:", marks, "Passed:", passed, "Visits:", visits)
	fmt.Printf("%T %T %T %T\n", name, age, marks, passed)
	fmt.Println("Tax:", tax, "percent")
}`,
  task: 'Add a variable that you never use and read what the compiler says. Then print it.',
  q: [q('What does `count := 5` do?', [T('It compares count with 5'), T('It makes a new variable with the value 5'), T('It changes an old variable')], 1, 'For an old variable you write = only.'),
      q('What is the value of `n` after `var n int`?', ['0', 'nil', T('Something random')], 0, 'Every type has a zero value.'),
      q('What happens with an unused variable?', [T('Nothing'), T('A warning'), T('The program does not compile')], 2, 'The same is true for unused imports.')] },
{ id: 'go03', t: 'Numbers and text', practise: ['go02'],
  b: 'Go never mixes types by itself. `int` and `float64` cannot be added before you change one of them:\n\n`average := float64(sum) / 3`\n\n- `7 / 2` is `3`, because both are whole numbers. `7.0 / 2` is `3.5`.\n- `7 % 2` is the rest, `1`.\n- For powers and roots there is the package `math`: `math.Pow(2, 10)`, `math.Sqrt(2)`, `math.Round(x)`.\n\nTexts are joined with `+`: `"Hello " + name`. A number has to become a text first.\n\n`fmt.Printf` prints with a pattern:\n\n- `%d` whole number, `%.2f` two decimals\n- `%s` text, `%q` text in quotes\n- `%v` any value, `%T` its type\n\nIt does not add a new line, so write `\\n` at the end. `fmt.Sprintf` works the same way, but gives the text back instead of printing it.\n\nThe package `strconv` changes between text and number: `strconv.Itoa(42)` gives `"42"`.',
  code: R`package main

import (
	"fmt"
	"math"
	"strconv"
	"strings"
)

func main() {
	a, b := 7, 2
	fmt.Println(a/b, a%b, float64(a)/float64(b))
	fmt.Println(math.Pow(2, 10), math.Sqrt(2))

	price := 249.5
	total := price * 3
	fmt.Printf("%d books cost Rs %.2f\n", 3, total)

	name := "asha"
	full := strings.ToUpper(name[:1]) + name[1:] + " Rao"
	fmt.Println("Hello " + full + "!")

	line := fmt.Sprintf("%s has %d letters", full, len(full))
	fmt.Println(line, "and room "+strconv.Itoa(12))
}`,
  task: 'Take 18 percent off `total` and print the new price with two decimals.',
  q: [q('What is `9 / 2` in Go?', ['4', '4.5', '5'], 0, 'Two whole numbers give a whole number.'),
      q('How do you divide the int `sum` by the int `n` with decimals?', ['float64(sum) / float64(n)', 'sum / n', 'float(sum / n)'], 0, 'Change both before the division.'),
      q('Which sign in `Printf` stands for any value?', ['%v', '%a', '%d'], 0, 'v is for value. %d is only for whole numbers.')] },
{ id: 'go04', t: 'Input', practise: ['go03'],
  b: '`fmt.Scan(&n)` waits for a value and stores it in `n`. The sign `&` gives Scan the place of the variable, so that it can write there. You meet it again in the lesson on pointers.\n\n- `fmt.Scan(&a, &b)` reads several values, separated by spaces or new lines.\n- It reads **words**. For a whole line with spaces use a scanner:\n\n```\nin := bufio.NewScanner(os.Stdin)\nin.Scan()\nname := in.Text()\n```\n\n`Scan` gives back two things: how many values it read, and an **error**. When somebody types `abc` for a number, the error says so. `nil` means that there was no error.\n\n`_` stands for a value that you do not need.\n\nTip: use either `fmt.Scan` or a scanner in one program, not both, since each may read ahead.',
  code: R`package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	in := bufio.NewScanner(os.Stdin)

	fmt.Print("Your full name: ")
	in.Scan()
	name := strings.TrimSpace(in.Text())

	fmt.Print("Year of birth: ")
	in.Scan()
	year, err := strconv.Atoi(in.Text())

	if err != nil {
		fmt.Println("That is not a year.")
		return
	}
	fmt.Printf("%s, you turn %d in 2026.\n", name, 2026-year)
}`,
  stdin: 'Meena Shah\n2007',
  task: 'Also ask for the height in metres and print it with one decimal. `strconv.ParseFloat(text, 64)` reads a decimal number.',
  q: [q('Why `&` in `fmt.Scan(&n)`?', [T('Scan needs the place of the variable to write into it'), T('It means "and"'), T('It makes reading faster')], 0, 'Without it Scan would only get a copy of the value.'),
      q('Which one reads a whole line with spaces?', ['fmt.Scan(&s)', 'scanner.Text()', 'len(s)'], 1, 'fmt.Scan stops at the first space.'),
      q('What does `err == nil` mean?', [T('There was no error'), T('The error is unknown'), T('The input was empty')], 0, 'nil stands for nothing.')] },
{ id: 'go05', t: 'Decisions', practise: ['go04'],
  b: '`if` needs no round brackets around the condition, but always curly ones around the block. `else` stands on the same line as the `}` before it.\n\nJoin conditions with `&&` (and), `||` (or) and `!` (not).\n\nVery common in Go is an `if` with a short statement first:\n\n`if n, err := strconv.Atoi(s); err == nil { ... }`\n\nThe variables `n` and `err` exist only inside this `if`.\n\n`switch` compares one value with several cases. It stops after the case that fits, so no `break` is needed. One case can hold several values: `case 6, 7:`.\n\nA `switch` without a value is a tidy way to write many `else if`.',
  code: R`package main

import (
	"fmt"
	"strconv"
)

func main() {
	marks := 82

	switch {
	case marks >= 90:
		fmt.Println("Grade A")
	case marks >= 75:
		fmt.Println("Grade B")
	default:
		fmt.Println("Grade C")
	}

	day := 6
	switch day {
	case 6, 7:
		fmt.Println("Weekend")
	default:
		fmt.Println("College")
	}

	for _, text := range []string{"42", "abc"} {
		if n, err := strconv.Atoi(text); err == nil {
			fmt.Println(n, "doubled is", n*2)
		} else {
			fmt.Println(text, "is not a number")
		}
	}

	if marks >= 40 && marks <= 100 {
		fmt.Println("Passed")
	}
}`,
  task: 'Add a grade D below 50 and test it with a few marks.',
  q: [q('Which line is right?', ['if (x > 3) x++', 'if x > 3 { x++ }', 'if x > 3 then x++'], 1, 'The curly brackets are always needed.'),
      q('What happens after a case of `switch` that fits?', [T('The next case runs too'), T('The switch is finished'), T('The program ends')], 1, 'Go needs no break there.'),
      q('Where does `n` exist after `if n := f(); n > 0 { }`?', [T('Everywhere in the function'), T('Only in this if and its else'), T('Nowhere')], 1, 'This keeps names short-lived and tidy.')] },
{ id: 'go06', t: 'Loops', practise: ['go05', 'go06'],
  b: 'Go has only one word for loops: `for`. It has several forms.\n\n- `for i := range 5` runs for 0, 1, 2, 3 and 4.\n- `for i := 1; i <= 5; i++` counts the way you like.\n- `for sum < 100` repeats as long as the condition is true.\n- `for { ... }` runs without end, until `break`.\n- `for i, v := range list` goes through a list with place and value.\n\n`break` leaves the loop. `continue` jumps to the next round.\n\n`i++` is a statement of its own. You cannot write `x = i++`.\n\nA loop that never ends can be stopped with the Stop button.',
  code: R`package main

import (
	"fmt"
	"strings"
)

func main() {
	for i := 1; i <= 5; i++ {
		fmt.Printf("%d x 7 = %d\n", i, i*7)
	}

	sum, n := 0, 1
	for sum < 20 {
		sum += n
		n++
	}
	fmt.Println("Sum:", sum)

	for row := range 5 {
		if row == 2 {
			continue
		}
		fmt.Println(strings.Repeat("* ", row+1))
	}

	for i, fruit := range []string{"mango", "guava"} {
		fmt.Println(i, fruit)
	}
}`,
  task: 'Print the numbers from 10 down to 1 in one line, and then `Go!`.',
  q: [q('Which numbers does `for i := range 3` give?', ['0 1 2', '1 2 3', '0 1 2 3'], 0, 'It counts from 0 and stops before 3.'),
      q('How do you write "while x > 0" in Go?', ['while x > 0 { }', 'for x > 0 { }', 'loop x > 0 { }'], 1, 'for is the only word for loops.'),
      q('What does `continue` do?', [T('It leaves the loop'), T('It goes to the next round'), T('It waits')], 1, 'The rest of this round is skipped.')] },
{ id: 'go07', t: 'Functions', practise: ['go07', 'go12'],
  b: 'The type stands after the name, and the type of the result at the end:\n\n```\nfunc area(w, h float64) float64 {\n\treturn w * h\n}\n```\n\n**A function can give back several values.** This is how Go reports trouble: the last value is an error.\n\n`q, err := divide(7, 0)`\n\nThe caller looks at `err` first and uses the other value only when `err` is `nil`. You will write `if err != nil` very often.\n\n- `func sum(nums ...int) int` takes any number of values.\n- `defer` runs a line when the function ends, no matter how. It is used to close files.\n- Variables inside a function are not seen outside.\n\nA name with a **capital first letter** can be used by other packages, a small one cannot. That is why it is `fmt.Println` and not `fmt.println`.',
  code: R`package main

import (
	"errors"
	"fmt"
)

func area(w, h float64) float64 {
	return w * h
}

func divide(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("cannot divide by zero")
	}
	return a / b, nil
}

func sum(nums ...int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

func main() {
	defer fmt.Println("Goodbye")

	fmt.Println(area(4, 2.5), sum(80, 90, 70))

	for _, b := range []int{2, 0} {
		if q, err := divide(7, b); err != nil {
			fmt.Println("Problem:", err)
		} else {
			fmt.Println("Result:", q)
		}
	}
}`,
  task: 'Write `func minMax(nums ...int) (int, int)` that gives back the smallest and the largest number.',
  q: [q('What does `func f(a, b int) (int, error)` give back?', [T('One value'), T('Two values: a number and an error'), T('Nothing')], 1, 'The caller writes n, err := f(1, 2).'),
      q('When does a line with `defer` run?', [T('At once'), T('When the function ends'), T('Never, if there is an error')], 1, 'Even when the function returns early.'),
      q('Which function can other packages call?', ['func total()', 'func Total()', 'func _total()'], 1, 'The capital letter makes it visible.')] },
{ id: 'go08', t: 'Slices', practise: ['go06', 'go08'],
  b: 'A **slice** is a list that can grow: `marks := []int{82, 91, 67}`.\n\n- `marks[0]` is the first one, `len(marks)` how many there are.\n- `marks = append(marks, 75)` adds one. Do not forget the `marks =` in front.\n- `marks[1:3]` is a part: from place 1 up to, but not including, 3.\n- `make([]int, 5)` makes a slice with five zeros.\n\nReading behind the end stops the program with `index out of range`.\n\nThe package `slices` has the usual helpers: `slices.Sort`, `slices.Contains`, `slices.Max`, `slices.Reverse`, `slices.Index`.\n\n**A part shares its memory with the whole.** When you change `part[0]`, the first list changes too. `slices.Clone(list)` makes a real copy.',
  code: R`package main

import (
	"fmt"
	"slices"
)

func main() {
	marks := []int{82, 91, 67}
	marks = append(marks, 75, 88)

	total := 0
	for i, m := range marks {
		fmt.Printf("%d. %d\n", i+1, m)
		total += m
	}
	fmt.Println("Average:", float64(total)/float64(len(marks)))

	sorted := slices.Clone(marks)
	slices.Sort(sorted)
	fmt.Println("Sorted:", sorted, "Best:", slices.Max(marks))
	fmt.Println("Before:", marks, slices.Contains(marks, 100))

	part := marks[1:3]
	part[0] = 0
	fmt.Println("Part:", part, "Whole:", marks)

	table := make([][]int, 3)
	for i := range table {
		table[i] = []int{i, i * i}
	}
	fmt.Println(table)
}`,
  task: 'Print the three best marks. Sort a copy, then turn it around with `slices.Reverse`.',
  q: [q('How do you add 5 to the slice `a`?', ['a.append(5)', 'a = append(a, 5)', 'append(a, 5)'], 1, 'append gives back the longer slice.'),
      q('What is `a[1:3]` for `a := []int{10, 20, 30, 40}`?', ['[20 30]', '[10 20 30]', '[20 30 40]'], 0, 'The second number is not included.'),
      q('What does `b := a[:2]` share with `a`?', [T('Nothing'), T('The same memory'), T('Only the length')], 1, 'Use slices.Clone for an own copy.')] },
{ id: 'go09', t: 'Maps', practise: ['go09', 'go10'],
  b: 'A **map** finds a value by its key: `age := map[string]int{"Asha": 19}`.\n\n- `age["Ravi"] = 21` adds or changes.\n- `delete(age, "Ravi")` removes.\n- `len(age)` counts.\n\nA key that does not exist gives the zero value, here `0`. To know whether it is really there, ask for two values:\n\n`years, ok := age["Meena"]`\n\n`ok` is `false` when the key is missing. The zero value makes counting short: `count[word]++` works from the first time on.\n\n**The order of a map is random**, and it changes from run to run. For a fixed order sort the keys: `slices.Sorted(maps.Keys(age))`.\n\nA map made with `var m map[string]int` is `nil`: you can read it, but writing stops the program. Use `make(map[string]int)` or `{}`.',
  code: R`package main

import (
	"fmt"
	"maps"
	"slices"
	"strings"
)

func main() {
	age := map[string]int{"Asha": 19, "Ravi": 21}
	age["Zoya"] = 20

	for _, name := range slices.Sorted(maps.Keys(age)) {
		fmt.Printf("%-6s %d\n", name, age[name])
	}

	if years, ok := age["Meena"]; ok {
		fmt.Println("Meena is", years)
	} else {
		fmt.Println("Meena is not in the list.")
	}

	count := map[string]int{}
	for _, word := range strings.Fields("the cat and the dog and the bird") {
		count[word]++
	}
	fmt.Println(count["the"], count["and"], count["fish"], len(count))

	delete(age, "Ravi")
	fmt.Println(age)
}`,
  task: 'Count the letters of `banana` in a map and print them in the order of the alphabet.',
  q: [q('What gives `m["x"]` when the key is missing in a `map[string]int`?', ['0', 'nil', T('The program stops')], 0, 'Use v, ok := m["x"] to know for sure.'),
      q('In which order does `range` go through a map?', [T('In the order of adding'), T('In the order of the alphabet'), T('In a random order')], 2, 'Sort the keys when the order matters.'),
      q('Which map can you write to?', ['var m map[string]int', 'm := map[string]int{}', 'var m *map[string]int'], 1, 'The first one is nil until you make it.')] },
{ id: 'go10', t: 'Text, bytes and runes', practise: ['go11'],
  b: 'A string in Go is a row of **bytes** in the form UTF-8. A letter of English is one byte, a letter of Hindi three. So `len("नमस्ते")` is 18.\n\nA whole sign is called a **rune**. `range` over a string gives runes, and `[]rune(s)` makes a list of them that you can cut and count.\n\nThe package `strings` has what you need every day:\n\n- `strings.Fields(s)` cuts at spaces, `strings.Split(s, ",")` at a sign\n- `strings.Join(list, ", ")` joins\n- `Contains`, `HasPrefix`, `Index`, `ReplaceAll`, `ToUpper`, `TrimSpace`\n\nStrings cannot be changed. For a long text that grows piece by piece use a `strings.Builder`, which is much faster than `+` in a loop.\n\nText between back quotes is taken as it is, with new lines and backslashes.',
  code: R`package main

import (
	"fmt"
	"strings"
)

func main() {
	word := "नमस्ते"
	runes := []rune(word)
	fmt.Println(len(word), "bytes,", len(runes), "runes")

	for i, r := range "aé한" {
		fmt.Printf("byte %d: %c\n", i, r)
	}

	line := " Pune, Mumbai ,Nashik "
	var cities []string
	for _, c := range strings.Split(line, ",") {
		cities = append(cities, strings.TrimSpace(c))
	}
	fmt.Println(strings.Join(cities, " | "), strings.HasPrefix(cities[0], "Pu"))

	var b strings.Builder
	for i := range 5 {
		fmt.Fprintf(&b, "%d,", i*i)
	}
	fmt.Println(strings.TrimSuffix(b.String(), ","))

	fmt.Println(strings.Map(func(r rune) rune {
		if r >= '0' && r <= '9' {
			return '*'
		}
		return r
	}, "Call 98200 now"))
}`,
  task: 'Write a loop that counts the vowels in a sentence. `strings.ContainsRune("aeiou", r)` helps.',
  q: [q('What does `len("क")` give?', ['3', '1', '2'], 0, 'len counts bytes. Use []rune(s) to count signs.'),
      q('What is a rune?', [T('A whole sign, such as न'), T('A byte'), T('A kind of string')], 0, 'It is a number from the Unicode table, an int32.'),
      q('Which one builds a long text quickly?', ['strings.Builder', 's = s + "x"', 'fmt.Println'], 0, 'Joining with + copies the whole text each time.')] },
{ id: 'go11', t: 'Structs and methods', practise: ['go14', 'go15'],
  b: 'A **struct** joins values that belong together:\n\n```\ntype Student struct {\n\tName  string\n\tMarks int\n}\n```\n\n`s := Student{Name: "Asha", Marks: 82}` makes one, and `s.Marks` reads a field.\n\nA **method** is a function that belongs to a type. The part in front of the name is the receiver:\n\n`func (s Student) Passed() bool { return s.Marks >= 40 }`\n\nIt is called as `s.Passed()`.\n\n**With a star the method can change the value:** `func (a *Account) Deposit(x int)`. Without the star it works on a copy, and all changes are lost. If one method of a type needs the star, give it to all of them.\n\nGo has no classes. A struct with methods does the same work. A function called `NewAccount` usually takes the place of a constructor.\n\n`%+v` in `Printf` prints a struct with the names of its fields.',
  code: R`package main

import "fmt"

type Account struct {
	Owner   string
	balance int
}

func NewAccount(owner string) *Account {
	return &Account{Owner: owner}
}

func (a *Account) Deposit(amount int) {
	a.balance += amount
}

func (a *Account) Withdraw(amount int) bool {
	if amount > a.balance {
		return false
	}
	a.balance -= amount
	return true
}

func (a *Account) Balance() int { return a.balance }

type Point struct{ X, Y int }

func (p Point) Moved(dx, dy int) Point {
	p.X += dx
	p.Y += dy
	return p
}

func main() {
	acc := NewAccount("Asha")
	acc.Deposit(500)
	fmt.Println(acc.Withdraw(900), acc.Withdraw(120))
	fmt.Println(acc.Owner, "has", acc.Balance(), "rupees")

	p := Point{X: 1, Y: 2}
	fmt.Println(p.Moved(5, 5), p)
	fmt.Printf("%+v\n", p)
}`,
  task: 'Add a method `Transfer(to *Account, amount int) bool` and move money between two accounts.',
  q: [q('What does the star in `func (a *Account) Deposit` allow?', [T('The method can change the account'), T('It multiplies'), T('It makes the method private')], 0, 'Without it the method gets a copy.'),
      q('How do you make a value of `type P struct{ X int }`?', ['P{X: 1}', 'new P(1)', 'P(X=1)'], 0, 'The names of the fields may stand in front of the values.'),
      q('Who can use the field `balance` with a small b?', [T('Every package'), T('Only code in the same package'), T('Nobody')], 1, 'Capital letters open a name for others.')] },
{ id: 'go12', t: 'Pointers', practise: ['go15'],
  b: 'A **pointer** holds the place of a value and not the value itself.\n\n- `&x` gives the place of `x`.\n- `*p` is the value at that place.\n- `*int` is the type "pointer to an int".\n\nWhy? When you call a function, Go **copies** all values. To let a function change your variable, give it the place.\n\nFor structs you can leave the star out: `p.Name` works for a struct and for a pointer to one.\n\n`nil` is a pointer to nothing. Using it stops the program: *invalid memory address or nil pointer dereference*. Check with `if p != nil`.\n\nGo has no arithmetic with pointers, and it frees memory by itself. You may safely return `&x` from a function.\n\nSlices and maps already hold a pointer inside. A function can change their elements without a star.',
  code: R`package main

import "fmt"

type Book struct {
	Title string
	Next  *Book
}

func double(n int)        { n *= 2 }
func doubleReal(n *int)   { *n *= 2 }
func firstToZero(a []int) { a[0] = 0 }

func main() {
	x := 21
	double(x)
	fmt.Println("After double:", x)
	doubleReal(&x)
	fmt.Println("After doubleReal:", x)

	p := &x
	*p = 5
	fmt.Println(x, *p, p == &x)

	list := []int{1, 2}
	firstToZero(list)
	fmt.Println(list)

	shelf := &Book{Title: "Godan", Next: &Book{Title: "Malgudi Days"}}
	for b := shelf; b != nil; b = b.Next {
		fmt.Println(b.Title)
	}
}`,
  task: 'Write `func swap(a, b *int)` that exchanges two numbers, and test it.',
  q: [q('What is `&x`?', [T('The value of x'), T('The place of x in memory'), T('A copy of x')], 1, 'With *p you get back to the value.'),
      q('What happens when you use a `nil` pointer?', [T('It gives 0'), T('The program stops'), T('Nothing')], 1, 'Check for nil first.'),
      q('Does a function need a pointer to change `list[0]` of a slice?', [T('Yes, always'), T('No, the elements are shared'), T('Only for texts')], 1, 'A slice already points to its elements.')] },
{ id: 'go13', t: 'Errors', practise: ['go07', 'go15'],
  b: 'In Go an error is an ordinary value. Functions give it back, and you decide what to do.\n\n```\ndata, err := os.ReadFile("a.txt")\nif err != nil {\n\treturn fmt.Errorf("reading the list: %w", err)\n}\n```\n\n- `errors.New("text")` makes an error, `fmt.Errorf` one with values in it.\n- `%w` wraps the first error, so the reason is not lost.\n- `errors.Is(err, ErrEmpty)` asks whether a known error is inside.\n\nNever throw an error away with `_`, unless you are sure that it does not matter.\n\n**panic** is for real mistakes in the program, such as an index out of range. It ends the program and shows where it happened. `recover` in a `defer` can catch it, which servers use so that one bad request does not stop everything. For ordinary trouble return an error.',
  code: R`package main

import (
	"errors"
	"fmt"
	"strconv"
)

var ErrNotEnough = errors.New("not enough money")

func pay(money int, price string) (int, error) {
	p, err := strconv.Atoi(price)
	if err != nil {
		return 0, fmt.Errorf("the price is wrong: %w", err)
	}
	if p > money {
		return 0, fmt.Errorf("%d for %d: %w", money, p, ErrNotEnough)
	}
	return money - p, nil
}

func safe(f func()) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println("Caught:", r)
		}
	}()
	f()
}

func main() {
	for _, price := range []string{"80", "150", "ten"} {
		left, err := pay(100, price)
		switch {
		case errors.Is(err, ErrNotEnough):
			fmt.Println("Save some more:", err)
		case err != nil:
			fmt.Println("Error:", err)
		default:
			fmt.Println("Left:", left)
		}
	}

	safe(func() {
		var list []int
		fmt.Println(list[3])
	})
	fmt.Println("The program goes on.")
}`,
  task: 'Add a second error `ErrNegative` for prices below 0 and handle it in `main`.',
  q: [q('What do you check after `x, err := f()`?', ['if err != nil', 'if x == nil', 'try { }'], 0, 'Only without an error x can be used.'),
      q('What does `%w` in `fmt.Errorf` do?', [T('It prints a warning'), T('It keeps the first error inside the new one'), T('It writes the width')], 1, 'errors.Is can find it later.'),
      q('When is `panic` right?', [T('For wrong input of a person'), T('For a mistake in the program itself'), T('Always instead of an error')], 1, 'Everything that can happen in normal use is an error value.')] },
{ id: 'go14', t: 'Interfaces', practise: ['go16'],
  b: 'An **interface** lists methods. Every type that has them fits, without saying so:\n\n`type Shape interface { Area() float64 }`\n\nThere is no word like "implements". A `Circle` with a method `Area() float64` simply **is** a Shape. A function that takes a `Shape` works with all of them, also with types that somebody writes later.\n\nInterfaces from the library that you meet everywhere:\n\n- `error` has one method, `Error() string`.\n- `fmt.Stringer` has `String() string`. Give it to your type, and `fmt.Println` uses it.\n- `io.Writer` and `io.Reader` stand for files, network and memory alike.\n\n`any` fits every value. To find out what is inside, use a type switch: `switch v := x.(type) { case int: ... }`.\n\nInstead of inheritance Go **embeds**: a struct inside a struct, without a field name, lends its fields and methods.',
  code: R`package main

import (
	"fmt"
	"math"
)

type Shape interface {
	Area() float64
}

type Rect struct{ W, H float64 }
type Circle struct{ R float64 }

func (r Rect) Area() float64    { return r.W * r.H }
func (c Circle) Area() float64  { return math.Pi * c.R * c.R }
func (c Circle) String() string { return fmt.Sprintf("circle of %.1f", c.R) }

type Named struct {
	Shape
	Name string
}

func total(shapes ...Shape) float64 {
	sum := 0.0
	for _, s := range shapes {
		sum += s.Area()
	}
	return sum
}

func describe(x any) string {
	switch v := x.(type) {
	case int:
		return "a number, doubled " + fmt.Sprint(v*2)
	case string:
		return "a text with " + fmt.Sprint(len(v)) + " bytes"
	case Shape:
		return fmt.Sprintf("a shape of %.2f", v.Area())
	default:
		return "something else"
	}
}

func main() {
	fmt.Printf("%.2f\n", total(Rect{4, 2}, Circle{1}))
	fmt.Println(Circle{1.5}, Rect{1, 2})

	garden := Named{Rect{5, 3}, "Garden"}
	fmt.Println(garden.Name, garden.Area())

	for _, x := range []any{21, "hello", Circle{1}, nil} {
		fmt.Println(describe(x))
	}
}`,
  task: 'Add a type `Triangle` with a method `Area` and give it to `total`.',
  q: [q('How does a type say that it fits an interface?', [T('With the word implements'), T('It only needs the methods'), T('With a comment')], 1, 'The compiler checks the methods.'),
      q('Which method makes `fmt.Println` print your own text?', ['String() string', 'Print()', 'ToText() string'], 0, 'The interface is called fmt.Stringer.'),
      q('What can a variable of type `any` hold?', [T('Only texts'), T('Every value'), T('Only pointers')], 1, 'A type switch finds out what is inside.')] },
{ id: 'go15', t: 'Functions as values and generics', practise: ['go13', 'go18'],
  b: 'Functions are values. You can store them, pass them on and give them back:\n\n`double := func(n int) int { return n * 2 }`\n\nA function that uses variables from around it keeps them alive. It is called a **closure**. This is how `counter()` below remembers its number.\n\n`slices.SortFunc(list, compare)` sorts by your own rule. `cmp.Compare(a, b)` gives -1, 0 or 1. Exchange `a` and `b` to sort from high to low.\n\n**Generics** write one function for many types:\n\n`func Map[T, U any](list []T, f func(T) U) []U`\n\n- The square brackets name the types. Go finds them out by itself when you call.\n- `any` allows every type, `comparable` those with `==`, `cmp.Ordered` those with `<`.\n\nUse generics for lists and other containers. For different behaviour an interface is usually the better tool.',
  code: R`package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

type Book struct {
	Title string
	Price int
}

func counter() func() int {
	n := 0
	return func() int {
		n++
		return n
	}
}

func Map[T, U any](list []T, f func(T) U) []U {
	var out []U
	for _, x := range list {
		out = append(out, f(x))
	}
	return out
}

func Largest[T cmp.Ordered](a, b T) T {
	if a > b {
		return a
	}
	return b
}

func main() {
	next := counter()
	fmt.Println(next(), next(), next())

	books := []Book{{"Maths", 250}, {"Hindi", 180}, {"Physics", 320}}
	slices.SortFunc(books, func(a, b Book) int { return cmp.Compare(b.Price, a.Price) })
	fmt.Println(books)

	titles := Map(books, func(b Book) string { return strings.ToUpper(b.Title) })
	lengths := Map(titles, func(s string) int { return len(s) })
	fmt.Println(titles, lengths)
	fmt.Println(Largest(3, 8), Largest("pen", "book"))
}`,
  task: 'Write `Filter[T any](list []T, keep func(T) bool) []T` and use it for books under 300 rupees.',
  q: [q('What does a closure remember?', [T('The variables around it'), T('Only its parameters'), T('Nothing')], 0, 'Each call of counter() makes a new n.'),
      q('What does `[T any]` mean?', [T('A list of T'), T('T can be every type'), T('T is a constant')], 1, 'The type is chosen when the function is called.'),
      q('What does `cmp.Compare(2, 9)` give?', ['-1', '1', '0'], 0, 'The first value is smaller.')] },
{ id: 'go16', t: 'Files and JSON', practise: ['go17'],
  b: 'Small files are read and written in one line:\n\n- `os.WriteFile("a.txt", []byte(text), 0o644)`\n- `data, err := os.ReadFile("a.txt")`, and `string(data)` is the text\n\nTo add to a file, open it with `os.OpenFile` and `os.O_APPEND`, and close it with `defer f.Close()`. The files appear in your project.\n\n**JSON** is the form in which programs exchange data:\n\n- `json.Marshal(value)` makes JSON from a struct, map or slice.\n- `json.Unmarshal(data, &value)` fills your value from JSON. Mind the `&`.\n\nOnly fields with a **capital letter** are used. A tag in back quotes gives the name in the JSON: `json:"name"`. With `omitempty` empty fields are left out.\n\nWhen you do not know the form of the data, use `map[string]any`. Numbers arrive there as `float64`.',
  code: R`package main

import (
	"encoding/json"
	"fmt"
	"os"
	"strings"
)

type Student struct {
	Name  string ${'`'}json:"name"${'`'}
	Marks int    ${'`'}json:"marks"${'`'}
	City  string ${'`'}json:"city,omitempty"${'`'}
}

func main() {
	list := []Student{{"Asha", 88, "Pune"}, {"Ravi", 74, ""}}

	data, err := json.MarshalIndent(list, "", "  ")
	if err != nil {
		fmt.Println(err)
		return
	}
	os.WriteFile("students.json", data, 0o644)

	read, err := os.ReadFile("students.json")
	if err != nil {
		fmt.Println(err)
		return
	}
	fmt.Println(string(read))

	var back []Student
	if err := json.Unmarshal(read, &back); err != nil {
		fmt.Println("Broken file:", err)
		return
	}
	fmt.Println(len(back), back[1].Name, back[1].Marks)

	var free map[string]any
	json.Unmarshal([]byte(${'`'}{"pin": 411001, "ok": true}${'`'}), &free)
	fmt.Println(free["pin"], free["ok"])

	_, err = os.ReadFile("missing.txt")
	fmt.Println(strings.Contains(err.Error(), "missing.txt"), os.IsNotExist(err))
}`,
  task: 'Ask for a name and marks, add the student to `students.json` and save the file again.',
  q: [q('Why must fields for JSON start with a capital letter?', [T('It looks better'), T('The package json cannot see small ones'), T('JSON demands it')], 1, 'Names with a small letter stay inside their package.'),
      q('Which call fills `v` from JSON?', ['json.Unmarshal(data, &v)', 'json.Marshal(v)', 'v = json(data)'], 0, 'It needs the place of v.'),
      q('How do you turn the bytes from `os.ReadFile` into text?', ['string(data)', 'data.text', 'text(data)'], 0, 'A file is read as []byte.')] },
{ id: 'go17', t: 'Packages and tests', practise: ['go19'],
  b: 'Larger programs are split into **packages**. Each folder is one package.\n\n- `go.mod` in the main folder names the project: `module shop`.\n- The folder `price` with `package price` is then imported as `"shop/price"`.\n- Only names with a capital letter can be used from outside: `price.WithTax`.\n- All files in one folder belong together and see each other\'s names.\n\n**Tests are part of Go.** A file that ends with `_test.go` holds functions such as `func TestWithTax(t *testing.T)`. `t.Errorf` reports a mistake and goes on.\n\nThe usual form is a table: a list of cases and one loop. A new case is just one more line.\n\nOpen the tab `price/price_test.go` below and tap Run: the app runs the tests and shows PASS or FAIL for each. On a computer the command is `go test ./...`.',
  code: { 'main.go': R`package main

import (
	"fmt"

	"shop/price"
)

func main() {
	fmt.Println("With tax:", price.WithTax(200, 18))
	fmt.Println("For 3:", price.Total([]float64{10, 20.5, 30}))
}
`, 'price/price.go': R`// Package price calculates what a customer pays.
package price

import "math"

// WithTax adds the tax and rounds to two decimals.
func WithTax(price, percent float64) float64 {
	return round(price + price*percent/100)
}

// Total adds up a list of prices.
func Total(prices []float64) float64 {
	sum := 0.0
	for _, p := range prices {
		sum += p
	}
	return round(sum)
}

func round(x float64) float64 {
	return math.Round(x*100) / 100
}
`, 'price/price_test.go': R`package price

import "testing"

func TestWithTax(t *testing.T) {
	cases := []struct {
		name           string
		price, percent float64
		want           float64
	}{
		{"normal", 200, 18, 236},
		{"no tax", 80, 0, 80},
		{"rounded", 33.33, 18, 39.33},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			if got := WithTax(c.price, c.percent); got != c.want {
				t.Errorf("WithTax(%v, %v) = %v, want %v", c.price, c.percent, got, c.want)
			}
		})
	}
}

func TestTotalOfNothing(t *testing.T) {
	if got := Total(nil); got != 0 {
		t.Errorf("got %v, want 0", got)
	}
}
`, 'go.mod': 'module shop\n\ngo 1.27\n' },
  task: 'Add a case to the table that fails on purpose, run the tests and read the message.',
  q: [q('What belongs into one folder?', [T('Files of one package'), T('One function'), T('Files of any package')], 0, 'The folder is the package.'),
      q('How does a file with tests end?', ['_test.go', '.test', 'Test.go'], 0, 'Such files are left out of the finished program.'),
      q('Which name is a test?', ['func TestSum(t *testing.T)', 'func sumTest()', 'func check(t int)'], 0, 'It begins with Test and gets t.')] },
{ id: 'go18', t: 'Goroutines and channels', practise: ['go19'],
  b: 'This is what Go is famous for. The word `go` in front of a call starts it **at the same time**:\n\n`go download(url)`\n\nSuch a goroutine is very light, and a server can have a hundred thousand of them.\n\nThe program ends when `main` ends, even if goroutines still work. A `sync.WaitGroup` waits: `wg.Go(func() { ... })` starts one, `wg.Wait()` waits for all.\n\n**Channels** send values between goroutines:\n\n- `ch := make(chan int)` makes one.\n- `ch <- 5` sends, `x := <-ch` receives. Both wait for each other.\n- `close(ch)` says that nothing more comes, and `for x := range ch` ends then.\n\n`select` waits for several channels and takes the first that is ready. With `time.After` it gives up after a while.\n\nWhen several goroutines change the same variable, protect it with a `sync.Mutex`. When everybody waits and nobody sends, Go stops with *all goroutines are asleep - deadlock!*',
  code: R`package main

import (
	"fmt"
	"sync"
	"time"
)

func worker(id int, jobs <-chan int, results chan<- string) {
	for n := range jobs {
		time.Sleep(20 * time.Millisecond)
		results <- fmt.Sprintf("worker %d: %d squared is %d", id, n, n*n)
	}
}

func main() {
	jobs := make(chan int)
	results := make(chan string)

	var wg sync.WaitGroup
	for id := range 3 {
		wg.Go(func() { worker(id+1, jobs, results) })
	}
	go func() {
		for n := range 6 {
			jobs <- n + 1
		}
		close(jobs)
		wg.Wait()
		close(results)
	}()

	count := 0
	for range results {
		count++
	}
	fmt.Println(count, "results")

	var mu sync.Mutex
	total := 0
	var all sync.WaitGroup
	for i := range 100 {
		all.Go(func() {
			mu.Lock()
			total += i
			mu.Unlock()
		})
	}
	all.Wait()
	fmt.Println("Total:", total)

	slow := make(chan string)
	go func() { time.Sleep(200 * time.Millisecond); slow <- "late" }()
	select {
	case s := <-slow:
		fmt.Println(s)
	case <-time.After(50 * time.Millisecond):
		fmt.Println("Too slow, going on.")
	}
}`,
  task: 'Print each result instead of only counting. Run it several times: is the order always the same?',
  q: [q('What does `go f()` do?', [T('It calls f and waits'), T('It starts f and goes on at once'), T('It repeats f')], 1, 'Use a WaitGroup or a channel to wait for the end.'),
      q('What does `x := <-ch` do?', [T('It sends x'), T('It waits for a value from the channel'), T('It compares')], 1, 'The arrow shows the direction.'),
      q('Why use a `Mutex`?', [T('So that only one goroutine changes the value at a time'), T('To make the program faster'), T('To stop goroutines')], 0, 'Without it changes can get lost.')] },
{ id: 'go19', t: 'A web server', practise: ['go20'],
  b: 'Many people learn Go for this: a web server needs no extra software, only the package `net/http`.\n\n- `http.HandleFunc("GET /hello", hello)` says which function answers an address.\n- A handler gets `w`, where the answer is written, and `r`, the request.\n- `http.ListenAndServe(":8080", nil)` starts the server and runs until you stop it.\n\nFrom the request:\n\n- `r.URL.Query().Get("name")` reads `?name=Asha` from the address.\n- `{id}` in the pattern matches a part of the address, and `r.PathValue("id")` reads it.\n\nFor the answer:\n\n- `w.Header().Set("Content-Type", ...)` before the first output\n- `http.Error(w, "text", 404)` for mistakes\n\n`html.EscapeString` makes text from people safe for a page.\n\nTap Run: the server starts on your phone, and its page opens in the preview. The line above the page shows the address, and you can type another one, such as `/square/9`. Everything that the program prints appears below. Tap Stop to end it.',
  code: R`package main

import (
	"encoding/json"
	"fmt"
	"html"
	"log"
	"net/http"
	"strconv"
	"time"
)

func home(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	name := r.URL.Query().Get("name")
	if name == "" {
		name = "friend"
	}
	fmt.Fprintf(w, "<h1>Hello, %s!</h1>", html.EscapeString(name))
	fmt.Fprintf(w, "<p>It is %s.</p>", time.Now().Format("15:04:05"))
	fmt.Fprint(w, ${'`'}<form><input name="name" placeholder="Your name"> <button>Send</button></form>
<p><a href="/square/12">12 squared</a> | <a href="/api/time">Time as JSON</a> | <a href="/nothing">Missing page</a></p>${'`'})
}

func square(w http.ResponseWriter, r *http.Request) {
	n, err := strconv.Atoi(r.PathValue("n"))
	if err != nil {
		http.Error(w, "That is not a number.", http.StatusBadRequest)
		return
	}
	fmt.Fprintf(w, "%d x %d = %d\n", n, n, n*n)
}

func apiTime(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{"time": time.Now().Format(time.RFC3339)})
}

func main() {
	http.HandleFunc("GET /{$}", home)
	http.HandleFunc("GET /square/{n}", square)
	http.HandleFunc("GET /api/time", apiTime)

	log.Println("Server on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}`,
  task: 'Add an address `/add/{a}/{b}` that shows the sum of two numbers.',
  q: [q('What does a handler write its answer to?', ['w', 'r', 'fmt'], 0, 'w is the http.ResponseWriter, r the request.'),
      q('How do you read `?page=2`?', ['r.URL.Query().Get("page")', 'r.page', 'w.Get("page")'], 0, 'The value arrives as text.'),
      q('What does `/user/{id}` match?', [T('Only the address /user/{id}'), T('/user/5 and /user/asha'), T('Every address')], 1, 'r.PathValue("id") gives the part.')] },
{ id: 'go20', t: 'A small web app', practise: ['go20'],
  b: 'All parts together: a list of tasks with a page, a form, an API and a file that keeps everything.\n\n- **Templates** keep HTML apart from Go. `{{.Title}}` puts in a value, and `{{range .Tasks}} ... {{end}}` repeats. The package `html/template` makes all texts safe by itself.\n- `//go:embed page.html` packs the file into the program. A finished Go program is **one single file** that runs without anything else.\n- `r.FormValue("text")` reads a field of a form.\n- After a change send the browser to another page: `http.Redirect(w, r, "/", http.StatusSeeOther)`. Otherwise reloading sends the form again.\n- Every request runs in its own goroutine, so the list is protected by a `Mutex`.\n\nOn a computer `go build` makes the program, and you copy it to a server. Real projects often add a router such as **chi** or a framework such as **Gin**, and a database. The ideas stay the same.',
  code: { 'main.go': R`package main

import (
	_ "embed"
	"encoding/json"
	"html/template"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
)

//go:embed page.html
var pageText string
var page = template.Must(template.New("page").Parse(pageText))

type Task struct {
	Text string ${'`'}json:"text"${'`'}
	Done bool   ${'`'}json:"done"${'`'}
}

type Store struct {
	mu    sync.Mutex
	tasks []Task
}

const file = "tasks.json"

func (s *Store) load() {
	if data, err := os.ReadFile(file); err == nil {
		json.Unmarshal(data, &s.tasks)
	}
}

// change runs f while nobody else uses the list, and saves the result.
func (s *Store) change(f func()) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	f()
	data, err := json.Marshal(s.tasks)
	if err != nil {
		return err
	}
	return os.WriteFile(file, data, 0o644)
}

func main() {
	store := &Store{}
	store.load()

	http.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		store.mu.Lock()
		defer store.mu.Unlock()
		page.Execute(w, map[string]any{"Title": "Tasks", "Tasks": store.tasks})
	})
	http.HandleFunc("POST /add", func(w http.ResponseWriter, r *http.Request) {
		if text := strings.TrimSpace(r.FormValue("text")); text != "" {
			if err := store.change(func() { store.tasks = append(store.tasks, Task{Text: text}) }); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			log.Println("New task:", text)
		}
		http.Redirect(w, r, "/", http.StatusSeeOther)
	})
	http.HandleFunc("POST /done", func(w http.ResponseWriter, r *http.Request) {
		i, err := strconv.Atoi(r.FormValue("i"))
		found := false
		store.change(func() {
			if err == nil && i >= 0 && i < len(store.tasks) {
				store.tasks[i].Done = !store.tasks[i].Done
				found = true
			}
		})
		if !found {
			http.Error(w, "No such task.", http.StatusBadRequest)
			return
		}
		http.Redirect(w, r, "/", http.StatusSeeOther)
	})
	http.HandleFunc("GET /api/tasks", func(w http.ResponseWriter, r *http.Request) {
		store.mu.Lock()
		defer store.mu.Unlock()
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(store.tasks)
	})

	log.Println("Server on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
`, 'page.html': R`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{.Title}}</title>
  <style>
    body { font-family: sans-serif; padding: 16px; color: #14213d; }
    input { font-size: 16px; padding: 9px; }
    button { font-size: 15px; padding: 8px 12px; }
    .done { color: #6b7280; text-decoration: line-through; }
  </style>
</head>
<body>
  <h1>{{.Title}}</h1>
  <form method="post" action="/add">
    <input name="text" placeholder="What is next?" aria-label="New task">
    <button>Add</button>
  </form>
  <form method="post" action="/done">
    {{range $i, $t := .Tasks}}
      <p class="{{if $t.Done}}done{{end}}">
        <button name="i" value="{{$i}}">{{if $t.Done}}Undo{{else}}Done{{end}}</button>
        {{$t.Text}}
      </p>
    {{else}}
      <p>Nothing to do. Add your first task.</p>
    {{end}}
  </form>
  <p><a href="/api/tasks">The same list as JSON</a></p>
</body>
</html>
` },
  task: 'Add a button that removes all finished tasks. `slices.DeleteFunc` does the work.',
  q: [q('What does `{{range .Tasks}}` do in a template?', [T('It repeats the part for every task'), T('It sorts the tasks'), T('It counts them')], 0, 'It ends with {{end}}.'),
      q('Why `html/template` and not `text/template` for pages?', [T('It is shorter'), T('It makes texts safe for HTML'), T('It is the only one')], 1, 'So nobody can put a script into your page.'),
      q('Why does the store need a `Mutex`?', [T('Requests can run at the same time'), T('Files are slow'), T('Templates need it')], 0, 'Each request has its own goroutine.')] },
];
