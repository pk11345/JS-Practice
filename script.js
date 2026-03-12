//bijli bill unit program


// let unit = Number(prompt("Enter electricity unit"))
// let amount=0

// if(unit>400){
//     amount = (unit-400)*13
//     unit = 400
// }
// if(unit>200 && unit<=400){
//     amount += (unit-200)*8
//     unit = 200
// }
// if(unit>100 && unit<=200){
//     amount+= (unit-100)*6
//     unit = 100
// }
// if(unit<=100){
//     amount+=unit*4
// }
// console.log(amount)


// Sum of n naturals number 


// let n = Number(prompt("Enter YOur Number"))

// if(isNaN(n)){
//     console.log("invalid input")
// }
// else{
//     if(n>0){
//         let sum = 0
//         for(let i =1; i<=n; i++){
//     sum += i
// }
// console.log(sum)
//     }
//     else{
//         console.log("should be positive or more than zero")
//     }
// }



// Factorial of n natural number

// let n = Number(prompt("ENter your number"))

// if(isNaN(n)){
//     console.log("Enter Valid input")
// }

// else{
//     let ans=1
//     if(n>0){
//         for(let i=1; i<=n; i++){
//             ans*=i
//         }
//         console.log(ans)
//     }

//     else{
//         console.log("number should be positive or not a 0")
//     }
// }



// Factors of a number

// let n = Number(prompt("Enter your number"))

// if(isNaN(n)){
//     console.log("Enter a valid input")
// }
// else{
    
//     if(n>0){
//         for(let i = 1; i<=n;i++){
//             if(n%i===0){
//                 console.log(i)
//             }
//         }
//     }
//     else{
//         console.log("number should be poitive or nor a 0")
//     }
// }


// Prime numbers

// let n = Number(prompt("Enter your number"))

// if(isNaN(n)){
//     console.log("Enter a valid input")
// }
// else{
    
//     if(n>1){
//         let isPrime = true;
//         for(let i = 2; i<n;i++){
//             if(n%i===0){
//                 isPrime=false
//                 break;
//             }
//         }
//         console.log(isPrime)
       
//     }
//     else{
//         console.log("number should be poitive or nor a 0")
//     }
// }



// sum of digit using while

// let n = Number(prompt("Enter your number"))
// let s= 0
// while(n>0){
//     let c= n%10
//     s+=c
//     n = Math.floor(n/10)
// }
// console.log(s)


// revesre a number

// let n = Number(prompt("Entr a number"))

// if(n>0){
//     let rev = 0;
// while(n>0){
//     let rem = n%10
//     rev = rev*10+rem
//     n = Math.floor(n/10)
// }
// console.log(rev)
// }
// else{
//     alert("Number should be positive and above zero")
// }


// strong number

// let n = Number(prompt("Enter a number"))

//  if(n>0){
   
//      let strong = 0
//      let copy = n
//     while(n>0){
//         let rem = n%10
//          let fact = 1
//            let i =1
//      while(i<=rem){
//         fact =  fact*i
   
//         i++
//      }
//      strong = strong+fact 
//      n = Math.floor(n/10)
//     } 
   
// //    console.log(strong,"strong")
//       if (copy===strong){
//         console.log("It is a strong number")
//       }
//       else{
//         console.log("not a strong number")
//       }
//  }
//  else{
//     alert("number should be above 0 and positive")
//  }


// repest hello using do while

// let i = 0
// do{
//     alert("hello")
//     i++
// }
// while(i<5)


// Guess the number

// let random = Math.floor(Math.random()*10)+1
// let guess = 0

// while(guess!==random){
    
//     guess = Number(prompt("Enter a number between 1-10"))

//     if(guess<random){
//         console.log("number is too low")
//     }
//     else if(guess>random){
//         console.log("number is too high")
//     }
//     else{
//         console.log("you won")
//     }
// }


// sasta calculator

// let operator = Number(prompt("Enter 1 for +, 2 for -, 3 for * and 4 for / "))
// while(operator!==0){
// let a = Number(prompt("Enter first value"))
// let b = Number(prompt("Enter second value"))

// if(operator===1){
//     console.log(a+b)
// }
// else if(operator===2){
//     console.log(a-b)
// }
// else if(operator===3){
//     console.log(a*b)
// }
// else if(operator===4){
//     console.log(a/b)
// }
// else{
//     console.log("no operator")
// }
// operator = Number(prompt("Enter again (1 +, 2 -, 3 *, 4 /, 0 exit)"))
// }


// Pattern Programing
let prompt = require('prompt-sync')();   // it takes input in node terminal, install- npm i prompt-sync

// let a = prompt("Enter a number ")
// process.stdout.write(a)


// let n = Number(prompt("Enter a number "))

// for(let i = 0; i<=n; i++){
//     process.stdout.write("* ")
// }

/* Q-1  print this -  * * * * *
                 * * * * *
                 * * * * *
                 * * * * *
                 * * * * *     
    */

// let n = Number(prompt("Enter a number "))

// for(let i =1; i<=n; i++){
//     for(let j =1; j<=n;j++){
//         process.stdout.write("* ")
//     }
//     console.log()
// }

/* Q-2  print this right angle triangle -

 *
 * *
 * * *
 * * * *
 * * * * * 
 
 */

// let n = Number(prompt("Enter a number "))

// for(let i=1; i<=n; i++){
//     for(let j=1; j<=i;j++){
//         process.stdout.write("* ")
//     }
//     console.log()
// }


/* Q-3 print this -

1
1 2
1 2 3
1 2 3 4
1 2 3 4 5

  */

// let n = Number(prompt("Enter a number "))

// for(let i=1; i<=n; i++){
//     for(let j=1; j<=i;j++){
//         process.stdout.write(j +" ")
//     }
//     console.log()
// }


/* Q-4  print this - 

A
A B
A B C
A B C D
A B C D E

 */

// let n = Number(prompt("Enter a number "))

// for(let i=1; i<=n; i++){
//     let ascii =65
//     for(let j=1; j<=i;j++){
//         process.stdout.write(String.fromCharCode(ascii) +" ")
//         ascii++
//     }
//     console.log()
// }



/* Q-5 print inverted right angle triangle -

* * * * *
* * * * 
* * *
* *
*

 */

// let n = Number(prompt("Enter a number "))

// for(let i=n; i>=1; i--){
//     for(let j=1; j<=i;j++){
//         process.stdout.write("* ")
//     }
//     console.log()
// }   
 // or  

//  for(let i=1; i<=n; i++){
//     for(let j=1; j<=n-i+1;j++){
//         process.stdout.write("* ")
//     }
//     console.log()
// }

/* Q-5  Mirror right angle triangle 

        *
      * *
    * * *
  * * * *
* * * * *

 */
// let n = Number(prompt("Enter a number "))

// for(let i = 1; i<=n; i++){
//     for(let j = 1; j<=n-i; j++){
//         process.stdout.write("  ")
//     }
//     for(let k = 1; k<=i; k++){
//         process.stdout.write("* ")
//     }
//     console.log()
// }

/* Q-6  print triangle -
(-) -> represents spaces 

- - - - * - - - -
- - - * * * - - -
- - * * * * * - -
- * * * * * * * -
* * * * * * * * *
 */

// let n = Number(prompt("Enter number "))

// for(let i =1; i<=n; i++){
//     for(let j =1; j<=n-i; j++){
//         process.stdout.write("  ")
//     }
//     for(let k =1; k<=(i*2)-1;k++){
//         process.stdout.write("* ")
//     }
//     for(let j =1; j<=n-i; j++){
//         process.stdout.write("  ")
//     }
//     console.log()
// }

/* Q-7 Print X pattern  
 */

// let n = Number(prompt("Enter a Number "))

// for(let i=1; i<=n; i++){
//   for(let j=1; j<=n;j++){
//     if(i==j||i+j==n+1){
//     process.stdout.write("* ")
//     }
//     else{
//       process.stdout.write("  ")
//     }
//   }
//   console.log()
// }



// Array  

/* Q 1 - find the max in array */

// let arr = [10,2,40,20,8]

// let max = arr[0]

// for(let i =1; i<=arr.length; i++){
//   if(max<arr[i]){
//     max=arr[i]
//   }
// }
// console.log("max is", max)


/* Q 2 - find the second max in array */

// let arr = [10,30,50,43,29,64,49,60]

// let max = Math.max(arr[0], arr[1])
// let sMax = Math.min(arr[0],arr[1])

// for(let i =2; i<=arr.length; i++){
//   if(arr[i]>max){
//     sMax=max
//     max =arr[i]
//   }
//   else if(arr[i]>sMax){
//     sMax=arr[i]
//   }
// }
// console.log(sMax)


/* Q 3 - reverse an array */

// let arr = [10,20,30,40]

// let temp = new Array(arr.length)
// let j =0

// for(let i =arr.length-1; i>=0; i--){
//   temp[j]= arr[i]
//   j++
// }
// console.log(temp)

//second method

// let i = 0
// let j= arr.length-1

// while(i<j){
//   let temp = arr[i]
//   arr[i]= arr[j]
//   arr[j]=temp
//   i++
//   j--
// }
// console.log(arr)


/* Q 4 - move every 0 to the left  and 1 to the right in the given array  */

// let arr = [0,1,0,1,0,0,1,0,1]

// let i =0
// let j =0

// while(i<arr.length){
//   if(arr[i]==0){
//     let temp = arr[i]
//     arr[i] = arr[j]
//     arr[j]=temp
//     j++
//   }
//   i++
// }
// console.log(arr)


// ADVANCE ARRAY 

/* Q 5 - Left rotation by 1 element  */

// let arr = [1,2,3,4,5]

// let copy =arr[0]

// for(let i = 0; i<=arr.length-1; i++){
//   arr[i] = arr[i+1]
// }
// arr[arr.length-1] = copy

// console.log(arr)


/* Q 6 - Right rotation by 1 element  */

// let arr = [1,2,3,4,5]

// let copy =arr[arr.length-1]

// for(let i = arr.length-1; i>0; i--){
//   arr[i] = arr[i-1]
// }
// arr[0] = copy

// console.log(arr)


/* Q 6 - Left and Right rotation by k element  */

//left


// let arr = [1,2,3,4,5]
// let k = Number(prompt("Enter the number of step you want to be rotated "))

// for(let j=0;j<k;j++){

// let copy =arr[0]

// for(let i = 0; i<=arr.length-1; i++){
//   arr[i] = arr[i+1]
// }
// arr[arr.length-1] = copy
// }

// console.log(arr)

// above method is kaam chlau but not efficient

// Efficient method --

// let arr = [1,2,3,4,5]
// let temp = new Array(arr.length)

// let k = Number(prompt("Enter K value "))
// k =k%arr.length

// for(let i=0; i<=arr.length-1; i++){
//   temp[i] = arr[(i+k)%arr.length]
// }
// console.log(temp)


// Right rotation -- 

// let arr = [1,2,3,4,5]
// let temp = new Array(arr.length)

// let k = Number(prompt("Enter K value "))
// k =k%arr.length

// for(let i=arr.length-1; i>=0; i--){
//   temp[(i+k)%arr.length] = arr[i]
// }
// console.log(temp)

// this method is also not very efficient 

// Another method using block swap algo wiht two pointer algo --

// Left rotation

// let arr = [1,2,3,4,5]

// let k = Number(prompt("Enter K value "))
// k =k%arr.length

// reverse(0,k-1)
// reverse(k,arr.length-1)
// reverse(0,arr.length-1)

// console.log(arr)

// function reverse(i,j){
//   while(i<j){
//     let temp = arr[i]
//     arr[i] = arr[j]
//     arr[j] = temp
//     i++
//     j--
//   }
// }


// Right rotation -- 

// let arr = [1,2,3,4,5]

// let k = Number(prompt("Enter K value "))
// k =k%arr.length

// reverse(0,arr.length-1)
// reverse(0,k-1)
// reverse(k,arr.length-1)

// console.log(arr)

// function reverse(i,j){
//   while(i<j){
//     let temp = arr[i]
//     arr[i] = arr[j]
//     arr[j] = temp
//     i++
//     j--
//   }
// }