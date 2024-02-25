/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

import java.util.ArrayList;
import java.util.List;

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
}
