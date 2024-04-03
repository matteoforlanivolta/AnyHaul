/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

import org.apache.commons.codec.digest.DigestUtils;

/**
 *
 * @author matteofo
 */

// Funzioni di storage
// Per info sull'implementazione consultare l'issue #7
public class DataStorage {
    public String encodeClientAddr(String plainAddr) {
        String res = plainAddr.replace(".", "");
        return DigestUtils.sha1Hex(res);
    }
    
    public void store(TripData data) {
        // TODO: Implementare :P
    }
}
