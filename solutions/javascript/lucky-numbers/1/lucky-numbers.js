// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {
  let new_array1= Number(array1.join(''))
  let new_array2= Number(array2.join(''))
  return new_array1 + new_array2
}

/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean} whether the number is a palindrome or not
 */
export function luckyNumber(value) {
 let stringvalue = String(value)
  let reverse = stringvalue.split('').reverse().join('')

  return stringvalue === reverse
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  // catch null, undefined and ''
  if(!input){
    return "Required field"
  }
  else if(!Number(input)){
    return "Must be a number besides 0"
  }
  return ""
}
