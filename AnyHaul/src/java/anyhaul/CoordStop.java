/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

/**
 *
 * @author 5pla7
 */
public class CoordStop {
    private String name;
    private float latitude;
    private float longitude;
    private boolean done;
    
    public CoordStop(String name, float latitude, float longitude) {
        this.name = name;
        this.latitude = latitude;
        this.longitude = longitude;
        this.done = false;
    }
    
    public void completeStop() {
        this.done = true;
    }
    
    public String getName() {
        return this.name;
    }
    
    public float getLatitude() {
        return this.latitude;
    }
    
    public float getLongitude() {
        return this.longitude;
    }
    
    public boolean isDone() {
        return this.done;
    }
}
