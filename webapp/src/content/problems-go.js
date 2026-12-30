// 20 Go problems. Most ask for a function, two for a whole program.
import { goCall, goWant } from '../goshow.js';
const P = (id, lv, t, d, hint, start, sol, tests) => ({ id, lang: 'go', lv, t, d, hint, start, sol, tests: tests.map((x) => (x.fn ? { ...x, call: goCall(start, x.fn, x.args), gives: goWant(start, x.fn, x.want) } : x)) });
const f = (fn, list) => list.map(([args, want]) => ({ fn, args, want }));
const io = (list) => list.map(([stdin, want]) => ({ stdin, want }));
const R = String.raw;
export const GO_PROBLEMS = [
P('go01', 1, 'Say hello', 'Return `"Namaste, NAME!"` with the name that was given.', 'Texts are joined with `+`, or use `fmt.Sprintf("Namaste, %s!", name)`.', R`package main

func Greet(name string) string {
	// your code
	return ""
}
`, R`package main

func Greet(name string) string {
	return "Namaste, " + name + "!"
}
`, f('Greet', [[['Asha'], 'Namaste, Asha!'], [['Zoya'], 'Namaste, Zoya!'], [['आशा'], 'Namaste, आशा!'], [[''], 'Namaste, !']])),
P('go02', 1, 'Price with GST', 'Return the price with the tax added, rounded to two decimals. For 200 and 18 percent the answer is 236.', 'The tax is `price * percent / 100`. Round with `math.Round(x*100) / 100`.', R`package main

func WithGst(price, percent float64) float64 {
	return price
}
`, R`package main

import "math"

func WithGst(price, percent float64) float64 {
	return math.Round((price+price*percent/100)*100) / 100
}
`, f('WithGst', [[[200, 18], 236], [[100, 5], 105], [[0, 18], 0], [[49.5, 12], 55.44], [[33.33, 18], 39.33], [[80, 0], 80]])),
P('go03', 1, 'Sum of two inputs', 'Read two numbers and print their sum. This is a whole program, so use `fmt.Scan` and `fmt.Println`. The numbers may have decimals.', '`fmt.Scan(&a, &b)` reads both, also from two lines.', R`package main

import "fmt"

func main() {
	var a float64
	fmt.Scan(&a)
	// read the second number and print the sum
	fmt.Println(a)
}
`, R`package main

import "fmt"

func main() {
	var a, b float64
	fmt.Scan(&a, &b)
	fmt.Println(a + b)
}
`, io([['4\n5', '9'], ['-3\n3', '0'], ['2.5\n1', '3.5'], ['100\n250', '350']])),
P('go04', 1, 'Grade of an exam', 'Return the grade for marks from 0 to 100: `"A"` from 90, `"B"` from 75, `"C"` from 50, and `"F"` below that.', 'A `switch` without a value: `case marks >= 90:` first.', R`package main

func Grade(marks int) string {
	return ""
}
`, R`package main

func Grade(marks int) string {
	switch {
	case marks >= 90:
		return "A"
	case marks >= 75:
		return "B"
	case marks >= 50:
		return "C"
	}
	return "F"
}
`, f('Grade', [[[95], 'A'], [[90], 'A'], [[89], 'B'], [[75], 'B'], [[50], 'C'], [[49], 'F'], [[0], 'F']])),
P('go05', 1, 'Multiplication table', 'Read a number and print its table from 1 to 10. For 7 the first line is `7 x 1 = 7`.', '`fmt.Printf("%d x %d = %d\\n", n, i, n*i)` in a loop from 1 to 10.', R`package main

import "fmt"

func main() {
	var n int
	fmt.Scan(&n)
	// print ten lines
}
`, R`package main

import "fmt"

func main() {
	var n int
	fmt.Scan(&n)
	for i := 1; i <= 10; i++ {
		fmt.Printf("%d x %d = %d\n", n, i, n*i)
	}
}
`, io([7, 1, 12, 0].map((n) => [String(n), Array.from({ length: 10 }, (_, i) => `${n} x ${i + 1} = ${n * (i + 1)}`).join('\n')]))),
P('go06', 1, 'Sum of the even numbers', 'Return the sum of all even numbers in the slice.', '`for _, n := range numbers` and `n%2 == 0`.', R`package main

func EvenSum(numbers []int) int {
	sum := 0
	// your code
	return sum
}
`, R`package main

func EvenSum(numbers []int) int {
	sum := 0
	for _, n := range numbers {
		if n%2 == 0 {
			sum += n
		}
	}
	return sum
}
`, f('EvenSum', [[[[1, 2, 3, 4]], 6], [[[10, 20]], 30], [[[1, 3, 5]], 0], [[[]], 0], [[[-2, -3, 4]], 2]])),
P('go07', 1, 'Divide without a crash', 'Return the whole-number result of `a / b` and `nil`. When `b` is 0, return 0 and an error with the text `division by zero`.', '`return 0, errors.New("division by zero")`', R`package main

func Divide(a, b int) (int, error) {
	return a / b, nil
}
`, R`package main

import "errors"

func Divide(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("division by zero")
	}
	return a / b, nil
}
`, f('Divide', [[[9, 2], [4, null]], [[5, 0], [0, 'division by zero']], [[0, 5], [0, null]], [[-8, 4], [-2, null]], [[0, 0], [0, 'division by zero']]])),
P('go08', 1, 'The other way round', 'Return a new slice with the values in the opposite order. The slice that came in must stay as it was.', 'Go from `len(list)-1` down to 0 and `append` to a new slice.', R`package main

func Reversed(list []int) []int {
	return list
}

// Check also looks at the first slice afterwards. Leave it as it is.
func Check(list []int) ([]int, []int) {
	r := Reversed(list)
	return r, list
}
`, R`package main

func Reversed(list []int) []int {
	out := make([]int, 0, len(list))
	for i := len(list) - 1; i >= 0; i-- {
		out = append(out, list[i])
	}
	return out
}

// Check also looks at the first slice afterwards. Leave it as it is.
func Check(list []int) ([]int, []int) {
	r := Reversed(list)
	return r, list
}
`, f('Check', [[[[1, 2, 3]], [[3, 2, 1], [1, 2, 3]]], [[[5]], [[5], [5]]], [[[]], [[], []]], [[[1, 2, 2, 9]], [[9, 2, 2, 1], [1, 2, 2, 9]]]])),
P('go09', 2, 'Count the words', 'Return a map with every word and how often it occurs. Capital letters do not matter, and the text has only words and spaces.', '`strings.Fields(strings.ToLower(text))` gives the words, and `count[w]++` counts.', R`package main

func CountWords(text string) map[string]int {
	count := map[string]int{}
	// your code
	return count
}
`, R`package main

import "strings"

func CountWords(text string) map[string]int {
	count := map[string]int{}
	for _, w := range strings.Fields(strings.ToLower(text)) {
		count[w]++
	}
	return count
}
`, f('CountWords', [[['the cat and the dog'], { the: 2, cat: 1, and: 1, dog: 1 }], [['Yes yes YES'], { yes: 3 }], [['one'], { one: 1 }], [['  two  spaces two '], { two: 2, spaces: 1 }], [[''], {}]])),
P('go10', 2, 'Who is the best?', 'The map has names and marks. Return the name with the most marks. If two are equal, take the one that comes first in the alphabet. For an empty map return `""`.', 'The order of a map is random, so compare the names too: `m > best || m == best && name < winner`.', R`package main

func Topper(marks map[string]int) string {
	winner := ""
	// your code
	return winner
}
`, R`package main

func Topper(marks map[string]int) string {
	winner := ""
	best := 0
	for name, m := range marks {
		if winner == "" || m > best || m == best && name < winner {
			winner, best = name, m
		}
	}
	return winner
}
`, f('Topper', [[[{ Asha: 82, Ravi: 91, Zoya: 88 }], 'Ravi'], [[{ B: 50, A: 50, C: 50 }], 'A'], [[{ Meena: 7 }], 'Meena'], [[{ X: -5, Y: -2 }], 'Y'], [[{}], '']])),
P('go11', 2, 'Is it a palindrome?', 'Return `true` when the text reads the same from both ends. Spaces, commas, dots and capital letters do not matter. It must also work with Hindi.', 'Keep only letters and digits as runes: `unicode.IsLetter(r)`. Marks such as `ा` belong to a letter, so also keep `unicode.IsMark(r)`. Then compare from both ends.', R`package main

func Palindrome(text string) bool {
	return false
}
`, R`package main

import "unicode"

func Palindrome(text string) bool {
	var r []rune
	for _, c := range text {
		if unicode.IsLetter(c) || unicode.IsDigit(c) || unicode.IsMark(c) {
			r = append(r, unicode.ToLower(c))
		}
	}
	for i := range len(r) / 2 {
		if r[i] != r[len(r)-1-i] {
			return false
		}
	}
	return true
}
`, f('Palindrome', [[['Madam'], true], [['A man, a plan, a canal. Panama'], true], [['Go'], false], [['नमन'], true], [['सागर'], false], [[''], true], [['12321'], true]])),
P('go12', 2, 'Is it prime?', 'Return `true` when the number can only be divided by 1 and itself. 0 and 1 are not prime.', 'It is enough to try numbers up to the square root: `i*i <= n`.', R`package main

func IsPrime(n int) bool {
	return false
}
`, R`package main

func IsPrime(n int) bool {
	if n < 2 {
		return false
	}
	for i := 2; i*i <= n; i++ {
		if n%i == 0 {
			return false
		}
	}
	return true
}
`, f('IsPrime', [[[7], true], [[9], false], [[2], true], [[1], false], [[0], false], [[97], true], [[1000003], true], [[1000001], false]])),
P('go13', 2, 'Only once', 'Return the values without repeats. Each one stays where it came first.', 'A `map[string]bool` remembers what you have already seen.', R`package main

func Unique(list []string) []string {
	return list
}
`, R`package main

func Unique(list []string) []string {
	seen := map[string]bool{}
	var out []string
	for _, x := range list {
		if !seen[x] {
			seen[x] = true
			out = append(out, x)
		}
	}
	return out
}
`, f('Unique', [[[['b', 'a', 'b', 'c', 'a']], ['b', 'a', 'c']], [[['x']], ['x']], [[[]], []], [[['A', 'a']], ['A', 'a']], [[['', '', 'q']], ['', 'q']]])),
P('go14', 2, 'The best students', 'Return the names of all students with at least `min` marks, the best first. Students with the same marks stay in the order of the list.', 'Collect the students that fit, then `slices.SortStableFunc(good, func(a, b Student) int { return b.Marks - a.Marks })`.', R`package main

type Student struct {
	Name  string
	Marks int
}

func Best(list []Student, min int) []string {
	return nil
}
`, R`package main

import "slices"

type Student struct {
	Name  string
	Marks int
}

func Best(list []Student, min int) []string {
	var good []Student
	for _, s := range list {
		if s.Marks >= min {
			good = append(good, s)
		}
	}
	slices.SortStableFunc(good, func(a, b Student) int { return b.Marks - a.Marks })
	var names []string
	for _, s := range good {
		names = append(names, s.Name)
	}
	return names
}
`, (() => { const all = [{ Name: 'Asha', Marks: 82 }, { Name: 'Ravi', Marks: 47 }, { Name: 'Zoya', Marks: 91 }, { Name: 'Meena', Marks: 82 }]; return f('Best', [[[all, 60], ['Zoya', 'Asha', 'Meena']], [[all, 90], ['Zoya']], [[all, 95], []], [[all, 0], ['Zoya', 'Asha', 'Meena', 'Ravi']], [[[], 10], []]]); })()),
P('go15', 2, 'A bank account', 'Write the two methods. `Deposit` returns an error with the text `bad amount` when the amount is not more than 0. `Withdraw` does the same, and returns `not enough money` when the balance is too small. The function `Run` uses your methods; leave it as it is.', 'The receiver needs a star, otherwise the balance does not change: `func (a *Account) Deposit(amount int) error`.', R`package main

type Account struct {
	Balance int
}

func (a *Account) Deposit(amount int) error {
	// your code
	return nil
}

func (a *Account) Withdraw(amount int) error {
	// your code
	return nil
}

// Run pays in for numbers above 0 and takes out for the others. It stops at the first error.
func Run(first int, steps []int) (int, error) {
	a := &Account{}
	if err := a.Deposit(first); err != nil {
		return a.Balance, err
	}
	for _, s := range steps {
		var err error
		if s > 0 {
			err = a.Deposit(s)
		} else {
			err = a.Withdraw(-s)
		}
		if err != nil {
			return a.Balance, err
		}
	}
	return a.Balance, nil
}
`, R`package main

import "errors"

type Account struct {
	Balance int
}

func (a *Account) Deposit(amount int) error {
	if amount <= 0 {
		return errors.New("bad amount")
	}
	a.Balance += amount
	return nil
}

func (a *Account) Withdraw(amount int) error {
	if amount <= 0 {
		return errors.New("bad amount")
	}
	if amount > a.Balance {
		return errors.New("not enough money")
	}
	a.Balance -= amount
	return nil
}

// Run pays in for numbers above 0 and takes out for the others. It stops at the first error.
func Run(first int, steps []int) (int, error) {
	a := &Account{}
	if err := a.Deposit(first); err != nil {
		return a.Balance, err
	}
	for _, s := range steps {
		var err error
		if s > 0 {
			err = a.Deposit(s)
		} else {
			err = a.Withdraw(-s)
		}
		if err != nil {
			return a.Balance, err
		}
	}
	return a.Balance, nil
}
`, f('Run', [[[500, [-120, 50]], [430, null]], [[100, [-101, 5]], [100, 'not enough money']], [[0, [5]], [0, 'bad amount']], [[50, [0]], [50, 'bad amount']], [[50, [-50]], [0, null]]])),
P('go16', 3, 'Shapes with an area', 'Give `Square` and `Rect` a method `Area() float64`, so that both fit the interface. Then finish `Total`, which adds all areas. The function `Sum` makes the shapes; leave it as it is.', '`func (s Square) Area() float64 { return s.Side * s.Side }`. In `Total` it does not matter which shape it is.', R`package main

type Shape interface {
	Area() float64
}

type Square struct{ Side float64 }
type Rect struct{ W, H float64 }

// write the two methods here

func Total(shapes []Shape) float64 {
	return 0
}

// Sum makes a square from one number and a rectangle from two.
func Sum(sizes [][]float64) float64 {
	var shapes []Shape
	for _, s := range sizes {
		var x any = Square{s[0]}
		if len(s) == 2 {
			x = Rect{s[0], s[1]}
		}
		shapes = append(shapes, x.(Shape))
	}
	return Total(shapes)
}
`, R`package main

type Shape interface {
	Area() float64
}

type Square struct{ Side float64 }
type Rect struct{ W, H float64 }

func (s Square) Area() float64 { return s.Side * s.Side }
func (r Rect) Area() float64   { return r.W * r.H }

func Total(shapes []Shape) float64 {
	sum := 0.0
	for _, s := range shapes {
		sum += s.Area()
	}
	return sum
}

// Sum makes a square from one number and a rectangle from two.
func Sum(sizes [][]float64) float64 {
	var shapes []Shape
	for _, s := range sizes {
		var x any = Square{s[0]}
		if len(s) == 2 {
			x = Rect{s[0], s[1]}
		}
		shapes = append(shapes, x.(Shape))
	}
	return Total(shapes)
}
`, f('Sum', [[[[[3]]], 9], [[[[2, 5]]], 10], [[[[3], [2, 5], [1]]], 20], [[[]], 0], [[[[0.5], [1.5, 2]]], 3.25]])),
P('go17', 3, 'Total of a cart', 'The JSON text holds a list such as `[{"price": 40, "qty": 2}]`. Return the sum of price times quantity. When the text is not valid, return 0 and an error with the text `bad cart`.', 'Make a struct with tags, then `json.Unmarshal([]byte(text), &items)`.', R`package main

func CartTotal(text string) (float64, error) {
	return 0, nil
}
`, R`package main

import (
	"encoding/json"
	"errors"
)

type item struct {
	Price float64 ${'`'}json:"price"${'`'}
	Qty   float64 ${'`'}json:"qty"${'`'}
}

func CartTotal(text string) (float64, error) {
	var items []item
	if err := json.Unmarshal([]byte(text), &items); err != nil {
		return 0, errors.New("bad cart")
	}
	sum := 0.0
	for _, i := range items {
		sum += i.Price * i.Qty
	}
	return sum, nil
}
`, f('CartTotal', [[['[{"price": 40, "qty": 2}, {"price": 12.5, "qty": 4}]'], [130, null]], [['[]'], [0, null]], [['[{"price": 5, "qty": 1}]'], [5, null]], [['[{"price": 5,'], [0, 'bad cart']], [['{"price": "x"}'], [0, 'bad cart']]])),
P('go18', 3, 'One filter for all types', 'Write the generic function `Filter`. It returns the values for which `keep` gives `true`. The function `Use` tries it with numbers and with texts; leave it as it is.', '`func Filter[T any](list []T, keep func(T) bool) []T`', R`package main

// write Filter here

// Use keeps the even numbers and the words with more than 3 letters.
func Use(numbers []int, words []string) ([]int, []string) {
	return Filter(numbers, func(n int) bool { return n%2 == 0 }),
		Filter(words, func(w string) bool { return len(w) > 3 })
}
`, R`package main

func Filter[T any](list []T, keep func(T) bool) []T {
	var out []T
	for _, x := range list {
		if keep(x) {
			out = append(out, x)
		}
	}
	return out
}

// Use keeps the even numbers and the words with more than 3 letters.
func Use(numbers []int, words []string) ([]int, []string) {
	return Filter(numbers, func(n int) bool { return n%2 == 0 }),
		Filter(words, func(w string) bool { return len(w) > 3 })
}
`, f('Use', [[[[1, 2, 3, 4], ['go', 'rust', 'python']], [[2, 4], ['rust', 'python']]], [[[], []], [[], []]], [[[1, 3], ['abcd']], [[], ['abcd']]], [[[0, -2], ['a']], [[0, -2], []]]])),
P('go19', 3, 'Add up at the same time', 'Each inner slice is one part of the work. Start one goroutine for each part that adds its numbers, and return the sum of everything. Wait until all are finished.', 'A channel for the results: `ch <- sum` in each goroutine, then receive as many times as there are parts. Or a `sync.WaitGroup` with a `sync.Mutex`.', R`package main

func ParallelSum(parts [][]int) int {
	total := 0
	// your code
	return total
}
`, R`package main

func ParallelSum(parts [][]int) int {
	ch := make(chan int)
	for _, p := range parts {
		go func() {
			sum := 0
			for _, n := range p {
				sum += n
			}
			ch <- sum
		}()
	}
	total := 0
	for range parts {
		total += <-ch
	}
	return total
}
`, f('ParallelSum', [[[[[1, 2], [3, 4], [5]]], 15], [[[[10]]], 10], [[[]], 0], [[[[], [7], []]], 7], [[[[1, -1], [100, 200, 300], [-50]]], 550]])),
P('go20', 3, 'Read an address', 'Split the path of an address by a pattern, as a web server does. A part such as `{id}` in the pattern stands for any single part of the path. Return the values by name and `true` when the path fits, otherwise an empty map and `false`.', 'Cut both with `strings.Split(x, "/")`. The number of parts must be equal, and `strings.HasPrefix(p, "{")` finds the names.', R`package main

func Match(pattern, path string) (map[string]string, bool) {
	return nil, false
}
`, R`package main

import "strings"

func Match(pattern, path string) (map[string]string, bool) {
	a, b := strings.Split(pattern, "/"), strings.Split(path, "/")
	if len(a) != len(b) {
		return nil, false
	}
	values := map[string]string{}
	for i, p := range a {
		switch {
		case strings.HasPrefix(p, "{") && b[i] != "":
			values[strings.Trim(p, "{}")] = b[i]
		case p != b[i]:
			return nil, false
		}
	}
	return values, true
}
`, f('Match', [[['/user/{id}', '/user/7'], [{ id: '7' }, true]], [['/user/{id}', '/shop/7'], [{}, false]], [['/a/{x}/b/{y}', '/a/1/b/two'], [{ x: '1', y: 'two' }, true]], [['/home', '/home'], [{}, true]], [['/user/{id}', '/user/7/edit'], [{}, false]], [['/user/{id}', '/user/'], [{}, false]]])),
];
