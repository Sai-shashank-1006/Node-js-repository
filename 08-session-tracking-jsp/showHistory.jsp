<%@ page contentType="text/html;charset=UTF-8" %>
<%
  String cookieHistory = "No cookie history found";
  Cookie[] cookies = request.getCookies();
  if (cookies != null) {
    for (Cookie cookie : cookies) {
      if ("userHistory".equals(cookie.getName())) {
        cookieHistory = java.net.URLDecoder.decode(cookie.getValue(), "UTF-8");
      }
    }
  }
  String sessionHistory = (String) session.getAttribute("sessionHistory");
  if (sessionHistory == null) {
    sessionHistory = "No session history found";
  }
  String urlHistory = request.getParameter("history");
  if (urlHistory == null || urlHistory.isBlank()) {
    urlHistory = "No URL history found";
  }
%>
<html>
<head><title>Complete History</title></head>
<body>
  <h1>Tracked History</h1>
  <p><strong>Cookies:</strong> <%= cookieHistory %></p>
  <p><strong>HttpSession:</strong> <%= sessionHistory %></p>
  <p><strong>URL Rewriting:</strong> <%= urlHistory %></p>
  <a href="home.jsp">Start Again</a>
</body>
</html>
