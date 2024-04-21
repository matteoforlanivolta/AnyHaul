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
    if not os.path.exists("./.rootmarker"):
        os.chdir("../")
        find_anyhaul_dir(iter + 1)
    else:
        print_emoji(":moai: Trovata cartella AnyHaul in " + os.getcwd())
        os.chdir("./AnyHaul")
    
def enum_java_files():
    '''Conta il numero di righe di codice Java.'''
    os.chdir("./src/java/anyhaul")

    nlines = 0

    for (root, dirs, files) in os.walk(".", topdown=True):
        for f in files:
            with open(f, "r+") as fc:
                fcount = len(fc.readlines()) + 1
                print_emoji(":open_file_folder: Letto file " + str(f) + " con " + str(fcount) + " righe.")
                nlines += fcount

    print_emoji(":check_mark_button: Numero di righe di codice Java: " + str(nlines))

    return nlines

def enum_js_files():
    '''Conta il numero di righe di codice JavaScript.'''
    os.chdir("./web/JS")

    nlines = 0

    for (root, dirs, files) in os.walk(".", topdown=True):
        for f in files:
            with open(f, "r+") as fc:
                fcount = len(fc.readlines()) + 1
                print_emoji(":open_file_folder: Letto file " + str(f) + " con " + str(fcount) + " righe.")
                nlines += fcount

    print_emoji(":check_mark_button: Numero di righe di codice JS: " + str(nlines))

    return nlines

def enum_html_files():
    '''Conta il numero di righe di HTML.'''
    os.chdir("./web/Pagine")

    nlines = 0

    for (root, dirs, files) in os.walk(".", topdown=True):
        for f in files:
            with open(f, "r+") as fc:
                fcount = len(fc.readlines()) + 1
                print_emoji(":open_file_folder: Letto file " + str(f) + " con " + str(fcount) + " righe.")
                nlines += fcount

    print_emoji(":check_mark_button: Numero di righe di HTML/JSP: " + str(nlines))

    return nlines

def enum_css_files():
    '''Conta il numero di righe di CSS.'''
    os.chdir("./web/CSS")

    nlines = 0

    for (root, dirs, files) in os.walk(".", topdown=True):
        for f in files:
            if not f.startswith("leaflet") and f.endswith("css"):
                with open(f, "r+") as fc:
                    fcount = len(fc.readlines()) + 1
                    print_emoji(":open_file_folder: Letto file " + str(f) + " con " + str(fcount) + " righe.")
                    nlines += fcount

    print_emoji(":check_mark_button: Numero di righe di CSS: " + str(nlines))

    return nlines

def enum_template_files(html):
    '''Conta il numero di righe dei Template.'''
    os.chdir("./web/Templates")

    nlines = 0

    for (root, dirs, files) in os.walk(".", topdown=True):
        for f in files:
            with open(f, "r+") as fc:
                fcount = len(fc.readlines()) + 1
                print_emoji(":open_file_folder: Letto file " + str(f) + " con " + str(fcount) + " righe.")
                nlines += fcount

    print_emoji(":check_mark_button: Numero di righe dei Template: " + str(nlines) + "; + HTML/JSP = " + str(nlines+html))

    return nlines

def main():
    find_anyhaul_dir(1)
    enum_java_files()
    find_anyhaul_dir(1)
    enum_js_files()
    find_anyhaul_dir(1)
    htmlines = enum_html_files()
    find_anyhaul_dir(1)
    enum_css_files()
    find_anyhaul_dir(1)
    enum_template_files(htmlines)

if __name__ == "__main__":
    main()