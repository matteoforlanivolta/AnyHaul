<!-- Importo librerie necessarie -->
<%@page import="java.util.ArrayList"%>
<!-- Classe per i viaggi -->
<%@page import="anyhaul.CoordTrip"%>
<%@page import="java.util.List"%>
<!-- Classe per interpretare il file coords.txt -->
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
        <script type="text/javascript" src="JS/Types.js"></script>      
        <script type="text/javascript" src="JS/Server.js"></script>
        <script type="text/javascript" src="JS/TripSidebar.js"></script>
        <script type="text/javascript" src="JS/OngoingTripSidebar.js"></script>
        <script type="text/javascript" src="JS/TripEnd.js"></script>
        <script type="text/javascript" src="JS/Localization.js"></script>
        <script type="text/javascript" src="JS/LanguageFAB.js"></script>
        <!--Leaflet-->
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" 
            integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
            crossorigin=""/>
         <!-- Make sure you put this AFTER Leaflet's CSS -->
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
            integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
            crossorigin=""></script>

        <link rel="stylesheet" href="CSS/leaflet-routing-machine.css"/>
        
        <script src="https://unpkg.com/leaflet-routing-machine@latest/dist/leaflet-routing-machine.js"></script>

        <script type="text/javascript" src="JS/Map.js"></script>
    </head>
    <body style="margin: 0">
        <header></header>
        <sidebar>
            <div id="sidebar-content">
                <!-- Blocco JSP, lettura dei dati necessari -->
                <%
                    // Lettura e parsing del file delle fermate
                    String path = application.getRealPath("/");
                    CoordParser p = new CoordParser();
                    List<CoordTrip> trips = p.read(path);
                    
                    // Array di stringe JSON per accesso più semplice da JS
                    List<String> tripJSONs = new ArrayList<String>();
                    for(int i = 0; i < trips.size(); i++) {
                        tripJSONs.add(trips.get(i).toJson());
                    }
                %>
                <script>
                    var trips = JSON.parse("<%=tripJSONs %>");
                    console.log(trips);
                </script>
                <!-- Loop For, per ogni viaggio inserisco un tasto nella pagina -->
                <% for(int i = 0; i < trips.size(); i++) { %>
                <div onclick="TripSidebar.load(trips[<%=i %>])" id="Richieste">
                    <p id="RichiesteTitle"><%=trips.get(i).getName() %></p>
                </div>
                <% } %>
            </div>
        </sidebar>
        <!-- Tasto fluttuante per cambiare la lingua -->
        <div onclick="LanguageFAB.showPopup()" id="LanguageFAB">
            <icon>translate</icon>
        </div>
        <div id="map"></div>
    </body>
</html>
