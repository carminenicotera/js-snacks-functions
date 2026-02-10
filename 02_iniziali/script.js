/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];


// Dichiara la funzione qui.
/* function arrayOfIndex (arrNames) {
  const initials = [];
  for (let i = 0; i < arrNames.length; i++) {
    const firstLetter = arrNames[i][0];
    initials.push(firstLetter);
  }
  return initials;
} */
const arrayOfIndex = names => {
  const initials = [];
  for (let i = 0; i < names.length; i++) {
    const firstLetter = names[i][0];
    initials.push(firstLetter);
  }
  return initials;
}

// Invoca la funzione qui e stampa il risultato in console
const result = arrayOfIndex(names);


//Risultato atteso: ["A", "L", "M", "A", "G", "A"]
console.log(result);