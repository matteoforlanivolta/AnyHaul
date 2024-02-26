<%@page import="anyhaul.CoordTrip"%>
<%@page import="java.util.List"%>
<%@page import="anyhaul.CoordParser"%>
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
    <head>
        <title>AnyHaul</title>
        <link rel="icon" type="image/png" href="Logo/IconaTrasparente.png"/>

        <link rel="stylesheet" href="CSS/Main.css">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script type="text/javascript" src="JS/Helpers.js"></script>
        <script type="text/javascript" src="JS/IconLoader.js"></script>
        <script type="text/javascript" src="JS/Header.js"></script>
        <script type="text/javascript" src="JS/Sidebar.js"></script>
        <script type="text/javascript" src="JS/Gestures.js"></script>
        <script type="text/javascript" src="JS/Relocator.js"></script>
        <!--Leaflet-->
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" 
            integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
            crossorigin=""/>
         <!-- Make sure you put this AFTER Leaflet's CSS -->
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
            integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
            crossorigin=""></script>

        <script type="text/javascript" src="JS/Map.js"></script>
    </head>
    <body style="margin: 0">
        <header></header>
        <sidebar>
            <div id="sidebar-content">
                <%
                    String path = application.getRealPath("/");
                    CoordParser p = new CoordParser();
                    List<CoordTrip> trips = p.read(path);
                %>
                <% for(int i = 0; i < trips.size(); i++) { %>
                <div id="Richieste">
                    <p id="RichiesteTitle"><%=trips.get(i).getName() %></p>
                </div>
                <% } %>
            </div>
        </sidebar>
        <div id="map"></div>
    </body>
</html>
