const R = String.raw;
const page = (title, body, script) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
${body}
${script ? '  <script src="script.js"></script>\n' : ''}</body>
</html>
`;
const CMENU = `#include <stdio.h>
#include <string.h>

#define MAX 50
#define FILE_NAME "students.txt"

typedef struct {
    int roll;
    char name[30];
    float marks;
} Student;

Student list[MAX];
int count = 0;

void load(void) {
    FILE *f = fopen(FILE_NAME, "r");
    if (f == NULL) return;
    while (count < MAX && fscanf(f, "%d %29s %f", &list[count].roll, list[count].name, &list[count].marks) == 3) count++;
    fclose(f);
}

void save(void) {
    FILE *f = fopen(FILE_NAME, "w");
    int i;
    for (i = 0; i < count; i++) fprintf(f, "%d %s %.1f\\n", list[i].roll, list[i].name, list[i].marks);
    fclose(f);
}

void add(void) {
    if (count == MAX) { printf("The list is full\\n"); return; }
    printf("Roll number, first name and marks: ");
    if (scanf("%d %29s %f", &list[count].roll, list[count].name, &list[count].marks) == 3) {
        count++;
        printf("Added\\n");
    }
}

void show(void) {
    int i;
    printf("Roll  Name            Marks\\n");
    for (i = 0; i < count; i++) printf("%-5d %-15s %.1f\\n", list[i].roll, list[i].name, list[i].marks);
}

int main(void) {
    int choice = 0;
    load();
    while (choice != 3) {
        printf("\\n1 Add  2 Show  3 Save and exit\\nChoice: ");
        if (scanf("%d", &choice) != 1) break;
        switch (choice) {
            case 1: add(); break;
            case 2: show(); break;
            case 3: save(); break;
            default: printf("Choose 1, 2 or 3\\n");
        }
    }
    return 0;
}
`;
const BANK = {
  'main.cpp': `#include <iostream>
#include <map>
#include <string>
#include "account.h"
using namespace std;

int main() {
    map<string, Account> bank;
    string command, name;
    double amount;

    cout << "Commands: add NAME, in NAME AMOUNT, out NAME AMOUNT, list, exit" << endl;
    while (cout << "> " && cin >> command && command != "exit") {
        try {
            if (command == "list") {
                for (auto &[owner, account] : bank) cout << owner << ": " << account.total() << endl;
            } else if (command == "add") {
                cin >> name;
                bank[name] = Account();
                cout << "Account for " << name << " opened" << endl;
            } else if (command == "in" || command == "out") {
                cin >> name >> amount;
                if (!bank.count(name)) throw runtime_error("there is no account for " + name);
                if (command == "in") bank[name].deposit(amount);
                else bank[name].withdraw(amount);
                cout << name << " now has " << bank[name].total() << endl;
            } else {
                cout << "I do not know that command" << endl;
            }
        } catch (const exception &e) {
            cout << "Problem: " << e.what() << endl;
        }
    }
    return 0;
}
`,
  'account.h': `#pragma once

class Account {
private:
    double balance = 0;

public:
    void deposit(double amount);
    void withdraw(double amount);
    double total() const { return balance; }
};
`,
  'account.cpp': `#include "account.h"
#include <stdexcept>

void Account::deposit(double amount) {
    if (amount <= 0) throw std::invalid_argument("the amount must be more than 0");
    balance += amount;
}

void Account::withdraw(double amount) {
    if (amount > balance) throw std::runtime_error("not enough money");
    balance -= amount;
}
`,
};
const RECORDS = {
  'Main.java': `import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        School school = new School("students.csv");

        while (true) {
            System.out.println();
            System.out.println("1 Add   2 List   3 Search   4 Save and exit");
            System.out.print("Choice: ");
            switch (in.nextLine().trim()) {
                case "1" -> add(in, school);
                case "2" -> school.print();
                case "3" -> {
                    System.out.print("Name: ");
                    school.search(in.nextLine().trim());
                }
                case "4" -> {
                    try {
                        school.save();
                        System.out.println("Saved. Bye!");
                    } catch (IOException e) {
                        System.out.println("Could not save: " + e.getMessage());
                    }
                    return;
                }
                default -> System.out.println("Please type 1, 2, 3 or 4");
            }
        }
    }

    static void add(Scanner in, School school) {
        System.out.print("Name: ");
        String name = in.nextLine().trim();
        System.out.print("Marks: ");
        try {
            school.add(new Student(name, Integer.parseInt(in.nextLine().trim())));
            System.out.println("Added " + name);
        } catch (NumberFormatException e) {
            System.out.println("Marks must be a whole number");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}
`,
  'Student.java': `public class Student implements Comparable<Student> {
    private final String name;
    private final int marks;

    public Student(String name, int marks) {
        if (name.isEmpty()) throw new IllegalArgumentException("The name is empty");
        if (marks < 0 || marks > 100) throw new IllegalArgumentException("Marks go from 0 to 100");
        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }

    public int getMarks() {
        return marks;
    }

    public String getGrade() {
        return marks >= 75 ? "Distinction" : marks >= 40 ? "Pass" : "Fail";
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(other.marks, marks);
    }

    @Override
    public String toString() {
        return String.format("%-12s %3d  %s", name, marks, getGrade());
    }
}
`,
  'School.java': `import java.io.*;
import java.util.*;

public class School {
    private final List<Student> students = new ArrayList<>();
    private final String file;

    public School(String file) {
        this.file = file;
        load();
    }

    public void add(Student s) {
        students.add(s);
    }

    public void print() {
        if (students.isEmpty()) {
            System.out.println("No students yet");
            return;
        }
        List<Student> sorted = new ArrayList<>(students);
        Collections.sort(sorted);
        for (Student s : sorted) System.out.println(s);
        double average = students.stream().mapToInt(Student::getMarks).average().orElse(0);
        System.out.printf("Average: %.1f%n", average);
    }

    public void search(String part) {
        boolean found = false;
        for (Student s : students) {
            if (s.getName().toLowerCase().contains(part.toLowerCase())) {
                System.out.println(s);
                found = true;
            }
        }
        if (!found) System.out.println("Nobody has that name");
    }

    public void save() throws IOException {
        try (PrintWriter out = new PrintWriter(file)) {
            for (Student s : students) out.println(s.getName() + "," + s.getMarks());
        }
    }

    private void load() {
        File f = new File(file);
        if (!f.exists()) return;
        try (BufferedReader in = new BufferedReader(new FileReader(f))) {
            String line;
            while ((line = in.readLine()) != null) {
                String[] p = line.split(",");
                students.add(new Student(p[0], Integer.parseInt(p[1])));
            }
            System.out.println(students.size() + " students loaded");
        } catch (IOException | RuntimeException e) {
            System.out.println("The file could not be read: " + e.getMessage());
        }
    }
}
`,
};
const TODO = {
  'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My tasks</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>My tasks</h1>
    <form id="form">
      <label for="title">New task</label>
      <div class="row">
        <input id="title" autocomplete="off" required>
        <button>Add</button>
      </div>
    </form>
    <div id="filters">
      <button data-show="all">All</button>
      <button data-show="open">Open</button>
      <button data-show="done">Done</button>
    </div>
    <ul id="list"></ul>
    <p id="count"></p>
  </main>
  <script type="module" src="script.js"></script>
</body>
</html>
`,
  'style.css': `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  color: #10223f;
  background: #f6f8fb;
}

main {
  max-width: 34rem;
  margin: 0 auto;
  padding: 24px 16px;
}

.row, #filters {
  display: flex;
  gap: 8px;
  margin: 8px 0 16px;
}

input {
  flex: 1;
  min-width: 0;
  font: inherit;
  padding: 10px;
  border: 1px solid #b9c4d8;
  border-radius: 6px;
}

button {
  font: inherit;
  padding: 10px 14px;
  border: 1px solid #1f4e96;
  border-radius: 6px;
  background: #fff;
  color: #1f4e96;
}

button.on, form button {
  background: #1f4e96;
  color: #fff;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #d9dfea;
}

li span {
  flex: 1;
}

li.done span {
  text-decoration: line-through;
  color: #6a768c;
}
`,
  'script.ts': `import { add, load, remove, toggle, visible, type Show, type Task } from "./tasks";

let tasks: Task[] = load();
let show: Show = "all";

/** Finds a part of the page, and stops with a clear message if it is missing. */
function find<T extends Element>(selector: string): T {
  const part = document.querySelector<T>(selector);
  if (!part) throw new Error(\`The page has no \${selector}\`);
  return part;
}

const form = find<HTMLFormElement>("#form");
const title = find<HTMLInputElement>("#title");
const list = find<HTMLUListElement>("#list");
const count = find<HTMLParagraphElement>("#count");
const filters = document.querySelectorAll<HTMLButtonElement>("#filters button");

function row(task: Task): HTMLLIElement {
  const li = document.createElement("li");
  li.className = task.done ? "done" : "";

  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = task.done;
  box.style.flex = "none";
  box.setAttribute("aria-label", \`Done: \${task.title}\`);
  box.addEventListener("change", () => change(toggle(tasks, task.id)));

  const text = document.createElement("span");
  text.textContent = task.title;

  const drop = document.createElement("button");
  drop.textContent = "Delete";
  drop.addEventListener("click", () => change(remove(tasks, task.id)));

  li.append(box, text, drop);
  return li;
}

function draw(): void {
  list.replaceChildren(...visible(tasks, show).map(row));
  const open = visible(tasks, "open").length;
  count.textContent = \`\${open} of \${tasks.length} still open\`;
  for (const b of filters) b.classList.toggle("on", b.dataset.show === show);
}

function change(next: Task[]): void {
  tasks = next;
  draw();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  change(add(tasks, title.value));
  title.value = "";
});

for (const b of filters) {
  b.addEventListener("click", () => {
    show = b.dataset.show as Show;
    draw();
  });
}

draw();
`,
  'tasks.ts': `// The tasks themselves. This file knows nothing about the page, so it is easy to test.
export interface Task {
  readonly id: number;
  title: string;
  done: boolean;
}

export type Show = "all" | "open" | "done";

const KEY = "tasks";

export function load(): Task[] {
  const text = localStorage.getItem(KEY);
  return text === null ? [] : (JSON.parse(text) as Task[]);
}

function save(tasks: Task[]): Task[] {
  localStorage.setItem(KEY, JSON.stringify(tasks));
  return tasks;
}

export function add(tasks: Task[], title: string): Task[] {
  const clean = title.trim();
  if (clean === "") return tasks;
  const id = Math.max(0, ...tasks.map((t) => t.id)) + 1;
  return save([...tasks, { id, title: clean, done: false }]);
}

export function toggle(tasks: Task[], id: number): Task[] {
  return save(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
}

export function remove(tasks: Task[], id: number): Task[] {
  return save(tasks.filter((t) => t.id !== id));
}

export function visible(tasks: Task[], show: Show): Task[] {
  switch (show) {
    case "all": return tasks;
    case "open": return tasks.filter((t) => !t.done);
    case "done": return tasks.filter((t) => t.done);
  }
}
`,
};
/** A small website in PHP with accounts, sessions and a database. */
const NOTES = {
  'index.php': R`<?php
require "lib.php";
$me = user() ?? go("login.php");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    checkToken();
    $text = trim($_POST["text"] ?? "");
    if ($text !== "") {
        $db->prepare("INSERT INTO notes (user_id, text) VALUES (?, ?)")->execute([$me["id"], $text]);
    } elseif (isset($_POST["delete"])) {
        // The user id is part of the question, so nobody can delete notes of others.
        $db->prepare("DELETE FROM notes WHERE id = ? AND user_id = ?")->execute([$_POST["delete"], $me["id"]]);
    }
    go("index.php");
}

$word = trim($_GET["q"] ?? "");
$st = $db->prepare("SELECT * FROM notes WHERE user_id = ? AND text LIKE ? ORDER BY id DESC");
$st->execute([$me["id"], "%$word%"]);
$notes = $st->fetchAll();

$title = "Notes of " . $me["name"];
require "parts/head.php";
?>
<form method="post" class="card">
  <?= token() ?>
  <label>New note <textarea name="text" rows="3" required></textarea></label>
  <button>Save</button>
</form>

<form method="get" class="row">
  <input name="q" value="<?= e($word) ?>" placeholder="Search" aria-label="Search">
  <button>Search</button>
</form>

<?php foreach ($notes as $n): ?>
  <form method="post" class="note">
    <?= token() ?>
    <p><?= nl2br(e($n["text"])) ?></p>
    <small><?= date("j M Y, H:i", $n["made"]) ?></small>
    <button name="delete" value="<?= $n["id"] ?>">Delete</button>
  </form>
<?php endforeach ?>
<?php if (!$notes): ?>
  <p><?= $word === "" ? "No notes yet. Write the first one." : "Nothing found." ?></p>
<?php endif ?>
<p><a href="logout.php">Log out</a></p>
</body>
</html>
`,
  'login.php': R`<?php
require "lib.php";
$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    checkToken();
    $name = trim($_POST["name"] ?? "");
    $password = $_POST["password"] ?? "";
    $st = $db->prepare("SELECT * FROM users WHERE name = ?");
    $st->execute([$name]);
    $user = $st->fetch();

    if ($name === "" || strlen($password) < 6) {
        $error = "Write a name and a password with at least 6 letters.";
    } elseif (isset($_POST["new"]) && $user) {
        $error = "This name is taken.";
    } elseif (isset($_POST["new"])) {
        // Only the hash is kept. Nobody can read the password from it.
        $hash = password_hash($password, PASSWORD_DEFAULT, ["cost" => 10]);
        $db->prepare("INSERT INTO users (name, hash) VALUES (?, ?)")->execute([$name, $hash]);
        login((int) $db->lastInsertId());
    } elseif ($user && password_verify($password, $user["hash"])) {
        login($user["id"]);
    } else {
        $error = "Name or password is wrong.";
    }
}

$title = "Welcome";
require "parts/head.php";
?>
<?php if ($error): ?>
  <p class="bad"><?= e($error) ?></p>
<?php endif ?>
<form method="post" class="card">
  <?= token() ?>
  <label>Name <input name="name" value="<?= e($_POST["name"] ?? "") ?>" autocomplete="username"></label>
  <label>Password <input name="password" type="password" autocomplete="current-password"></label>
  <button>Log in</button>
  <button name="new" value="1">Make an account</button>
</form>
</body>
</html>
`,
  'logout.php': R`<?php
require "lib.php";
$_SESSION = [];
session_destroy();
go("login.php");
`,
  'lib.php': R`<?php
session_start();
date_default_timezone_set("Asia/Kolkata");

$db = new PDO("sqlite:" . __DIR__ . "/notes.db");
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$db->exec("CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL, hash TEXT NOT NULL
)");
$db->exec("CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users,
    text TEXT NOT NULL, made INTEGER NOT NULL DEFAULT (unixepoch())
)");

/** Makes text safe for HTML. */
function e(string $text): string
{
    return htmlspecialchars($text);
}

/** Sends the browser to another page. */
function go(string $page): never
{
    header("Location: $page");
    exit;
}

/** The person who is logged in, or null. */
function user(): ?array
{
    global $db;
    $st = $db->prepare("SELECT id, name FROM users WHERE id = ?");
    $st->execute([$_SESSION["user"] ?? 0]);
    return $st->fetch() ?: null;
}

function login(int $id): never
{
    session_regenerate_id(true);
    $_SESSION["user"] = $id;
    go("index.php");
}

/** A secret number in every form shows that it comes from our own page. */
function token(): string
{
    $_SESSION["token"] ??= bin2hex(random_bytes(16));
    return '<input type="hidden" name="token" value="' . $_SESSION["token"] . '">';
}

function checkToken(): void
{
    if (!hash_equals($_SESSION["token"] ?? "", $_POST["token"] ?? "")) {
        http_response_code(403);
        exit("This form is too old. Go back and load the page again.");
    }
}
`,
  'parts/head.php': R`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($title) ?></title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
<h1><?= e($title) ?></h1>
`,
  'style.css': 'body {\n  font-family: sans-serif;\n  max-width: 40rem;\n  margin: 0 auto;\n  padding: 16px;\n  color: #14213d;\n}\nlabel {\n  display: block;\n  margin-bottom: 12px;\n}\ninput,\ntextarea {\n  display: block;\n  box-sizing: border-box;\n  width: 100%;\n  margin-top: 4px;\n  padding: 9px;\n  font: inherit;\n}\nbutton {\n  padding: 9px 14px;\n  font: inherit;\n}\n.row {\n  display: flex;\n  gap: 8px;\n  margin: 16px 0;\n}\n.note {\n  border-top: 1px solid #b8c0d0;\n  padding: 8px 0;\n}\n.note p {\n  overflow-wrap: anywhere;\n}\n.bad {\n  color: #a4161a;\n}\n',
};
const PHPSITE = {
  'index.php': R`<?php
$name = trim($_POST["name"] ?? "");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My PHP site</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello<?= $name === "" ? "" : ", " . htmlspecialchars($name) ?>!</h1>
  <p>Today is <?= date("l, j F Y") ?>.</p>
  <form method="post">
    <label>Your name <input name="name" value="<?= htmlspecialchars($name) ?>"></label>
    <button>Send</button>
  </form>
</body>
</html>
`,
  'style.css': 'body {\n  font-family: sans-serif;\n  padding: 24px;\n  color: #14213d;\n}\ninput,\nbutton {\n  font: inherit;\n  padding: 8px 12px;\n}\n',
};
const GOSITE = {
  'main.go': R`package main

import (
	"fmt"
	"html"
	"log"
	"net/http"
)

func home(w http.ResponseWriter, r *http.Request) {
	name := r.FormValue("name")
	if name == "" {
		name = "friend"
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, ${'`'}<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Go website</title>
  <style>
    body { font-family: sans-serif; padding: 24px; color: #14213d; }
    input, button { font: inherit; padding: 8px 12px; }
  </style>
</head>
<body>
  <h1>Hello, %s!</h1>
  <form method="post">
    <input name="name" placeholder="Your name" aria-label="Your name">
    <button>Send</button>
  </form>
</body>
</html>${'`'}, html.EscapeString(name))
}

func main() {
	http.HandleFunc("/{$}", home)

	log.Println("Server on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
`,
};
/** A class poll in Go: a web server, a package of its own, a test and a file with the votes. */
const POLL = {
  'main.go': R`// A small website for a class poll. The votes are kept in votes.json.
package main

import (
	"embed"
	"encoding/json"
	"errors"
	"html/template"
	"log"
	"net/http"
	"os"

	"poll/votes"
)

//go:embed pages
var pages embed.FS

var show = template.Must(template.ParseFS(pages, "pages/*.html"))

const file = "votes.json"

func main() {
	poll := votes.New("Which language shall we learn next?", "Go", "Python", "Java", "PHP")
	if data, err := os.ReadFile(file); err == nil {
		if err := json.Unmarshal(data, poll); err != nil {
			log.Println("The file with the votes is broken:", err)
		}
	}

	http.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		if err := show.ExecuteTemplate(w, "vote.html", poll.Result()); err != nil {
			log.Println(err)
		}
	})
	http.HandleFunc("GET /result", func(w http.ResponseWriter, r *http.Request) {
		if err := show.ExecuteTemplate(w, "result.html", poll.Result()); err != nil {
			log.Println(err)
		}
	})
	http.HandleFunc("POST /vote", func(w http.ResponseWriter, r *http.Request) {
		choice := r.FormValue("choice")
		if err := poll.Vote(choice); errors.Is(err, votes.ErrUnknown) {
			http.Error(w, "Please choose one of the answers.", http.StatusBadRequest)
			return
		}
		data, err := json.MarshalIndent(poll, "", "  ")
		if err == nil {
			err = os.WriteFile(file, data, 0o644)
		}
		if err != nil {
			http.Error(w, "The vote could not be saved.", http.StatusInternalServerError)
			return
		}
		log.Println("One vote for", choice)
		http.Redirect(w, r, "/result", http.StatusSeeOther)
	})
	http.HandleFunc("GET /api/result", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(poll.Result())
	})

	log.Println("Server on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
`,
  'votes/votes.go': R`// Package votes counts the answers of a poll.
package votes

import (
	"encoding/json"
	"errors"
	"slices"
	"sync"
)

// ErrUnknown says that the answer is not part of the poll.
var ErrUnknown = errors.New("unknown answer")

// Poll is safe for many requests at the same time.
type Poll struct {
	mu       sync.Mutex
	question string
	answers  []string
	count    map[string]int
}

// Line is one answer with its share of all votes.
type Line struct {
	Answer  string ${'`'}json:"answer"${'`'}
	Votes   int    ${'`'}json:"votes"${'`'}
	Percent int    ${'`'}json:"percent"${'`'}
}

// Result is what the pages show.
type Result struct {
	Question string ${'`'}json:"question"${'`'}
	Total    int    ${'`'}json:"total"${'`'}
	Lines    []Line ${'`'}json:"lines"${'`'}
}

func New(question string, answers ...string) *Poll {
	return &Poll{question: question, answers: answers, count: map[string]int{}}
}

// Vote counts one vote.
func (p *Poll) Vote(answer string) error {
	p.mu.Lock()
	defer p.mu.Unlock()
	if !slices.Contains(p.answers, answer) {
		return ErrUnknown
	}
	p.count[answer]++
	return nil
}

func (p *Poll) Result() Result {
	p.mu.Lock()
	defer p.mu.Unlock()
	r := Result{Question: p.question}
	for _, a := range p.answers {
		r.Total += p.count[a]
	}
	for _, a := range p.answers {
		line := Line{Answer: a, Votes: p.count[a]}
		if r.Total > 0 {
			line.Percent = line.Votes * 100 / r.Total
		}
		r.Lines = append(r.Lines, line)
	}
	return r
}

// MarshalJSON and UnmarshalJSON write and read only the numbers.
func (p *Poll) MarshalJSON() ([]byte, error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	return json.Marshal(p.count)
}

func (p *Poll) UnmarshalJSON(data []byte) error {
	p.mu.Lock()
	defer p.mu.Unlock()
	return json.Unmarshal(data, &p.count)
}
`,
  'votes/votes_test.go': R`package votes

import (
	"errors"
	"testing"
)

func TestResult(t *testing.T) {
	p := New("Tea or coffee?", "Tea", "Coffee")
	for _, a := range []string{"Tea", "Coffee", "Tea", "Tea"} {
		if err := p.Vote(a); err != nil {
			t.Fatal(err)
		}
	}
	r := p.Result()
	if r.Total != 4 || r.Lines[0].Votes != 3 || r.Lines[0].Percent != 75 {
		t.Errorf("wrong result: %+v", r)
	}
}

func TestUnknownAnswer(t *testing.T) {
	p := New("Tea or coffee?", "Tea", "Coffee")
	if err := p.Vote("Milk"); !errors.Is(err, ErrUnknown) {
		t.Errorf("got %v, want %v", err, ErrUnknown)
	}
	if n := p.Result().Total; n != 0 {
		t.Errorf("the vote was counted: %d", n)
	}
}
`,
  'pages/vote.html': R`{{template "top" .}}
<form method="post" action="/vote">
  {{range .Lines}}
    <label><input type="radio" name="choice" value="{{.Answer}}" required> {{.Answer}}</label>
  {{end}}
  <button>Vote</button>
</form>
<p><a href="/result">Show the result</a></p>
{{template "end"}}
`,
  'pages/result.html': R`{{template "top" .}}
{{range .Lines}}
  <p>{{.Answer}}: {{.Votes}}
    <span class="bar"><i style="width: {{.Percent}}%"></i></span></p>
{{end}}
<p>{{.Total}} votes. <a href="/">Vote again</a> or see it <a href="/api/result">as JSON</a>.</p>
{{template "end"}}
`,
  'pages/parts.html': R`{{define "top"}}<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Class poll</title>
  <style>
    body { font-family: sans-serif; margin: 0 auto; max-width: 32rem; padding: 24px; color: #14213d; }
    label { display: block; padding: 10px 0; }
    button { font: inherit; padding: 10px 18px; margin-top: 12px; }
    .bar { display: block; height: 12px; margin-top: 6px; background: #e6eaf0; }
    .bar i { display: block; height: 100%; background: #0f766e; }
  </style>
</head>
<body>
<h1>{{.Question}}</h1>
{{end}}
{{define "end"}}</body>
</html>{{end}}
`,
  'go.mod': 'module poll\n\ngo 1.27\n',
};
export const TEMPLATES = [
  { id: 'py', plain: true, kind: 'python', icon: 'code', t: ['Python program', 'Python प्रोग्राम'], d: ['An empty main.py', 'ख़ाली main.py'], files: { 'main.py': 'print("Hello from CodeTakhti")\n' } },
  { id: 'web', plain: true, kind: 'web', icon: 'globe', t: ['Website', 'वेबसाइट'], d: ['HTML, CSS and JavaScript', 'HTML, CSS और JavaScript'], files: { 'index.html': page('My website', '  <h1>Hello!</h1>\n  <p>Edit this page and tap Run.</p>\n  <button id="hello">Tap me</button>', true), 'style.css': 'body {\n  font-family: sans-serif;\n  margin: 0;\n  padding: 24px;\n  color: #10223f;\n}\n\nbutton {\n  font: inherit;\n  padding: 12px 20px;\n}\n', 'script.js': 'document.querySelector("#hello").addEventListener("click", () => {\n  document.querySelector("h1").textContent = "It works!";\n  console.log("Button tapped");\n});\n' } },
  { id: 'js', plain: true, kind: 'js', icon: 'code', t: ['JavaScript program', 'JavaScript प्रोग्राम'], d: ['Runs without a web page', 'बिना वेब पेज के चलता है'], files: { 'main.js': 'const name = prompt("Your name:");\nconsole.log(`Hello, ${name}!`);\n' } },
  { id: 'ts', plain: true, kind: 'ts', icon: 'code', t: 'TypeScript program', d: 'JavaScript with types, checked before it runs', files: { 'main.ts': 'const name: string = prompt("Your name:") ?? "friend";\nconsole.log(`Hello, ${name}!`);\n' } },
  { id: 'c', plain: true, kind: 'c', icon: 'code', t: 'C program', d: 'Compiled and run on your phone', files: { 'main.c': '#include <stdio.h>\n\nint main(void) {\n    char name[30];\n\n    printf("Your name: ");\n    scanf("%29s", name);\n    printf("Hello, %s!\\n", name);\n    return 0;\n}\n' } },
  { id: 'cpp', plain: true, kind: 'cpp', icon: 'code', t: 'C++ program', d: 'Compiled and run on your phone', files: { 'main.cpp': '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n\n    cout << "Your name: ";\n    getline(cin, name);\n    cout << "Hello, " << name << "!" << endl;\n    return 0;\n}\n' } },
  { id: 'java', plain: true, kind: 'java', icon: 'code', t: 'Java program', d: 'Compiled and run on your phone', files: { 'Main.java': 'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n\n        System.out.print("Your name: ");\n        String name = in.nextLine();\n        System.out.println("Hello, " + name + "!");\n    }\n}\n' } },
  { id: 'go', plain: true, kind: 'go', icon: 'code', t: 'Go program', d: 'Compiled and run on your phone', files: { 'main.go': 'package main\n\nimport "fmt"\n\nfunc main() {\n\tvar name string\n\n\tfmt.Print("Your name: ")\n\tfmt.Scan(&name)\n\tfmt.Printf("Hello, %s!\\n", name)\n}\n' } },
  { id: 'goweb', plain: true, kind: 'go', icon: 'globe', t: 'Go website', d: 'A web server on your phone', files: GOSITE },
  { id: 'php', plain: true, kind: 'php', icon: 'code', t: 'PHP program', d: 'Runs in the console', files: { 'main.php': '<?php\n$name = readline("Your name: ");\necho "Hello, $name!\\n";\n' } },
  { id: 'phpweb', plain: true, kind: 'php', icon: 'globe', t: 'PHP website', d: 'Pages and forms on your phone', files: PHPSITE, first: 'index.php' },
  { id: 'data', kind: 'python', icon: 'steps', t: ['Data and charts', 'डेटा और चार्ट'], d: ['Pandas and Matplotlib with a CSV file', 'CSV फ़ाइल के साथ Pandas और Matplotlib'], files: { 'main.py': 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv("marks.csv")\nprint(df.describe().round(1))\n\ndf.plot.bar(x="name", y=["maths", "science"], figsize=(6, 3.5))\nplt.title("Marks")\nplt.ylabel("Out of 100")\nplt.show()\n', 'marks.csv': 'name,maths,science\nAsha,88,92\nRavi,71,65\nMeena,94,89\nJohn,58,74\n' } },
  { id: 'sql', kind: 'sql', icon: 'db', t: ['SQL practice', 'SQL अभ्यास'], d: ['A small school database (SQLite)', 'स्कूल का छोटा डेटाबेस (SQLite)'], files: { 'practice.sql': "SELECT s.name, s.class, m.subject, m.score\nFROM students s\nJOIN marks m ON m.student_id = s.id\nWHERE m.score >= 80\nORDER BY m.score DESC;\n", 'setup.sql': "-- Run this file once to create the tables.\nDROP TABLE IF EXISTS marks;\nDROP TABLE IF EXISTS students;\n\nCREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  class INTEGER,\n  city TEXT\n);\n\nCREATE TABLE marks (\n  student_id INTEGER REFERENCES students(id),\n  subject TEXT,\n  score INTEGER\n);\n\nINSERT INTO students VALUES\n  (1, 'Asha', 10, 'Pune'), (2, 'Ravi', 9, 'Delhi'), (3, 'Meena', 10, 'Pune'), (4, 'John', 9, 'Kochi');\n\nINSERT INTO marks VALUES\n  (1, 'Maths', 88), (1, 'Science', 92), (2, 'Maths', 71), (2, 'Science', 65),\n  (3, 'Maths', 94), (3, 'Science', 89), (4, 'Maths', 58), (4, 'Science', 82);\n\nSELECT * FROM students;\n" }, first: 'setup.sql' },
  { id: 'game', kind: 'python', icon: 'target', t: ['Number guessing game', 'नंबर पहचानो खेल'], d: ['Python with input and loops', 'input और लूप के साथ Python'], files: { 'main.py': 'import random\n\nsecret = random.randint(1, 50)\ntries = 0\n\nprint("I am thinking of a number from 1 to 50.")\nwhile True:\n    guess = int(input("Your guess: "))\n    tries += 1\n    if guess < secret:\n        print("Higher")\n    elif guess > secret:\n        print("Lower")\n    else:\n        print(f"Correct! You needed {tries} tries.")\n        break\n' } },
  { id: 'tstodo', kind: 'web', icon: 'check', t: 'Task list in TypeScript', d: 'A web page with typed code in two files', files: TODO, first: 'script.ts' },
  { id: 'cmenu', kind: 'c', icon: 'db', t: 'Student records in C', d: 'Menu, structures and a file', files: { 'main.c': CMENU } },
  { id: 'cppbank', kind: 'cpp', icon: 'db', t: 'Bank accounts in C++', d: 'Classes in several files, with exceptions', files: BANK, first: 'main.cpp' },
  { id: 'javarecords', kind: 'java', icon: 'db', t: 'Student records in Java', d: 'Classes, a list, a menu and a file', files: RECORDS, first: 'Main.java' },
  { id: 'gopoll', kind: 'go', icon: 'db', t: 'Class poll in Go', d: 'A web server, templates, a package and tests', files: POLL, first: 'main.go' },
  { id: 'phpnotes', kind: 'php', icon: 'db', t: 'Notes with login in PHP', d: 'Accounts, sessions and a database', files: NOTES, first: 'index.php' },
  { id: 'portfolio', kind: 'web', icon: 'people', t: ['Portfolio page', 'पोर्टफ़ोलियो पेज'], d: ['Show your projects to others', 'अपने प्रोजेक्ट दूसरों को दिखाएँ'], files: { 'index.html': page('Your name', '  <header>\n    <h1>Your name</h1>\n    <p>Student developer</p>\n  </header>\n  <main>\n    <section>\n      <h2>Projects</h2>\n      <article>\n        <h3>Project one</h3>\n        <p>What it does and what you learned.</p>\n      </article>\n      <article>\n        <h3>Project two</h3>\n        <p>What it does and what you learned.</p>\n      </article>\n    </section>\n    <section>\n      <h2>Contact</h2>\n      <p><a href="https://github.com/">GitHub</a></p>\n    </section>\n  </main>', false), 'style.css': ':root { --ink: #10223f; --gold: #d9a12b; }\n\nbody { margin: 0; font-family: Georgia, serif; color: var(--ink); line-height: 1.6; }\nheader { background: var(--ink); color: white; padding: 56px 20px; }\nheader h1 { margin: 0; font-size: 2.4rem; }\nmain { max-width: 760px; margin: auto; padding: 20px; }\narticle { border-left: 4px solid var(--gold); padding-left: 16px; margin: 20px 0; }\na { color: inherit; }\n' } },
  { id: 'empty', plain: true, kind: 'code', icon: 'file', t: ['Empty project', 'ख़ाली प्रोजेक्ट'], d: ['Add your own files', 'अपनी फ़ाइलें जोड़ें'], files: {} },
];
