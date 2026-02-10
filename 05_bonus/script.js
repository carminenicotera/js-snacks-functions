/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito. 
Il saluto deve essere :
buongiorno se è mattina (fino alle 13), 
buon pomeriggio se è pomeriggio (fino alle 17) 
e buonasera se è sera (oltre le 17)
*/

const name = 'Mario';


// Dichiara la funzione qui.
/* function salutaUser(stringaNomeUser) {
  const time = new Date();
  let hour = time.getHours();
  if(hour <= 13) {
    return 'Buongiorno ' + stringaNomeUser;
  } else if (hour > 13 && hour <= 17) {
    return 'Buon pomeriggio ' + stringaNomeUser;
  }
  return 'Buonasera ' + stringaNomeUser;
} */
const salutaUser = stringaNomeUser => {
  const time = new Date();
  let hour = time.getHours();
  if (hour <= 13) {
    return 'Buongiorno ' + stringaNomeUser;
  } else if (hour > 13 && hour <= 17) {
    return 'Buon pomeriggio ' + stringaNomeUser;
  }
  return 'Buonasera ' + stringaNomeUser;
}

// Invoca la funzione qui e stampa il risultato in console
const result = salutaUser(name);


//Risultato atteso se si passa 'Mario' alle 18: // Buonasera Mario.
console.log(result);
