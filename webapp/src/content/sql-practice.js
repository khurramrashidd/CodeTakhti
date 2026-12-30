// Ready databases with questions. Every answer is checked against the result of `a`.
export const PRACTICE = [
  { id: 'college', name: 'College', about: 'Students, courses, marks and fees.', sql: `CREATE TABLE department (id INTEGER PRIMARY KEY, name TEXT NOT NULL, block TEXT);
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, born DATE, dept_id INTEGER REFERENCES department(id));
CREATE TABLE teacher (id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_id INTEGER REFERENCES department(id), salary INTEGER);
CREATE TABLE course (code TEXT PRIMARY KEY, title TEXT NOT NULL, credits INTEGER, teacher_id INTEGER REFERENCES teacher(id));
CREATE TABLE marks (student_id INTEGER REFERENCES student(id), code TEXT REFERENCES course(code), score INTEGER, PRIMARY KEY (student_id, code));
INSERT INTO department VALUES (1,'Computer','A'),(2,'Electronics','B'),(3,'Mechanical','C'),(4,'Civil','C');
INSERT INTO student VALUES (1,'Asha','Pune','2005-03-14',1),(2,'Ravi','Delhi','2004-11-02',1),(3,'Anita','Pune','2005-07-21',2),(4,'John','Kochi','2004-01-30',2),(5,'Farhan','Mumbai','2005-09-09',1),(6,'Sita','Mumbai','2004-05-17',3),(7,'Karan','Delhi','2005-12-25',3),(8,'Neha','Nagpur','2004-08-08',NULL);
INSERT INTO teacher VALUES (1,'Dr. Rao',1,95000),(2,'Prof. Iyer',1,82000),(3,'Dr. Khan',2,88000),(4,'Prof. Das',3,76000),(5,'Dr. Joshi',4,71000);
INSERT INTO course VALUES ('CS101','Programming',4,1),('CS102','Databases',4,2),('EC201','Circuits',3,3),('ME110','Machines',3,4),('CS205','Networks',3,2);
INSERT INTO marks VALUES (1,'CS101',91),(1,'CS102',84),(1,'CS205',77),(2,'CS101',68),(2,'CS102',35),(3,'EC201',88),(3,'CS101',72),(4,'EC201',59),(5,'CS101',95),(5,'CS102',90),(5,'CS205',81),(6,'ME110',64),(7,'ME110',38);`, ask: [
    ['Names of all students from Pune, in the order of the alphabet.', "SELECT name FROM student WHERE city = 'Pune' ORDER BY name;", 'WHERE picks the rows, ORDER BY sorts them.', 1],
    ['Name and city of students born in 2005.', "SELECT name, city FROM student WHERE born LIKE '2005%';", "A date is a text here, so LIKE '2005%' works."],
    ['How many students are there in each city? Show city and number.', 'SELECT city, COUNT(*) FROM student GROUP BY city;', 'GROUP BY makes one row for each city.'],
    ['Name of each student with the name of the department. Leave out students without a department.', 'SELECT s.name, d.name FROM student s JOIN department d ON d.id = s.dept_id;', 'JOIN with ON d.id = s.dept_id.'],
    ['The same list, but also with students who have no department.', 'SELECT s.name, d.name FROM student s LEFT JOIN department d ON d.id = s.dept_id;', 'LEFT JOIN keeps every row of the left table.'],
    ['Average score of each course code, only where the average is above 70.', 'SELECT code, AVG(score) FROM marks GROUP BY code HAVING AVG(score) > 70;', 'A condition on a group belongs in HAVING.'],
    ['Name of the student with the highest score in CS101.', "SELECT s.name FROM student s JOIN marks m ON m.student_id = s.id WHERE m.code = 'CS101' ORDER BY m.score DESC LIMIT 1;", 'Sort downwards and take one row.'],
    ['Names of students who have no marks at all.', 'SELECT name FROM student WHERE id NOT IN (SELECT student_id FROM marks);', 'NOT IN with an inner SELECT, or a LEFT JOIN with IS NULL.'],
    ['Names of teachers who earn more than the average teacher.', 'SELECT name FROM teacher WHERE salary > (SELECT AVG(salary) FROM teacher);', 'Work out the average in an inner SELECT.'],
    ['For each department name: the highest salary, highest first.', 'SELECT d.name, MAX(t.salary) FROM department d JOIN teacher t ON t.dept_id = d.id GROUP BY d.id ORDER BY MAX(t.salary) DESC;', 'JOIN, then GROUP BY, then ORDER BY.', 1]] },
  { id: 'shop', name: 'Shop', about: 'Customers, products and orders.', sql: `CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, joined DATE);
CREATE TABLE product (id INTEGER PRIMARY KEY, name TEXT NOT NULL, kind TEXT, price REAL, stock INTEGER);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customer(id), day DATE, status TEXT);
CREATE TABLE item (order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES product(id), qty INTEGER, PRIMARY KEY (order_id, product_id));
INSERT INTO customer VALUES (1,'Imran','Patna','2025-01-10'),(2,'Lata','Patna','2025-02-18'),(3,'George','Kochi','2025-03-05'),(4,'Pooja','Delhi','2025-03-30'),(5,'Suresh','Delhi','2025-06-12');
INSERT INTO product VALUES (1,'LED bulb','Light',90,120),(2,'Tube light','Light',240,35),(3,'Ceiling fan','Fan',1650,14),(4,'Table fan','Fan',1200,0),(5,'Extension board','Wire',320,60),(6,'Copper wire','Wire',780,22);
INSERT INTO orders VALUES (1,1,'2026-01-05','paid'),(2,1,'2026-02-11','paid'),(3,2,'2026-02-14','open'),(4,3,'2026-03-01','paid'),(5,4,'2026-03-09','cancelled'),(6,2,'2026-03-20','paid');
INSERT INTO item VALUES (1,1,10),(1,5,1),(2,3,2),(3,2,4),(3,1,6),(4,6,3),(5,4,1),(6,1,5),(6,3,1),(6,5,2);`, ask: [
    ['Name and price of products that cost more than 500, the most expensive first.', 'SELECT name, price FROM product WHERE price > 500 ORDER BY price DESC;', 'ORDER BY price DESC sorts downwards.', 1],
    ['Names of products that are out of stock.', 'SELECT name FROM product WHERE stock = 0;', 'stock = 0'],
    ['For each kind: how many products, and the average price.', 'SELECT kind, COUNT(*), AVG(price) FROM product GROUP BY kind;', 'COUNT(*) and AVG(price) with GROUP BY kind.'],
    ['The value of the whole stock (price times stock) as one number.', 'SELECT SUM(price * stock) FROM product;', 'SUM can add up a calculation.'],
    ['Order number and total price of every order.', 'SELECT i.order_id, SUM(i.qty * p.price) FROM item i JOIN product p ON p.id = i.product_id GROUP BY i.order_id;', 'Join item with product, then group by order.'],
    ['Names of customers who never placed an order.', 'SELECT c.name FROM customer c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;', 'LEFT JOIN and then look for IS NULL.'],
    ['How much each customer has paid: name and sum, only orders with the status paid.', "SELECT c.name, SUM(i.qty * p.price) FROM customer c JOIN orders o ON o.customer_id = c.id JOIN item i ON i.order_id = o.id JOIN product p ON p.id = i.product_id WHERE o.status = 'paid' GROUP BY c.id;", 'Three joins, WHERE for the status, GROUP BY the customer.'],
    ['Name of the product that was sold most often (sum of qty).', 'SELECT p.name FROM product p JOIN item i ON i.product_id = p.id GROUP BY p.id ORDER BY SUM(i.qty) DESC LIMIT 1;', 'ORDER BY SUM(qty) DESC LIMIT 1.'],
    ['Number of orders for each month, as 2026-01 and so on, in the order of time.', 'SELECT substr(day, 1, 7), COUNT(*) FROM orders GROUP BY substr(day, 1, 7) ORDER BY 1;', 'substr(day, 1, 7) or strftime gives year and month.', 1],
    ['Name of each product with the word "low" if fewer than 20 are left, otherwise "ok".', "SELECT name, CASE WHEN stock < 20 THEN 'low' ELSE 'ok' END FROM product;", 'CASE WHEN ... THEN ... ELSE ... END']] },
  { id: 'library', name: 'Library', about: 'Books, members and loans.', sql: `CREATE TABLE author (id INTEGER PRIMARY KEY, name TEXT NOT NULL, country TEXT);
CREATE TABLE book (id INTEGER PRIMARY KEY, title TEXT NOT NULL, author_id INTEGER REFERENCES author(id), year INTEGER, copies INTEGER);
CREATE TABLE member (id INTEGER PRIMARY KEY, name TEXT NOT NULL, class INTEGER);
CREATE TABLE loan (id INTEGER PRIMARY KEY, book_id INTEGER REFERENCES book(id), member_id INTEGER REFERENCES member(id), taken DATE, back DATE);
INSERT INTO author VALUES (1,'R. K. Narayan','India'),(2,'Ruskin Bond','India'),(3,'Jules Verne','France'),(4,'Agatha Christie','Britain'),(5,'Premchand','India');
INSERT INTO book VALUES (1,'Swami and Friends',1,1935,4),(2,'The Guide',1,1958,2),(3,'The Room on the Roof',2,1956,3),(4,'The Blue Umbrella',2,1980,5),(5,'Around the World in Eighty Days',3,1872,2),(6,'Murder on the Orient Express',4,1934,1),(7,'Godaan',5,1936,3);
INSERT INTO member VALUES (1,'Aman',9),(2,'Bela',10),(3,'Chetan',9),(4,'Divya',11),(5,'Esha',10);
INSERT INTO loan VALUES (1,1,1,'2026-04-01','2026-04-12'),(2,5,1,'2026-04-15',NULL),(3,6,2,'2026-04-02','2026-04-20'),(4,1,3,'2026-04-14','2026-04-22'),(5,4,2,'2026-04-21',NULL),(6,1,2,'2026-05-02',NULL),(7,3,4,'2026-05-03','2026-05-10');`, ask: [
    ['Titles of books that appeared before 1940, the oldest first.', 'SELECT title FROM book WHERE year < 1940 ORDER BY year;', 'WHERE and ORDER BY.', 1],
    ['Title of each book with the name of its author.', 'SELECT b.title, a.name FROM book b JOIN author a ON a.id = b.author_id;', 'JOIN author ON a.id = b.author_id'],
    ['Titles of all books that contain the word "the" (large or small letters).', "SELECT title FROM book WHERE title LIKE '%the%';", 'LIKE does not care about large and small letters here.'],
    ['How many books of authors from each country? Show country and number of titles.', 'SELECT a.country, COUNT(*) FROM book b JOIN author a ON a.id = b.author_id GROUP BY a.country;', 'Join first, then GROUP BY country.'],
    ['Names of members who have a book that is not yet back, each name once.', 'SELECT DISTINCT m.name FROM member m JOIN loan l ON l.member_id = m.id WHERE l.back IS NULL;', 'IS NULL, and DISTINCT for no repeated names.'],
    ['Titles of books that nobody has ever borrowed.', 'SELECT title FROM book WHERE NOT EXISTS (SELECT 1 FROM loan WHERE loan.book_id = book.id);', 'NOT EXISTS, NOT IN or a LEFT JOIN.'],
    ['Loan number and the number of days the book was away, for returned books.', 'SELECT id, julianday(back) - julianday(taken) FROM loan WHERE back IS NOT NULL;', 'julianday() turns a date into a number of days.'],
    ['Title of the book that was borrowed most often, and how often.', 'SELECT b.title, COUNT(*) FROM book b JOIN loan l ON l.book_id = b.id GROUP BY b.id ORDER BY COUNT(*) DESC LIMIT 1;', 'Group, sort by COUNT(*), take one.'],
    ['For each class: how many loans, also classes with none.', 'SELECT m.class, COUNT(l.id) FROM member m LEFT JOIN loan l ON l.member_id = m.id GROUP BY m.class;', 'COUNT(l.id) does not count NULL.'],
    ['Every title with its place by age inside its author (1 = oldest).', 'SELECT title, ROW_NUMBER() OVER (PARTITION BY author_id ORDER BY year) FROM book;', 'ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)']] },
  { id: 'railway', name: 'Railway', about: 'Stations, trains, stops and tickets.', sql: `CREATE TABLE station (code TEXT PRIMARY KEY, name TEXT NOT NULL, state TEXT);
CREATE TABLE train (no INTEGER PRIMARY KEY, name TEXT NOT NULL, kind TEXT);
CREATE TABLE stop (train_no INTEGER REFERENCES train(no), seq INTEGER, code TEXT REFERENCES station(code), km INTEGER, leaves TEXT, PRIMARY KEY (train_no, seq));
CREATE TABLE ticket (pnr INTEGER PRIMARY KEY, train_no INTEGER REFERENCES train(no), passenger TEXT, from_code TEXT REFERENCES station(code), to_code TEXT REFERENCES station(code), day DATE, fare INTEGER);
INSERT INTO station VALUES ('AAA','Anandpur','Maharashtra'),('BBB','Belapur Road','Maharashtra'),('CCC','Chandgarh','Gujarat'),('DDD','Devnagar','Rajasthan'),('EEE','Eknath City','Delhi');
INSERT INTO train VALUES (101,'Sahyadri Express','Express'),(102,'Night Mail','Mail'),(103,'Shuttle','Local'),(104,'Desert Queen','Express');
INSERT INTO stop VALUES (101,1,'AAA',0,'06:10'),(101,2,'BBB',35,'06:50'),(101,3,'CCC',410,'12:30'),(101,4,'EEE',1380,'22:05'),(102,1,'AAA',0,'21:00'),(102,2,'CCC',400,'03:15'),(102,3,'DDD',900,'10:40'),(103,1,'AAA',0,'08:00'),(103,2,'BBB',35,'08:50'),(104,1,'CCC',0,'17:00'),(104,2,'DDD',500,'23:20'),(104,3,'EEE',980,'06:45');
INSERT INTO ticket VALUES (5001,101,'Asha','AAA','EEE','2026-05-01',1450),(5002,101,'Ravi','AAA','CCC','2026-05-01',620),(5003,102,'Meena','AAA','DDD','2026-05-02',980),(5004,103,'John','AAA','BBB','2026-05-02',15),(5005,103,'Asha','BBB','AAA','2026-05-03',15),(5006,104,'Farhan','CCC','EEE','2026-05-03',1120),(5007,101,'Asha','CCC','EEE','2026-05-04',900);`, ask: [
    ['Names of all express trains.', "SELECT name FROM train WHERE kind = 'Express';", "kind = 'Express'"],
    ['Names of the stations of train 101, in the order of the journey.', 'SELECT s.name FROM stop p JOIN station s ON s.code = p.code WHERE p.train_no = 101 ORDER BY p.seq;', 'Join stop with station and sort by seq.', 1],
    ['Name of each train and the length of its way in km.', 'SELECT t.name, MAX(p.km) FROM train t JOIN stop p ON p.train_no = t.no GROUP BY t.no;', 'The last stop has the largest km.'],
    ['Money from tickets for each day, in the order of time.', 'SELECT day, SUM(fare) FROM ticket GROUP BY day ORDER BY day;', 'SUM(fare) with GROUP BY day.', 1],
    ['Passengers with more than one ticket, and how many.', 'SELECT passenger, COUNT(*) FROM ticket GROUP BY passenger HAVING COUNT(*) > 1;', 'HAVING COUNT(*) > 1'],
    ['Passenger, name of the first station and name of the last station of every ticket.', 'SELECT t.passenger, a.name, b.name FROM ticket t JOIN station a ON a.code = t.from_code JOIN station b ON b.code = t.to_code;', 'Join the table station twice, with two short names.'],
    ['Names of trains that stop in both CCC and EEE.', "SELECT name FROM train WHERE no IN (SELECT train_no FROM stop WHERE code = 'CCC') AND no IN (SELECT train_no FROM stop WHERE code = 'EEE');", 'Two inner SELECTs with AND.'],
    ['Names of trains that go from CCC to EEE (CCC comes first).', "SELECT t.name FROM train t JOIN stop a ON a.train_no = t.no AND a.code = 'CCC' JOIN stop b ON b.train_no = t.no AND b.code = 'EEE' WHERE a.seq < b.seq;", 'Join stop twice and compare seq.'],
    ['Number of stops of each station name, also stations where no train stops.', 'SELECT s.name, COUNT(p.train_no) FROM station s LEFT JOIN stop p ON p.code = s.code GROUP BY s.code;', 'LEFT JOIN from station.'],
    ['For train 101: name of the station and the km from the stop before (empty for the first).', 'SELECT s.name, p.km - LAG(p.km) OVER (ORDER BY p.seq) FROM stop p JOIN station s ON s.code = p.code WHERE p.train_no = 101;', 'LAG(km) OVER (ORDER BY seq) is the value of the row before.']] },
];
