<%-- 
    Document   : TestJSP
    Created on : 19 feb 2024, 12:34:44
    Author     : 5pla7
--%>

<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="anyhaul.TestClass"%>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>
    </head>
    <body>
        <%
            TestClass t = new TestClass();
        %>
        <h1><%= t.SayHello() %></h1>
    </body>
</html>
