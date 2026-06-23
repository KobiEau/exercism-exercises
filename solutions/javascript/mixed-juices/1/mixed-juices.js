// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} namepo[m]
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  switch (name){
    case 'Pure Strawberry Joy':
      return 0.5;
      break;
    case 'Energizer':
      return 1.5;
      break;
    case 'Green Garden':
      return 1.5;
      break;
    case 'Tropical Island':
      return 3;
      break;
    case 'All or Nothing':
      return 5;
      break;
    default:
      return 2.5;
  }
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let wedgesCollected = 0;
  let currentIndex = 0;
  let limesCut = 0;
  
  while ((wedgesCollected < wedgesNeeded) 
         && 
         (currentIndex < limes.length)) {
    
    switch (limes[currentIndex]){
      case "small":
        wedgesCollected += 6;
        break;
      case "medium":
        wedgesCollected += 8;
        break;
      case "large":
        wedgesCollected += 10;
        break;
      default:
        wedgesCollected += 0;
    }
    currentIndex++;
    limesCut++ 
  }
  return limesCut;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  let currentIndex = 0
  do {
    timeLeft -= timeToMixJuice(orders[currentIndex]);
    orders.shift(orders[currentIndex]);
  } while((timeLeft > 0) && (currentIndex < orders.length)) 

  return orders;
}
