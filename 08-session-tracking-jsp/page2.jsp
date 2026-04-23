<%@ page contentType="text/html;charset=UTF-8" %>
<%
  String cookieHistory = "Page2";
  Cookie[] cookies = request.getCookies();
  if (cookies != null) {
    for (Cookie cookie : cookies) {
      if ("userHistory".equals(cookie.getName())) {
        cookieHistory = java.net.URLDecoder.decode(cookie.getValue(), "UTF-8") + " -> Page2";
      }
    }
  }
  response.addCookie(new Cookie("userHistory", java.net.URLEncoder.encode(cookieHistory, "UTF-8")));

  String sessionHistory = (String) session.getAttribute("sessionHistory");
  sessionHistory = sessionHistory == null ? "Page2" : sessionHistory + " -> Page2";
  session.setAttribute("sessionHistory", sessionHistory);

  String urlHistory = request.getParameter("history");
  urlHistory = (urlHistory == null || urlHistory.isBlank()) ? "Page2" : urlHistory + " -> Page2";
%>
<html>
<head><title>Page 2</title></head>
<body>
  <h2>Page 2</h2>
  <a href="page3.jsp?history=<%= java.net.URLEncoder.encode(urlHistory, "UTF-8") %>">Go to Page 3</a>
</body>
</html>
