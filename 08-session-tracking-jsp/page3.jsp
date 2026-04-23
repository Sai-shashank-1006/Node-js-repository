<%@ page contentType="text/html;charset=UTF-8" %>
<%
  String cookieHistory = "Page3";
  Cookie[] cookies = request.getCookies();
  if (cookies != null) {
    for (Cookie cookie : cookies) {
      if ("userHistory".equals(cookie.getName())) {
        cookieHistory = java.net.URLDecoder.decode(cookie.getValue(), "UTF-8") + " -> Page3";
      }
    }
  }
  response.addCookie(new Cookie("userHistory", java.net.URLEncoder.encode(cookieHistory, "UTF-8")));

  String sessionHistory = (String) session.getAttribute("sessionHistory");
  sessionHistory = sessionHistory == null ? "Page3" : sessionHistory + " -> Page3";
  session.setAttribute("sessionHistory", sessionHistory);

  String urlHistory = request.getParameter("history");
  urlHistory = (urlHistory == null || urlHistory.isBlank()) ? "Page3" : urlHistory + " -> Page3";
%>
<html>
<head><title>Page 3</title></head>
<body>
  <h2>Page 3</h2>
  <a href="showHistory.jsp?history=<%= java.net.URLEncoder.encode(urlHistory, "UTF-8") %>">Show Complete History</a>
</body>
</html>
