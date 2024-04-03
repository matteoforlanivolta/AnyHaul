/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

import java.time.LocalTime;

/**
 *
 * @author matteofo
 */
public class TripData {
    public CoordTrip trip;
    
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
    
    public LocalTime timeTaken;
}
