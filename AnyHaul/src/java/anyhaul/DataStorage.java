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
 * Spoiler a qualsiasi lettore di questo file:
 * Questo codice e' terribile :D
 * Consueto totale_ore_passate_qui = 4
 */

// Funzioni di storage
// Per info sull'implementazione consultare l'issue #7
public class DataStorage {
    // Rimuove tutti i punti da una stringa contenente un indirizzo IP pubblico e ritorna l'hash SHA1 della stringa risultante.
    public String encodeClientAddr(String plainAddr) {
        String res = plainAddr.replace(".", "");
        return DigestUtils.sha1Hex(res);
    }

    // Ritorna il percorso di base dove verranno salvati i file.
    // Il percorso corrisponde a $HOME/.anyhaul su un sistema POSIX
    public String getBasePath() {
        return Paths.get(System.getProperty("user.home"), ".anyhaul").toString();
    }

    // Ritorna il percorso per un file utente dato l'hash SHA1 del suo indirizzo IP pubblico.
    public String getUserRecordPath(String encodedAddr) {
        return Paths.get(this.getBasePath(), encodedAddr + ".json").toString();
    }
    
    // Ritorna true se esiste un file per l'utente richiesto.
    public boolean userRecordExists(String encodedAddr) {
        File userRecord = new File(Paths.get(this.getBasePath(), encodedAddr + ".json").toString());
        return userRecord.exists();
    }

    // Salva un record utente, dove `data` e' il dato nuovo da aggiungere al record utente (o crearlo se non esiste)
    public void store(String encodedAddr, TripData data) {
    	// Java != C++ e ci obbliga a catchare le exception
    	// Non mi piace Java :(
        try {
        // Spaghetti in arrivo
            if(this.userRecordExists(encodedAddr)) {
            	// Boh, si fa cosi' a leggere un file in una stringa? Di nuovo, non mi piace Java
                StringBuilder contentBuilder = new StringBuilder();

		// Di nuovo sta cosa delle exception. E poi ignoriamo quell'espressione lunghissima
                // che potrebbe essere probabilmente rimpiazzata con `this.getUserRecordPath` (my bad)
                try (Stream<String> stream = Files.lines(Paths.get(this.getBasePath(), encodedAddr + ".json"), StandardCharsets.UTF_8)) {
                    stream.forEach(s -> contentBuilder.append(s).append("\n"));
                } catch (IOException e) {
                  // handle exception
                  // oops! no exception handler for you!
                }

		// Due oggetti sono meglio di uno, tanto la RAM e' infinita :P
		// L'ho gia' detto che non mi piace Java?
                String userRead = contentBuilder.toString();  

                // Metodo molto stupido per creare un'array di TripData con quelli esistenti nel file e quello nuovo
                TripData read = new TripData();
                List<TripData> readData = read.fromJson(userRead);
                String appended = read.append(readData);

            	// Prego di arrivare a questa riga di codice senza che esploda il programma
            	// Forse un giorno
                System.out.println(appended);

            	// Scrivo cambiamenti al record
                FileWriter userRecord = new FileWriter(Paths.get(this.getBasePath(), encodedAddr + ".json").toString());
          
                userRecord.write(appended);

                // Forse qui ci va un metodo tipo `fclose()`? boh
            } else {
            	// Se il file non esiste scrivo solo il record passato in un nuovo file
            	// Anche qui sarebbe meglio usare `this.getUserRecordPath`
                FileWriter userRecord = new FileWriter(Paths.get(this.getBasePath(), encodedAddr + ".json").toString());

                // Di nuovo questo coso
                TripData read = new TripData();
                read.trip = new CoordTrip("prova");
                read.trip.addStop(new CoordStop("Prova", 0, 0));
                
                List<TripData> dummy = new ArrayList<TripData>();
                
                dummy.add(read);
                
                String res = read.append(dummy);
                System.out.println(res);
                //System.out.println(dummy.get(0).trip.toJson());
                
                userRecord.write(res);
                userRecord.close();
            }
            
        } catch (IOException ex) {
        	// Ok!
            Logger.getLogger(DataStorage.class.getName()).log(Level.SEVERE, null, ex);
        }        
    }

    // Neanche il costruttore puo' scappare dal try-catch
    public DataStorage() {
        try {
            Files.createDirectories(Paths.get(this.getBasePath()));
        } catch (IOException ex) {
            Logger.getLogger(DataStorage.class.getName()).log(Level.SEVERE, null, ex);
        }
    }
}
