<%@ page contentType="text/html;charset=UTF-8" %>
<html>
<head>
    <title>Student Form</title>
</head>
<body>
    <h2>Student Registration Form</h2>
    <% if (request.getAttribute("error") != null) { %>
      <p style="color:red;"><%= request.getAttribute("error") %></p>
    <% } %>
    <form action="students" method="post">
        <label>Name:</label>
        <input type="text" name="name" required><br><br>

        <label>Email:</label>
        <input type="email" name="email" required><br><br>

        <label>Department:</label>
        <input type="text" name="department" required><br><br>

        <button type="submit">Save Student</button>
    </form>
    <br>
    <a href="students">View Students</a>
</body>
</html>
