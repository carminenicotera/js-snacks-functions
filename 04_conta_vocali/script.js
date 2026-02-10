/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';


// Dichiara la funzione qui.
/* function contVowels(word) {
  const vocali = [];
  const arrVocali = ['a', 'e', 'i', 'o', 'u'];

  for (let i = 0; i < word.length; i++) {
    const letter = word[i];
    for (let j = 0; j < arrVocali.length; j++) {
      const vowels = arrVocali[j];
      if (letter === vowels) {
        vocali.push(letter);
      }
    }
  }
  return vocali;
} */
const contVowels = word => {
  const vocali = [];
  const arrVocali = ['a', 'e', 'i', 'o', 'u'];

  for (let i = 0; i < word.length; i++) {
    const letter = word[i];
    for (let j = 0; j < arrVocali.length; j++) {
      const vowels = arrVocali[j];
      if (letter === vowels) {
        vocali.push(letter);
      }
    }
  }
  return vocali;
}

// Invoca la funzione qui e stampa il risultato in console
const result = contVowels(word);


//Risultato atteso se si passa 'javascript': 3 (a, a, i)
console.log(result);
