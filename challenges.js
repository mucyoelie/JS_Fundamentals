//Capitalize the First Letter of Each Word
const capitaliseFirstDigit = (str) => {
    return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
console.log(capitaliseFirstDigit("hello world"));
 //Given an array of numbers, return the largest number.
 const largestNumber = (numbers) => {
     return  Math.max(...numbers);
    
 }
 console.log(largestNumber([10, 25, 3, 7]))
 //Write a function that removes duplicate values in an array.
 const removeDuplicate = (arr1) => {
     const removedDuplicate = new Set(arr1);
     return [...removedDuplicate];
 }
 console.log(removeDuplicate([1,1,2,3,3]) )
 //Return the number of times each character appears.
 const countCharacter = (character) =>{
     const result = []
     for(let char of character){
        if(result[char]) {
           result[char] += 1; 
        }
        else {
            result[char] = 1;
        }
     }
    return result;
 }
 console.log(countCharacter("banana"));
 //Given numbers from 1 to N, find the missing number.
 const missingNumber = (n,arr1) => {
    
     for(let i =1;i<= n;i++){
         if(!arr1.includes(i)){
             return i;
         }
     }
 }
 console.log(missingNumber(5,[1,2,4,5]));
 //Write a function that reverses a given string.
const reverseWord = (str) => {
    return str.split("").reverse("").join("");
}
console.log( reverseWord("hello"));
//Determine if a string is a palindrome (same forwards and backwards).
const palindrome = (word) => {
    const palindWord = word.split("").reverse("").join("");
    if(word === palindWord ){
        return true;
    }
    else{
        return false;
    }
    
}
console.log(palindrome("racecar"));
console.log(palindrome("hello"));
//Print numbers from 1 to 100:
const divisibleNumbers = () => {
    for(let i = 1 ; i<= 100; i++){
        if(i % 3 === 0){
            console.log("Fizz");
        }
        else if(i % 5 === 0){
            console.log("Buzz");
        }
        else if(i % 3 === 0 && i % 5 === 0){
            console.log("FizzBuzz");
        }
        else{
            console.log(i);
        }
    }
}
divisibleNumbers();
//Sum of All Numbers in an Array
const sumArray = (arr1) => {
    return arr1.reduce((num,total) => num + total,0);
}
console.log(sumArray([1,2,3,4])); 