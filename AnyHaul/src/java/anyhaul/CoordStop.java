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
public class CoordStop {
    private String name;
    private float latitude;
    private float longitude;
    private boolean done;
    private List<String> products;
    
    public CoordStop(String name, float latitude, float longitude) {
        this.name = name;
        this.latitude = latitude;
        this.longitude = longitude;
        this.done = false;
        this.products = new ArrayList<String>();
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
    
    public void addProduct(String product) {
        this.products.add(product);
    }
    
    public List<String> getProducts() {
        return this.products;
    }
}
