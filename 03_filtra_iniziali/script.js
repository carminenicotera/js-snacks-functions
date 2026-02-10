/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];

// Dichiara la funzione qui.
/* function filterByInitials(arrNames, letter) {
  const filteredByInitials = [];
  for (let i = 0; i < arrNames.length; i++) {
    const firstLetter = arrNames[i][0];
    if(letter === firstLetter) {
      filteredByInitials.push(arrNames[i]);
    }
  }
  return filteredByInitials;
} */
const filterByInitials = (arrNames, letter) => {
  const filteredByInitials = [];
  for (let i = 0; i < arrNames.length; i++) {
    const firstLetter = arrNames[i][0];
    if(letter === firstLetter) {
      filteredByInitials.push(arrNames[i]);
    }
  }
  return filteredByInitials;
}

// Invoca la funzione qui e stampa il risultato in console
const result = filterByInitials(names, 'L');


//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]
console.log(result);

