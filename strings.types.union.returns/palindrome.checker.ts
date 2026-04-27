/**
 * Checks if a string is a palindrome.
 * @param s - The input string to check.
 * @returns boolean - True if palindrome, false otherwise.
 */
function isPalindrome(s: string): boolean {
  const cleanStr = s.toLowerCase();
  const reversedStr = cleanStr.split('').reverse().join('');
  return cleanStr === reversedStr;
}

console.log(isPalindrome("level"));
console.log(isPalindrome("typescript"));