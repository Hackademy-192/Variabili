let num1 = 10;
document.write("Il valore della variabile num1 è: " + num1 + "<br>");
let num2 = 20;
document.write("Il valore della variabile num2 è: " + num2 + "<br>");
let stringa = "Ciao, come stai?";
document.write("Il valore della variabile stringa è: " + stringa + "<br>");
stringa = "Bene, grazie!";
document.write("Il nuovo valore della variabile stringa è: " + stringa + "<br>");
const PIGRECO = 3.14159265359;
document.write("Il valore della costante PIGRECO è: " + PIGRECO + "<br>");
try {
    PIGRECO = 3;
} catch (error) {
    document.write("Errore: " + error.message + "<br>");
    document.write("Errore: non è possibile modificare il valore della costante PIGRECO.<br>");
}
