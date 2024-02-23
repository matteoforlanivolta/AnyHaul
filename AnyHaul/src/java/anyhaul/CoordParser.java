/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
import java.util.StringTokenizer;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

/**
 *
 * @author 5pla7
 */

public class CoordParser {
    private final String PATH = "/Resources/coords.txt";
    private final String TOKENS_RULE = "[]()\",";
        
    private CoordTrip parseTrip(String line, String token) {
        if(line.startsWith("[")) {
            if(line.endsWith("]")) {
                return new CoordTrip(token);
            }
        }
        
        return null;
    }
    
    private CoordStop parseStop(String line, String token) {
        if(line.startsWith("(")) {
            if(line.endsWith(")")) {
                line = line.replace("(", "");
                line = line.replace(")", "");
                String[] values = line.split(",");
                if(values.length < 4) {
                    return null;
                } else {
                    String name = values[0].replace("\"", "");
                    float latitude = Float.parseFloat(values[1]);
                    float longitude = Float.parseFloat(values[2]);
                    boolean done = Boolean.parseBoolean(values[3].trim());
                                        
                    CoordStop stop = new CoordStop(name, latitude, longitude);
                    if(done == true) {
                        stop.completeStop();
                    }
                    
                    return stop;
                }
            }
        }
        
        return null;
    }

    public String getPath() {
        final String instanceRoot = System.getProperty( "com.sun.aas.instanceRoot" );
        return instanceRoot;
    }

    public List<CoordTrip> read(String basePath) throws IOException {
        FileInputStream stream = new FileInputStream(basePath + PATH);
        Scanner fileScanner = new Scanner(stream);
        StringTokenizer strtok;
        
        List<CoordTrip> trips = new ArrayList<CoordTrip>();
        
        while(fileScanner.hasNextLine()) {
            String line = fileScanner.nextLine();
            strtok = new StringTokenizer(line, TOKENS_RULE);
            if(strtok.hasMoreTokens()) {
                String token = strtok.nextToken();
                
                CoordTrip nextCoord = this.parseTrip(line, token);
                if(nextCoord != null) {
                    trips.add(nextCoord);
                }
                
                CoordStop stop = this.parseStop(line, token);
                if(stop != null) {
                    trips.get(trips.size()-1).addStop(stop);
                }
                
            }
        }
        
        return trips;
    }
}
