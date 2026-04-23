import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Scanner;

public class StudentCrudApp {
    private static final String URL = "jdbc:mysql://localhost:3306/labdb";
    private static final String USERNAME = "root";
    private static final String PASSWORD = "password";

    public static void main(String[] args) {
        try (
            Connection connection = DriverManager.getConnection(URL, USERNAME, PASSWORD);
            Scanner scanner = new Scanner(System.in)
        ) {
            createTable(connection);

            int choice;
            do {
                System.out.println("\n=== JDBC CRUD MENU ===");
                System.out.println("1. Insert Student");
                System.out.println("2. View Students");
                System.out.println("3. Update Student");
                System.out.println("4. Delete Student");
                System.out.println("5. Exit");
                System.out.print("Enter choice: ");
                choice = Integer.parseInt(scanner.nextLine());

                switch (choice) {
                    case 1 -> insertStudent(connection, scanner);
                    case 2 -> displayStudents(connection);
                    case 3 -> updateStudent(connection, scanner);
                    case 4 -> deleteStudent(connection, scanner);
                    case 5 -> System.out.println("Exiting application.");
                    default -> System.out.println("Invalid choice.");
                }
            } while (choice != 5);
        } catch (SQLException exception) {
            System.out.println("Database error: " + exception.getMessage());
        }
    }

    private static void createTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS students (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(120) NOT NULL UNIQUE,
                department VARCHAR(50) NOT NULL
            )
            """;
        try (Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }
    }

    private static void insertStudent(Connection connection, Scanner scanner) throws SQLException {
        String sql = "INSERT INTO students (name, email, department) VALUES (?, ?, ?)";
        try (PreparedStatement statement = connection.prepareStatement(sql)) {
            System.out.print("Name: ");
            statement.setString(1, scanner.nextLine());
            System.out.print("Email: ");
            statement.setString(2, scanner.nextLine());
            System.out.print("Department: ");
            statement.setString(3, scanner.nextLine());
            statement.executeUpdate();
            System.out.println("Student inserted successfully.");
        }
    }

    private static void displayStudents(Connection connection) throws SQLException {
        String sql = "SELECT * FROM students ORDER BY id";
        try (
            PreparedStatement statement = connection.prepareStatement(sql);
            ResultSet resultSet = statement.executeQuery()
        ) {
            System.out.println("\nID\tNAME\tEMAIL\tDEPARTMENT");
            while (resultSet.next()) {
                System.out.printf(
                    "%d\t%s\t%s\t%s%n",
                    resultSet.getInt("id"),
                    resultSet.getString("name"),
                    resultSet.getString("email"),
                    resultSet.getString("department")
                );
            }
        }
    }

    private static void updateStudent(Connection connection, Scanner scanner) throws SQLException {
        String sql = "UPDATE students SET name = ?, email = ?, department = ? WHERE id = ?";
        try (PreparedStatement statement = connection.prepareStatement(sql)) {
            System.out.print("Student ID to update: ");
            int id = Integer.parseInt(scanner.nextLine());
            System.out.print("New Name: ");
            statement.setString(1, scanner.nextLine());
            System.out.print("New Email: ");
            statement.setString(2, scanner.nextLine());
            System.out.print("New Department: ");
            statement.setString(3, scanner.nextLine());
            statement.setInt(4, id);
            int rows = statement.executeUpdate();
            System.out.println(rows > 0 ? "Student updated successfully." : "Student not found.");
        }
    }

    private static void deleteStudent(Connection connection, Scanner scanner) throws SQLException {
        String sql = "DELETE FROM students WHERE id = ?";
        try (PreparedStatement statement = connection.prepareStatement(sql)) {
            System.out.print("Student ID to delete: ");
            statement.setInt(1, Integer.parseInt(scanner.nextLine()));
            int rows = statement.executeUpdate();
            System.out.println(rows > 0 ? "Student deleted successfully." : "Student not found.");
        }
    }
}
