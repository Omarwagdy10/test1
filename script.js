// Loops

// for loop

// var x = 0

// for(x ; condition ; counter){
//     true
//     code
// }

// for(var x = 0 ; x <= 10 ; x++){
//     console.log(x);
// }
// var nums = [5 , 7 , 9 , 12 , 11 , 1]

// for(var i =0 ; i < nums.length; i++){
//     console.log(nums[i]);

    
// }

// ===================================

// while loop

// while (condition){
//     // True
//     // code
// }
// var x = 0
// while(x <= 10){
//     console.log(x);
//     x++
// }

// =====================================

// var nums = [ 5 , 9 , 10 , 7 , 2 , 4 ]
// var target = +prompt('please select number')
// var found = false
// while( i < nums.length){
//     if(target == nums[i]){
//         found = true
//         break;
//     }
//     i++ 
// }

// if(found){
//     console.log('Number is found');
    
// }else{
//     console.log("Number Not found");
// }

// while (!found){
//     for(var i = 0 ; i < nums.length ; i++){
//         if(target == nums[i]){
//             found= true
//             break;
//         }
//     }

//     if (!found) {
//       target = +prompt("please enter another number");
//     }
// }
// console.log(`the Number is found  ${target}`);
// ====================================================

// for(var i = 10 ; i >= 0 ; i--){
//     console.log(i);
// }

// var i = 10 
// while(i>=0){
//     if(i%2 == 1){
//         console.log(i);
//     }
//     i--
// }

// var name = prompt('please enter your name')
// var Age = +prompt("please enter your Age");
// console.log(isNaN(name));
// console.log(isFinite(Age));
// // if(isFinite(Age) && isNaN(name)){
// //     console.log(`welcome ${name}`);
// // 
// while(!isNaN(name) || !isFinite(Age)){
//      name = prompt("please enter another  name");
//      Age = +prompt("please enter anothe   Age");
// }
// console.log(name , Age);

// ===========================

// var nums = [ 1 , 5 , 9 , 15 , 5 , 10 , 10 , 13 , 7 , 18 ,2 ]
// var i  = 0 
// var sum = 0

// while(i < nums.length - 1){
//     sum = nums[i] + nums[i+1]
//     if(sum == 20){
//         console.log(`The Two number is ${nums[i]} and ${nums[i+1]}`);
//         // break;
//     }
//     i++
// }

// for(var i =0 ; i <= 10 ; i ++){
//     if (i == 5){
//         continue;
//     }
//     console.log(i);
// }
// =====================================
// var selected = prompt('please select value')
// while(selected){
//     if(isFinite(selected)){
//         console.log(selected);
//         break;
//     }else if (isNaN(selected)){
//         selected = prompt('please enter another value')
//         continue;
//     }
// }
// ======================================
// var item = [10, "omar", 30, "Ahmed", 100, 5, "Ali", 40, "mahmoud"];
// var sum =0
// var inp = prompt('please enter a value')
// var arr = []
// while(inp && inp != 100){
// arr.push(inp)
// console.log(arr);
// inp = prompt("please enter a value");
// }
// for(var i =0 ; i < arr.length ; i++){
//     if(isNaN(arr[i])){
//         continue;
//     }else{
//         sum += +arr[i]
//     }
// }
// console.log(sum);
// ==============================================
// var secret = Math.floor(Math.random()*20)+1
// var attemps = 5
// var guess 
// console.log(secret);
// for( var i = 1 ; i <= attemps ;i++){
//     guess = +prompt('please enter your guess')
//     while(guess <1 || guess >20 || isNaN(guess)){
//         guess = +prompt('invalid ! please enter correct data')
//     }

//     if(guess == secret){
//         console.log(`Correct guess the secret number was ${secret} you found it in ${i} tries`);
//         break;
//     }else if (guess < secret){
//         alert(`too low ! try again...`);
//     }else{
//         alert(`too high ! try again...`);

//     }
//     if (i == attemps){
//         alert('Game Over the secret Number was' + secret);
        
//     }
// }
// ==========================================
// var x = 10
// do{
//     console.log(x);
//     x++
// }while(x <= 10)
// ===========================================
// Function
// function functionName(){
//     // code
// }
// // call function
// functionName()
// ===============================================
// 1) Function decleration / function statement
// function functionName(paramter){
//     code

//     return
// }
// functionName(Argument)


// 2)function expression / anonymouns function

// var functionName = function(paramter){
//     code 
//     return
// }
// functionName(Argument)

// ==============================================
// var x = 10
// var y = 20
// var z = 20;
// function sum(num1 , num2){
//     // console.log( 10 + 20);
//     // console.log(num1  + num2);   
//     // console.log(arguments.length);
//     if(arguments.length >2 ){
//         // console.log('error');
//         throw new Error('this is 3 arrgument')
//         console.log('omar');
//     } 
// }
// =====================================================
// sum(x , y , z)
// var sum = function (num1 , num2 , num3){
//     console.log(num1 + num2 + num3);
//     return num1 + num2 + num3
// }
// // alert(sum(x, y, z));
// console.log(sum(x , y , z));

var x = 'omar'
var x = 'omar'
var x = 'omar'
var x = 'omar'
var x = 'omar'
var x = "omar";
var num1 = 32
var num1 = 32
var num1 = 32
var num1 = 32
var num1 = 32
var num1 = 32
var num1 = 32
var num1 = 32;
























