<%@ page contentType="text/html;charset=UTF-8" %>
<%@ page import="java.util.List" %>
<html>
<head>
    <title>Student List</title>
</head>
<body>
    <h2>Saved Students</h2>
    <% if (request.getAttribute("error") != null) { %>
      <p style="color:red;"><%= request.getAttribute("error") %></p>
    <% } %>
    <ul>
      <%
        List<String> students = (List<String>) request.getAttribute("students");
        if (students != null) {
          for (String student : students) {
      %>
        <li><%= student %></li>
      <%
          }
        }
      %>
    </ul>
    <a href="student-form.jsp">Add Another Student</a>
</body>
</html>
