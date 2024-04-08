/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

import org.json.*;
import java.util.ArrayList;
import java.util.List;

import org.apache.commons.text.StringEscapeUtils;

/**
 *
 * @author 5pla7
 */
public class CoordTrip {
    private String name;
    private List<CoordStop> stops;
    
    public CoordTrip(String name) {
        this.name = name;
        this.stops = new ArrayList<CoordStop>();
    }
    
    public String getName() {
        return this.name;
    }
    
    public void addStop(CoordStop stop) {
        stops.add(stop);
    }
    
    public void removeLast() {
        stops.remove(stops.size()-1);
    }
    
    public void removeAt(int index) {
        stops.remove(index);
    }
    
    public CoordStop[] getStops() {
        return stops.toArray(new CoordStop[0]);
    }
    
    public JSONObject toJsonObj() {
        JSONObject obj = new JSONObject();
        obj.put("name", this.name);
        
        JSONArray jsonStops = new JSONArray();
        
        for(int i = 0; i < stops.size(); i++) {
            JSONObject objStop = new JSONObject();
            objStop.put("name", stops.get(i).getName());
            objStop.put("lat", stops.get(i).getLatitude());
            objStop.put("long", stops.get(i).getLongitude());
            objStop.put("done", stops.get(i).isDone());
            objStop.put("products", stops.get(i).getProducts());
            
            jsonStops.put(objStop);
        }
        
        obj.put("stops", jsonStops);
        
        return obj;
    }
    
    public String toJson() {
        JSONObject obj = this.toJsonObj();
        
        return StringEscapeUtils.escapeEcmaScript(obj.toString());
    }
}
