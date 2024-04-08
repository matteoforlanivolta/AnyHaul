/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.CharBuffer;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.nio.file.Paths;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Stream;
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
    
    public String getBasePath() {
        return Paths.get(System.getProperty("user.home"), ".anyhaul").toString();
    }
    
    public String getUserRecordPath(String encodedAddr) {
        return Paths.get(this.getBasePath(), encodedAddr + ".json").toString();
    }
    
    // Ritorna true se esiste un file per l'utente richiesto
    public boolean userRecordExists(String encodedAddr) {
        File userRecord = new File(Paths.get(this.getBasePath(), encodedAddr + ".json").toString());
        return userRecord.exists();
    }
    
    public void store(String encodedAddr, TripData data) {
        try {
            if(this.userRecordExists(encodedAddr)) {
                StringBuilder contentBuilder = new StringBuilder();

                try (Stream<String> stream = Files.lines(Paths.get(this.getBasePath(), encodedAddr + ".json"), StandardCharsets.UTF_8)) {
                    stream.forEach(s -> contentBuilder.append(s).append("\n"));
                } catch (IOException e) {
                  //handle exception
                }

                String userRead = contentBuilder.toString();  
                
                TripData read = new TripData();
                List<TripData> readData = read.fromJson(userRead);
                String appended = read.append(readData);
            
                System.out.println(appended);
            
                FileWriter userRecord = new FileWriter(Paths.get(this.getBasePath(), encodedAddr + ".json").toString());
          
                userRecord.write(appended);
            } else {
                FileWriter userRecord = new FileWriter(Paths.get(this.getBasePath(), encodedAddr + ".json").toString());
                TripData read = new TripData();
                read.trip = new CoordTrip("prova");
                List<TripData> dummy = new ArrayList<TripData>();
                dummy.add(read);
                userRecord.write(read.append(dummy));
            }
            
        } catch (IOException ex) {
            Logger.getLogger(DataStorage.class.getName()).log(Level.SEVERE, null, ex);
        }        
    }
    
    public DataStorage() {
        try {
            Files.createDirectories(Paths.get(this.getBasePath()));
        } catch (IOException ex) {
            Logger.getLogger(DataStorage.class.getName()).log(Level.SEVERE, null, ex);
        }
    }
}
