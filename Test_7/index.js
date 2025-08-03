// 1. Zig-Zag Sort (Easy to Moderate)
// Problem:
// You are given an array of numbers. Rearrange the array so that the elements follow a zig-zag
// pattern: arr[0] < arr[1] > arr[2] < arr[3] > arr[4] ...
// Example Input:
// [4, 3, 7, 8, 6, 2, 1]
// Example Output:
// [3, 7, 4, 8, 2, 6, 1]
// Note: You only need to make adjacent comparisons and swaps; do not sort the entire array.

// 5. Rotate Array by K (Easy to Moderate)
// Problem:
// Write a function to rotate an array to the right by k steps.
// Example Input:
// rotateArray([1, 2, 3, 4, +7], 3);
// Example Output:
// [5, 6, 7, 1, 2, 3, 4]
// Note: Do not use .splice() or .slice() if you want to challenge students on logic.

 
 function rotateArray(arr, k) {
    const n = arr.length;
    k = k % n; 
    reverse(arr, 0, n - 1); 
    reverse(arr, 0, k - 1); 
    reverse(arr, k, n - 1); 
    return arr;
 }
function reverse(arr, start, end) {
    while (start < end) {
        const temp = arr[start];
        arr[start] = arr[end];
        arr[end] = temp;
        start++;
        end--;
    }
}
 console.log(rotateArray([1, 2, 3, 4, 5, 6, 7], 3)); 


//  6. Group Anagrams (Moderate) 
// Problem: 
// Group the anagrams from the given list of words. 
// Two words are anagrams if they contain the same characters in a different order. 
// Example Input: 
// ["eat", "tea", "tan", "ate", "nat", "bat"] 
// Example Output: 
// [ 
// ] 
// ["eat", "tea", "ate"], 
// ["tan", "nat"], 
// ["bat"] 
// Hint: Use a Map with sorted strings as keys. 
   
function groupAnagrams(words) {
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].split('').sort().join('');
        // console.log(words[i]);
    }
    const anagram= {};
    for (let i = 0; i < words.length; i++) {
        const sorted = words[i];
        // console.log(sorted + "this is print by sorted");
        if (!anagram[sorted]) {
            anagram[sorted] = [];
        }
        // console.log(anagram[sorted] + "this is printed by  anagram");
        anagram[sorted].push(words[i]);
        // console.log(words[i] + "this is print by word [i")
    }
    return (anagram);
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])); 