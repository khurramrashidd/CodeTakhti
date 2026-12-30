import{b as g}from"./part-KIMG4ZMS.js";import"./part-54DVIFDB.js";import{l as j,m as k,u as E}from"./part-JJIEQP4Q.js";import"./part-5LXKWQFC.js";import{a as s,b as w,c as C}from"./part-SXMUGBZH.js";import"./part-6HOC2VDO.js";import"./part-4YZKPBEI.js";import"./part-QD5EPKYP.js";import"./part-2S7SWONJ.js";import"./part-26NKXJDY.js";import"./part-IUN3QCTP.js";var N=`import javax.swing.*;
import java.awt.*;

public class Counter {
    private static int count = 0;

    public static void main(String[] args) {
        JFrame frame = new JFrame("Counter");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setLayout(new FlowLayout());

        JLabel label = new JLabel("Tapped 0 times");
        JButton button = new JButton("Tap me");
        button.addActionListener(e -> {
            count++;
            label.setText("Tapped " + count + " times");
        });

        frame.add(button);
        frame.add(label);
        frame.setSize(320, 140);
        frame.setVisible(true);
    }
}
`,M=`import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class Calculator extends JFrame implements ActionListener {
    private final JTextField display = new JTextField();
    private double first = 0;
    private String sign = "=";
    private boolean fresh = true;

    public Calculator() {
        super("Calculator");
        display.setEditable(false);
        display.setHorizontalAlignment(JTextField.RIGHT);
        display.setFont(new Font("SansSerif", Font.PLAIN, 26));
        add(display, BorderLayout.NORTH);

        JPanel keys = new JPanel(new GridLayout(4, 4, 6, 6));
        for (String k : "7 8 9 / 4 5 6 * 1 2 3 - C 0 = +".split(" ")) {
            JButton b = new JButton(k);
            b.setFont(new Font("SansSerif", Font.PLAIN, 20));
            b.addActionListener(this);
            keys.add(b);
        }
        add(keys);

        setSize(300, 380);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        String k = e.getActionCommand();
        if (Character.isDigit(k.charAt(0))) {
            display.setText(fresh ? k : display.getText() + k);
            fresh = false;
        } else if (k.equals("C")) {
            first = 0;
            sign = "=";
            display.setText("");
            fresh = true;
        } else {
            double now = display.getText().isEmpty() ? 0 : Double.parseDouble(display.getText());
            switch (sign) {
                case "+": first += now; break;
                case "-": first -= now; break;
                case "*": first *= now; break;
                case "/": first /= now; break;
                default: first = now;
            }
            display.setText(first == (long) first ? String.valueOf((long) first) : String.valueOf(first));
            sign = k;
            fresh = true;
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(Calculator::new);
    }
}
`,I=`import javax.swing.*;
import java.awt.*;

public class LoginForm {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Login");
        JPanel form = new JPanel(new GridLayout(3, 2, 8, 8));
        form.setBorder(BorderFactory.createEmptyBorder(12, 12, 12, 12));

        JTextField user = new JTextField(12);
        JPasswordField pass = new JPasswordField(12);
        JButton login = new JButton("Log in");

        form.add(new JLabel("Name"));
        form.add(user);
        form.add(new JLabel("Password"));
        form.add(pass);
        form.add(new JLabel(""));
        form.add(login);

        login.addActionListener(e -> {
            String word = new String(pass.getPassword());
            if (user.getText().equals("admin") && word.equals("1234")) {
                JOptionPane.showMessageDialog(frame, "Welcome, " + user.getText());
            } else {
                JOptionPane.showMessageDialog(frame, "Wrong name or password", "Login", JOptionPane.ERROR_MESSAGE);
            }
        });

        frame.add(form);
        frame.pack();
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}
`,G=`import javax.swing.*;
import java.awt.*;

public class Ball extends JPanel {
    private int x = 40, y = 40, dx = 4, dy = 3;

    public Ball() {
        setBackground(new Color(15, 30, 60));
        new Timer(30, e -> {
            if (x + dx < 0 || x + dx > getWidth() - 40) dx = -dx;
            if (y + dy < 0 || y + dy > getHeight() - 40) dy = -dy;
            x += dx;
            y += dy;
            repaint();
        }).start();
    }

    @Override
    protected void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.ORANGE);
        g.fillOval(x, y, 40, 40);
        g.setColor(Color.WHITE);
        g.drawString("x = " + x + ", y = " + y, 10, 20);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Moving ball");
        frame.add(new Ball());
        frame.setSize(340, 300);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}
`,F=[["Button and label","Counter.java",N],["Calculator","Calculator.java",M],["Login form","LoginForm.java",I],["Moving ball","Ball.java",G]],O=`import java.sql.*;

public class StudentDatabase {
    public static void main(String[] args) throws Exception {
        Class.forName("com.mysql.cj.jdbc.Driver");
        String url = "jdbc:mysql://localhost:3306/college";

        try (Connection con = DriverManager.getConnection(url, "root", "")) {
            try (Statement st = con.createStatement()) {
                st.executeUpdate("CREATE TABLE IF NOT EXISTS student ("
                    + "id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(40), marks DOUBLE)");
            }

            String insert = "INSERT INTO student (name, marks) VALUES (?, ?)";
            try (PreparedStatement ps = con.prepareStatement(insert)) {
                ps.setString(1, "Asha");
                ps.setDouble(2, 88.5);
                ps.executeUpdate();
                ps.setString(1, "Ravi");
                ps.setDouble(2, 74);
                ps.executeUpdate();
            }

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT * FROM student ORDER BY marks DESC")) {
                while (rs.next()) {
                    System.out.printf("%d  %-10s %.1f%n", rs.getInt("id"), rs.getString("name"), rs.getDouble("marks"));
                }
            }
        }
    }
}
`;var L=e=>a=>a.run({trace:e}),Y=L("cells"),K=L("lanes"),A=e=>{let a=e.target();if(!a||a.kind!=="java")throw new Error("Open a Java file first");return a},x=(e,a)=>{let t=/^(.*?)(\.java)$/.exec(a),r=a,i=2;for(;e.files.has(r);)r=t[1]+i+++t[2];return r},B=async(e,a,t)=>{let r=x(e,a),i=a.replace(".java",""),p=r.replace(".java","");await e.addFile(r,i===p?t:t.replaceAll(new RegExp(`\\b${i}\\b`,"g"),p),!0),await e.run()};async function Z(e){let a=A(e);if(/\b(?:javax\.swing|java\.awt)\b/.test(await e.read(a.file))){await e.run();return}let t=[["Windows","JFrame, JDialog, JPanel, JTabbedPane, JScrollPane, JSplitPane"],["Parts","JLabel, JButton, JTextField, JPasswordField, JTextArea, JCheckBox, JRadioButton, JComboBox, JList, JTable, JSlider, JSpinner, JProgressBar"],["Menus","JMenuBar, JMenu, JMenuItem"],["Questions","JOptionPane"],["Layouts","Flow, Border, Grid, Box, Card, GridBag, or none"],["Drawing","paint, paintComponent, Graphics, Graphics2D, Color, Font"],["Events","action, mouse, key, focus, item, change, window; Timer"],["AWT","Frame, Button, Label, TextField, TextArea, Checkbox, Choice, List, Canvas"]];e.showTool("Window",[s("p",null,"Programs with JFrame open their window here. Run them as usual."),s("h3",null,"Examples"),s("div",{class:"row"},F.map(([r,i,p],v)=>g(r,"plus",()=>B(e,i,p),v?"":"primary"))),s("table",{class:"data"},s("tbody",null,t.map(([r,i])=>s("tr",null,s("td",null,r),s("td",{class:"small"},i))))),s("p",{class:"muted small"},"The windows look plain, and some rare classes are missing. On a computer the same program looks like a normal Swing program.")])}async function S(e){let a=e.showTool("Tests",null),t=[...e.files.keys()].filter(n=>/\.java$/i.test(n)),r=new Map;for(let n of t)r.set(n,await e.read(n));let i=t.filter(n=>/@(?:Test|RepeatedTest)\b/.test(r.get(n)));if(!i.length){let n=e.active&&t.includes(e.active.path)?e.active.path:t[0],{classes:u}=await import("./part-Q4DA4XFA.js"),c=(n?u(r.get(n),"java",n):[]).find(m=>m.kind==="class"&&m.methods.some($=>$.name!=="main"&&$.name!==m.name.split(".").pop()&&$.vis!=="-")),f=c&&c.methods.find(m=>m.name!=="main"&&m.name!==c.name.split(".").pop()&&m.vis!=="-"),T=c?`${c.name.split(".").pop()}Test.java`:"CalculatorTest.java",J=n&&(/^\s*package\s+[\w.]+\s*;/m.exec(r.get(n))||[""])[0].trim(),R=c?`    @Test
    void ${f.name}GivesTheRightResult() {
${f.stat?"":`        // ${c.name} x = new ${c.name}(...);
`}        // assertEquals(expected, ${f.stat?c.name:"x"}.${f.name}(${f.args.trim()?"...":""}));
        assertTrue(true);
    }
`:`    int add(int a, int b) {
        return a + b;
    }

    @Test
    void addsTwoNumbers() {
        assertEquals(5, add(2, 3));
    }

    @Test
    void dividingByZeroFails() {
        assertThrows(ArithmeticException.class, () -> System.out.println(1 / add(0, 0)));
    }
`;w(a,s("p",null,"A test calls your methods and says what must come out. JUnit 5 and JUnit 4 both work."),s("pre",null,`@Test
void addsTwoNumbers() {
    assertEquals(5, Calc.add(2, 3));
}`),g(`Make ${T}`,"plus",async()=>{let m=n?n.replace(/[^/]*$/,""):"";await e.addFile(x(e,m+T),`${J?`${J}

`:""}import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ${T.replace(".java","")} {
${R}}
`,!0),await S(e)},"primary"));return}if(k())throw new Error("Stop the program first");await e.saveNow(),w(a,s("p",{class:"busy"},"Testing..."));let p=await e.projectFiles(n=>(n.size||0)<8e6),v=e.active&&i.includes(e.active.path)?[e.active.path]:i,d=[],l=null;for(let n of v){let u=await j.java.run({job:"junit",entry:n,code:r.get(n),files:p},{},3e4);if(u.stopped){e.app.header(),w(a,s("p",{class:"bad-text"},"The tests did not end in 30 seconds. A loop may never end."));return}u.error&&(l=l||u.error);for(let o of u.results||[])d.push({...o,from:n})}if(e.app.header(),l&&(w(a,s("p",{class:"bad-text"},l.type==="CompileError"?"The program has a mistake, so no test could run.":l.type),s("pre",null,l.text||l.msg),s("div",{class:"row"},l.line?g(`Go to line ${l.line}`,"next",()=>e.jump({line:l.line,file:l.file})):null,g("Test again","refresh",()=>S(e),"primary"))),l.line&&e.markError(l,l.file),!d.length))return;let y=d.filter(n=>!n.ok&&!n.skip).length,h=new Map;for(let n of d)h.has(n.group)||h.set(n.group,[]),h.get(n.group).push(n);let P=n=>/^(AssertionFailedError|AssertionError|ComparisonFailure)$/.test(n.type)?n.msg||"The check failed":`${n.type}${n.msg?`: ${n.msg}`:""}`;a[l?"append":"replaceChildren"](s("p",{class:y?"bad-text":"good"},y?`${y} of ${d.length} tests failed`:d.length===1?"The test passed":`All ${d.length} tests passed`),...[...h].flatMap(([n,u])=>[s("h3",null,n),s("ul",{class:"results"},u.map(o=>s("li",{class:o.skip?"":o.ok?"ok":"no"},C(o.skip?"next":o.ok?"check":"close",20),s("div",{class:"grow"},o.name,s("span",{class:"muted small"},o.skip?" left out":` ${o.ms} ms`),o.error?[s("pre",null,P(o.error)),o.error.line?s("button",{type:"button",class:"link",onclick:()=>e.jump({line:o.error.line,file:o.error.file||o.from})},`Go to line ${o.error.line}`):null]:null,o.out?s("pre",{class:"muted"},o.out):null))))]),s("div",{class:"row"},g("Test again","refresh",()=>S(e),"primary")))}async function ee(e){let{dbView:a}=await import("./part-MQEFJJSL.js"),t=e.showTool("Database",null),r=g("Make an example","plus",()=>B(e,"StudentDatabase.java",O),"primary"),i=s("details",null,s("summary",null,"How JDBC works here"),s("p",null,"The addresses for MySQL, Oracle, PostgreSQL and SQLite all open a SQLite file in this project. ",s("code",null,"jdbc:mysql://localhost:3306/college")," becomes ",s("code",null,"college.db"),". User name and password do not matter."),s("p",null,"Class.forName, Statement, PreparedStatement, ResultSet, metadata, commit and rollback work. Stored procedures do not."));await a(e,t,[s("p",null,"Database programs run without a server. The tables stay in a file of this project."),s("div",{class:"row"},r),i]),t.childNodes.length>3&&t.append(i)}var b=e=>e[0].toUpperCase()+e.slice(1),D=e=>/^(int|long|short|byte|char|boolean|float|double)$/.test(e),q=(e,a,t)=>e.type==="double"?`Double.compare(${a}, ${t}) == 0`:e.type==="float"?`Float.compare(${a}, ${t}) == 0`:D(e.type)?`${a} == ${t}`:/\[\]$/.test(e.type)?`java.util.Arrays.equals(${a}, ${t})`:`java.util.Objects.equals(${a}, ${t})`,U=e=>e.type==="boolean"?/^is[A-Z]/.test(e.name)?e.name:`is${b(e.name)}`:`get${b(e.name)}`,_={full:["Constructor with all fields",(e,a)=>[`public ${e.name}(${a.map(t=>`${t.type} ${t.name}`).join(", ")}) {`,...a.map(t=>`    this.${t.name} = ${t.name};`),"}"]],empty:["Constructor without values",e=>[`public ${e.name}() {`,"}"]],get:["Getters",(e,a)=>a.flatMap((t,r)=>[...r?[""]:[],`public ${t.type} ${U(t)}() {`,`    return ${t.name};`,"}"])],set:["Setters",(e,a)=>a.filter(t=>!t.fixed).flatMap((t,r)=>[...r?[""]:[],`public void set${b(t.name)}(${t.type} ${t.name}) {`,`    this.${t.name} = ${t.name};`,"}"])],str:["toString",(e,a)=>["@Override","public String toString() {",`    return "${e.name}{${a.map((t,r)=>`${r?' + ", ':""}${t.name}=" + ${/\[\]$/.test(t.type)?`java.util.Arrays.toString(${t.name})`:t.name}`).join("")} + "}";`,"}"]],eq:["equals and hashCode",(e,a)=>["@Override","public boolean equals(Object o) {","    if (this == o) return true;","    if (o == null || getClass() != o.getClass()) return false;",`    ${e.name} other = (${e.name}) o;`,`    return ${a.map(t=>q(t,t.name,`other.${t.name}`)).join(" && ")};`,"}","","@Override","public int hashCode() {",`    return java.util.Objects.hash(${a.map(t=>/\[\]$/.test(t.type)?`java.util.Arrays.hashCode(${t.name})`:t.name).join(", ")});`,"}"]],cmp:["compareTo (for sorting)",(e,a)=>[`public int compareTo(${e.name} other) {`,...a.slice(0,2).map((t,r,i)=>{let p=D(t.type)?`${{int:"Integer",char:"Character"}[t.type]||b(t.type)}.compare(${t.name}, other.${t.name})`:`${t.name}.compareTo(other.${t.name})`;return r===i.length-1?`    return ${p};`:`    int c = ${p};
    if (c != 0) return c;`}).flatMap(t=>t.split(`
`)),"}"]]};async function te(e){if(E(e.active.path)!=="java")throw new Error("Open a Java file first");let{makeFor:a}=await import("./part-2TFTBPPA.js"),{classes:t}=await import("./part-Q4DA4XFA.js");await a(e,t,"java",_,r=>r.kind==="class"||r.kind==="abstract"||r.kind==="enum")}async function ae(e){A(e);let{versionTool:a}=await import("./part-OXSZHGSD.js");await a(e,"java")}export{_ as JAVA_MAKE,Y as collectionTool,ee as jdbcTool,S as junitTool,te as makerTool,Z as swingTool,K as threadTool,ae as versionTool};
