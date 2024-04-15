/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

import java.time.LocalTime;
import java.util.List;
import java.util.ArrayList;
import org.json.JSONArray;

import org.json.JSONObject;

/**
 *
 * @author matteofo
 */
public class TripData {
    public CoordTrip trip;
    
    public TripData() {
        timeTaken = LocalTime.now();
    }
    
    public int getCompleted() {
        CoordStop[] stops = trip.getStops();
        int res = 0;
        for(int i = 0; i < stops.length; i++) {
            if(stops[i].isDone()) {
                res++;
            }
        }
        
        return res;
    }
    
    public String toJson() {
        JSONObject root = new JSONObject();
        JSONObject tripJson = this.trip.toJsonObj();
        
        root.put("trip", tripJson);
        
        root.put("timeTaken", timeTaken.toString());
        
        return root.toString();
    }
    
    public JSONObject toJsonObj() {
        JSONObject root = new JSONObject();
        JSONObject tripJson = this.trip.toJsonObj();
        
        root.put("trip", tripJson);
        
        root.put("timeTaken", timeTaken.toString());
        
        return root;
    }
    
    public String append(List<TripData> data) {
        JSONObject root = new JSONObject();
        
        data.add(this);
        
        JSONArray records = new JSONArray();
        
        for(int i = 0; i < data.size(); i++) {
            records.put(data.get(i).toJsonObj());
        }
        
        root.put("records", records);
        
        return root.toString();
    }
    
    public List<TripData> fromJson(String json) {
        JSONObject root = new JSONObject(json);
        
        JSONArray data = root.getJSONArray("records");
        
        System.out.println("fromJson: " + data.toList());
        
        return null;
    }
    
    public LocalTime timeTaken;
}
