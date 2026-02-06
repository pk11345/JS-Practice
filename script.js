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

let operator = Number(prompt("Enter 1 for +, 2 for -, 3 for * and 4 for / "))
while(operator!==0){
let a = Number(prompt("Enter first value"))
let b = Number(prompt("Enter second value"))

if(operator===1){
    console.log(a+b)
}
else if(operator===2){
    console.log(a-b)
}
else if(operator===3){
    console.log(a*b)
}
else if(operator===4){
    console.log(a/b)
}
else{
    console.log("no operator")
}
operator = Number(prompt("Enter again (1 +, 2 -, 3 *, 4 /, 0 exit)"))
}