<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
    <head>
        <title>AnyHaul</title>
        <link rel="icon" type="image/png" href="../Logo/IconaTrasparente.png"/>

        <link rel="stylesheet" href="../CSS/Home.css">
        <link rel="stylesheet" href="../CSS/Main.css">

        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        
        <script type="text/javascript" src="../JS/Helpers.js"></script>
        <script type="text/javascript" src="../JS/IconLoader.js"></script>
        <script type="text/javascript" src="../JS/Header.js"></script>
        <script type="text/javascript" src="../JS/Relocator.js"></script>
        <script type="text/javascript" src="../JS/Localization.js"></script>
        <script type="text/javascript" src="../JS/LanguageFAB.js"></script>
        <!--Leaflet-->
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" 
            integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
            crossorigin=""/>
         <!-- Make sure you put this AFTER Leaflet's CSS -->
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
            integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
            crossorigin=""></script>

        <link rel="stylesheet" href="../CSS/leaflet-routing-machine.css"/>
        
        <script src="https://unpkg.com/leaflet-routing-machine@latest/dist/leaflet-routing-machine.js"></script>

        <script type="text/javascript" src="../JS/Map.js"></script>

        <script type="text/javascript" src="../JS/InfoPage.js"></script>
    </head>
    <body style="overflow-x: hidden; margin: 0" onload="Localization.load(Localization.getStoredLang())">
        <div id="rloc">../</div>
        <header></header>
        <div id="PageContent">
            
            <svg id="ChiSiamoOverlay" class="ChiSiamoOverlay" viewBox="0 0 1920 1193" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_d_273_13)">
                <path d="M2039 980.5C2039 1035.73 1994.23 1080.5 1939 1080.5L1359.99 1080.5C1334.02 1080.5 1309.07 1070.4 1290.42 1052.33L997.584 768.673C978.93 750.603 953.979 740.5 928.008 740.5L662.559 740.5C637.743 740.5 613.814 731.273 595.423 714.613L302.077 448.886C283.686 432.226 259.757 423 234.941 423L54.0001 423L-111 423C-166.228 423 -211 378.228 -211 323L-211 113C-211 57.7715 -166.228 13.0001 -111 13.0001L1939 13C1994.23 13 2039 57.7715 2039 113L2039 980.5Z" fill="white"/>
                </g>
                <defs>
                <filter id="filter0_d_273_13" x="0" y="0" width="2374.4" height="1191.9" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="50"/>
                <feGaussianBlur stdDeviation="31.1"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0.01875 0 0 0 0 0.103125 0 0 0 0 0.1875 0 0 0 0.18 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_273_13"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_273_13" result="shape"/>
                </filter>
                </defs>
            </svg>
            
            <div id="ChiSiamoContainer" class="ChiSiamoContainer">
                <div class="ChiSiamoContent">
                    <h1 class="ChiSiamoTitle">Any<span class="HeaderTitleHaul">Haul</span></h1>
                    <h3 class="ChiSiamoText">Anything you need, Anywhere you need it.</h3>
                    <div class="ChiSiamoButtonContainer">
                        <button locs="SignUp" class="ChiSiamoButton">Sign Up</button>
                        <button locs="Login" class="ChiSiamoButton">Login</button>
                    </div>
                </div>
            </div>
        </div>
        
        <div v2 onclick="LanguageFAB.showPopup()" id="LanguageFAB">
            <icon>translate</icon>
        </div>

        <div id="map"></div>
    </body>
</html>
