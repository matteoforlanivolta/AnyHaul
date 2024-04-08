<%-- 
    Document   : AnonAuthTest
    Created on : 27 mar 2024, 08:55:45
    Author     : matteofo
--%>

<%@page import="java.time.LocalTime"%>
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="anyhaul.DataStorage"%>
<%@page import="anyhaul.TripData"%>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>
    </head>
    <body>
        <h1>Remote Addr: <%=request.getRemoteAddr() %></h1>
        <h1>Remote Host: <%=request.getRemoteHost() %></h1>
        <button onclick=<%
            String addr = request.getRemoteAddr();
            DataStorage storage = new DataStorage();
            TripData data = new TripData();
            storage.store(storage.encodeClientAddr(addr), data);
        %>>vai</button>
        
    </body>
</html>
