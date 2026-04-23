<%@ page contentType="text/html;charset=UTF-8" %>
<%
  String cookieHistory = "Home";
  Cookie[] cookies = request.getCookies();
  if (cookies != null) {
    for (Cookie cookie : cookies) {
      if ("userHistory".equals(cookie.getName())) {
        cookieHistory = java.net.URLDecoder.decode(cookie.getValue(), "UTF-8") + " -> Home";
      }
    }
  }

  Cookie visitCookie = new Cookie("userHistory", java.net.URLEncoder.encode(cookieHistory, "UTF-8"));
  response.addCookie(visitCookie);

  String sessionHistory = (String) session.getAttribute("sessionHistory");
  if (sessionHistory == null) {
    sessionHistory = "Home";
  } else {
    sessionHistory = sessionHistory + " -> Home";
  }
  session.setAttribute("sessionHistory", sessionHistory);

  String urlHistory = request.getParameter("history");
  if (urlHistory == null || urlHistory.isBlank()) {
    urlHistory = "Home";
  } else {
    urlHistory = urlHistory + " -> Home";
  }
%>
<html>
<head><title>Session Tracking Home</title></head>
<body>
  <h1>Session Tracking Demo</h1>
  <p><strong>Cookie History:</strong> <%= cookieHistory %></p>
  <p><strong>HttpSession History:</strong> <%= sessionHistory %></p>
  <p><strong>Session ID:</strong> <%= session.getId() %></p>
  <p><strong>URL Rewriting History:</strong> <%= urlHistory %></p>
  <a href="page1.jsp?history=<%= java.net.URLEncoder.encode(urlHistory, "UTF-8") %>">Go to Page 1</a><br><br>
  <a href="showHistory.jsp?history=<%= java.net.URLEncoder.encode(urlHistory, "UTF-8") %>">Show Complete History</a>
</body>
</html>
