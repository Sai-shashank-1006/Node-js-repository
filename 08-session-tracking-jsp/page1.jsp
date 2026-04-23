<%@ page contentType="text/html;charset=UTF-8" %>
<%
  String cookieHistory = "Page1";
  Cookie[] cookies = request.getCookies();
  if (cookies != null) {
    for (Cookie cookie : cookies) {
      if ("userHistory".equals(cookie.getName())) {
        cookieHistory = java.net.URLDecoder.decode(cookie.getValue(), "UTF-8") + " -> Page1";
      }
    }
  }
  response.addCookie(new Cookie("userHistory", java.net.URLEncoder.encode(cookieHistory, "UTF-8")));

  String sessionHistory = (String) session.getAttribute("sessionHistory");
  sessionHistory = sessionHistory == null ? "Page1" : sessionHistory + " -> Page1";
  session.setAttribute("sessionHistory", sessionHistory);

  String urlHistory = request.getParameter("history");
  urlHistory = (urlHistory == null || urlHistory.isBlank()) ? "Page1" : urlHistory + " -> Page1";
%>
<html>
<head><title>Page 1</title></head>
<body>
  <h2>Page 1</h2>
  <a href="page2.jsp?history=<%= java.net.URLEncoder.encode(urlHistory, "UTF-8") %>">Go to Page 2</a>
</body>
</html>
