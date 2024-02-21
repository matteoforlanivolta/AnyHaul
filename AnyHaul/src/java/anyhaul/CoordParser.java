/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package anyhaul;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.util.Scanner;
import java.util.StringTokenizer;

/**
 *
 * @author 5pla7
 */

public class CoordParser {
    public final String PATH = "/Resources/coords.txt";
    public final String TOKENS_RULE = "";

    public String getPath() {
        final String instanceRoot = System.getProperty( "com.sun.aas.instanceRoot" );
        return instanceRoot;
    }

    public String read(String basePath) throws IOException {
        FileInputStream stream = new FileInputStream(basePath + PATH);
        Scanner fileScanner = new Scanner(stream);
        StringTokenizer strtok;
        
        while(fileScanner.hasNextLine()) {
            String line = fileScanner.nextLine();
            strtok = new StringTokenizer(line, TOKENS_RULE);
            
        }

        return fileScanner.next();
    }
}
