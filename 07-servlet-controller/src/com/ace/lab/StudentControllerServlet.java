package com.ace.lab;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/students")
public class StudentControllerServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
        throws ServletException, IOException {
        List<String> students = new ArrayList<>();
        String sql = "SELECT name, email, department FROM students ORDER BY id";

        try (
            Connection connection = DbUtil.getConnection();
            PreparedStatement statement = connection.prepareStatement(sql);
            ResultSet resultSet = statement.executeQuery()
        ) {
            while (resultSet.next()) {
                students.add(
                    resultSet.getString("name") + " - " +
                    resultSet.getString("email") + " - " +
                    resultSet.getString("department")
                );
            }
        } catch (Exception exception) {
            request.setAttribute("error", exception.getMessage());
        }

        request.setAttribute("students", students);
        request.getRequestDispatcher("/student-list.jsp").forward(request, response);
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
        throws ServletException, IOException {
        String sql = "INSERT INTO students (name, email, department) VALUES (?, ?, ?)";

        try (
            Connection connection = DbUtil.getConnection();
            PreparedStatement statement = connection.prepareStatement(sql)
        ) {
            statement.setString(1, request.getParameter("name"));
            statement.setString(2, request.getParameter("email"));
            statement.setString(3, request.getParameter("department"));
            statement.executeUpdate();
            response.sendRedirect("students");
        } catch (Exception exception) {
            request.setAttribute("error", exception.getMessage());
            request.getRequestDispatcher("/student-form.jsp").forward(request, response);
        }
    }
}
