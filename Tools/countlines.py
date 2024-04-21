#!/usr/bin/env python3

# Script per enumerare le righe di codice per ogni linguaggio usato
# (JS, Java, JSP, HTML, CSS)

import os, emoji

def print_emoji(e):
    print(emoji.emojize(e))

def find_anyhaul_dir(iter):
    '''
    Ricerca della cartella "AnyHaul" (da dove iniziamo a leggere il codice)
    '''
    print_emoji(":hourglass_not_done: Ricerca della cartella AnyHaul" + "."*iter)
    if not os.path.exists("./AnyHaul"):
        os.chdir("../")
        find_anyhaul_dir(iter + 1)
    else:
        print_emoji(":check_mark_button: Trovata cartella AnyHaul in " + os.getcwd())
        os.chdir("./AnyHaul")
    
def enum_java_files():
    '''Conta il numero di righe di codice Java.'''
    os.chdir("./src/java/anyhaul")

    javalines = 0

    for (root, dirs, files) in os.walk(".", topdown=True):
        for f in files:
            with open(f, "r+") as fc:
                fcount = len(fc.readlines()) + 1
                print_emoji(":open_file_folder: Letto file " + str(f) + " con " + str(fcount) + " righe.")
                javalines += fcount

    print_emoji("")

    return javalines

def main():
    find_anyhaul_dir(1)
    print(enum_java_files())

if __name__ == "__main__":
    main()