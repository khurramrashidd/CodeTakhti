// Example programs that the Java tools offer.
const COUNTER = `import javax.swing.*;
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
`;
const CALC = `import javax.swing.*;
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
`;
const LOGIN = `import javax.swing.*;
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
`;
const BALL = `import javax.swing.*;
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
`;
export const SWING = [['Button and label', 'Counter.java', COUNTER], ['Calculator', 'Calculator.java', CALC], ['Login form', 'LoginForm.java', LOGIN], ['Moving ball', 'Ball.java', BALL]];
export const DAO = `import java.sql.*;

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
`;
