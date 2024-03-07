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
    
    private String removeAndGetName(String line) {
        boolean readingQuote = false;
        int begin = 0;
        int end = 0;
        String res = line;
        for(int i = 0; i < line.length(); i++) {
            if(line.charAt(i) == '"') {
                readingQuote = !readingQuote;
                if(readingQuote) {
                    begin = i+1;
                } else if(!readingQuote) {
                    end = i;
                }
            }
        }
        
        return res.substring(begin, end);
    }
    
    private CoordStop parseStop(String line, String token) {
        if(line.startsWith("(")) {
            if(line.endsWith(")")) {
                line = line.replace("(", "");
                line = line.replace(")", "");
                String name = removeAndGetName(line);
                line = line.replace(name, "");
                String[] values = line.split(",");
                System.out.println("this thing: " + line);
                if(values.length < 4) {
                    return null;
                } else {
                    float latitude = Float.parseFloat(values[1].replace(",", "").trim());
                    float longitude = Float.parseFloat(values[2].replace(",", "").trim());
                    boolean done = Boolean.parseBoolean(values[3].trim());
                    
                    System.out.println(name);
                    System.out.println(latitude);
                    System.out.println(longitude);
                    System.out.println(done);
                                        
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
