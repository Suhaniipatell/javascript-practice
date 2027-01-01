//arrays and objects :
//array: we use array when we need to store multiple values , array stores more than one or morre values in it in a sequential manner and in js different type of values can be stored in one array (like number,string,boolean )
//array declaration and initialisation
// var arr = [];
// //or
// var arr2 = new Array();

// var arr3 = [1,2,3,4];//whenever you wanna store only 4-5 values use this type of initialisation 

// var arr4 = new Array(100);//when you wanna store more values use this type 
// for(var i = 0 ; i < 100; i++){
//   arr4[i]=i;
// }

// var arr5 = [1,true,'fish'];//possible in js

//how to access elements arrays elements 
//arr5[0];


//Object: ek tareeka hai jo key-value pairs ko hold krta hai , isme mainly hum ek subject se related information store krte h 
// obj creation and initialistaion example 
// var obj = {};
// //or
// var obj2 = new Object();
//  var objj = {
//   name : 'jellyfish',
//   address : 'inwaterr',
//   age: 5
//  }
//  //how to access use .
//  objj.name;


//question solving 
//1.Log "Hello,JavaScript!" to the console in 3 different ways 
// console.log('Hello,JavaScript');
// console.error('Hello,JavaScript');
// console.warn('JavaScript');
// console.info('Hello,JS')
// console.table('Hello')
//2.Perform 35*2-(10/2)+7 and log the result
// console.log(35*2-(10/2)+7);
//3.Log the data type of "123", 123 , true , and null using typeof.
// console.log(typeof("123"));
//   console.log(typeof(123));
//   console.log(typeof(true));
// console.log(  typeof(null));//historical bug in js (its type is actually primitive but it gives object)


//4.Write a program that swaps the values of two variables.
// var a = 12;
// var b = 6 ;
// var c = a;
// a = b ;
// b = c;
// console.log(a,b)
//or 
// var a = 12;
// var b =13;
// // [a,b]= [b,a];
// // console.log(a,b)
// //or
// a = a + b ;
// b = a - b ;
// a = a - b ;
// console.log(a,b)

//5.Use console.group() to organize logs into a group
// console.group("lipstick shades");//basiclly iski madad se hum kuch chizo ko ek group mae rakh skte hai 
// console.groupCollapsed();//used to collapse these all elements on console
// console.log("reds");
// console.log('nudes');
// console.log('browns');
// console.log('pinks/berries');
// console.log('brights');

// console.groupEnd()//used to end a group and we can make a group inside a group

//6.Declare a const object, modify its properties ,and log the updtaed object.
// In JavaScript, const prevents reassignment, but it does not make objects or arrays completely immutable.
// 1. We cannot reassign a const variable.
//2.We can modify properties of a const object.
//3. But we cannot reassign the entire object.
// const obj = {
//   name : 'charley',
//   age : 13,
//   favcolor : 'darkbrownie'
// }

// obj.age = 40;// for sure we can update a value of property  and yeah the values in constant cannot be changed but we can modify the properties 

//7.Convert "50"(string) into a number using 3 different methods.

// var str = '50';
// console.log(Number(str));
// console.log(parseInt(str));
// console.log(+str)

//8.Check if "javascript" contains "script" without using .includes().
//instead of .includes we can use indexof
// var str = "JavaScript";
// console.log(str.indexOf('Script'));//it will give the number of the index where the starting index is like here Script is starts at 4 so it gives us 4 if this word is not present in the str then it will give -1
// console.log(str.indexOf('scrippt'));
// console.log(str.indexOf('Script')?'yes': 'no');

//9.create an array of 5 numbers and log the sum using .reduce().
// var arr = [1,2,3,4,5];
// var ans  = arr.reduce(function(acc,val){
//   return acc + val;
// },0);

//10.Explain the difference between undefined,null,and Nan with examples.
// undefined - Undefined is a primitive data type in JavaScript that represents a variable that has been declared but has not been assigned a value.
// var a;
// console.log(a);
//null - Null is a primitive data type that represents the intentional absence of any object value or value.
// var a = null;
// console.log(a)
// //Nan : NaN (Not a Number) is a special numeric value in JavaScript that represents an invalid numerical operation or an unrepresentable numeric result.
// var a =5;
// var b = 'for';
// var c = a / b;
// console.log(c);

//foreach - this loop is used to run on each element
// var arr = [1,2,3,4];
// var ans = arr.forEach(function(val){
//   console.log(val);
// })

//map - map basically ek khali arr create krta h aur har ek value ke liye ek value return krta hai 
// var arr = [3,4,5,6,7,8,9];
// var aa = arr.map(function(val){
//   return 12;
// })


//filter - ye array ke har elemnt pr chlta h aur tur ya false mae answer deta h agar true h to arrray element print hoga nhi to nhi hoga 

// var arr = [1,4,5,7,88,3,4,5,6,7,77];
// var ans  = arr.filter(function(val){
//   return true;
// })
//  var ans2  = arr.filter(function(val){
//   return (val > 40);
// })

//reduce basically ek answer deta h mtlb ki agar hume pure value ka sum krna h ya multiplication nikalna h to hum reduce ka use krke nikal skte h 
// var arr = [1,2,3,4,5,6];
// var ans = arr.reduce(function(accumulator,val){
// return accumulator + val;
// },0)

// var ans2 = arr.reduce(function(acc,val){
//   return acc*val;
// },1);

//11.write a loop to print numbers from 10 to 1 in reverse.
// var i = 10;
// while(i>0){
//   console.log(i);
//   i--;
// }
//12.Use a while loop to print multiples of 3 from 3 to 30
// var a = 3;
// while(a < 31){
//   console.log(a);
//   a+=3
// }
//13.Write a program to calculate the sum of numbers from 1 to 100 using a loop
// let sum = 0;
// for(let i = 0 ; i < 101 ; i++){
//   sum = sum + i;
// }
// console.log(sum);

//14.Create a nested loop to print a star pattern 

//15.Use a for...of loop to iterate over the strings "JavaScript"
// var str = "JavaScript";
// for(let i of str){
//   console.log(i);
// }
//16.Remove duplicate values from an array 
//basically set ka use krke hum duplicate values remove kr ddskte hai 
// var i = [1,23,4,5,5,5,6,7,7,7];
// // ... (Spread Operator). Unpacks the unique values out of the Set object one by one.
// console.log([...new Set(i)]);//spread operator :Without ... (The Closed Jar): When you do new Set(i), JavaScript puts your unique numbers into a special container called a Set. If you just put brackets around it like [new Set(i)], you end up with a box holding a closed jar: [ Set { 1, 23, 4, 5, 6, 7 } ]. You cannot easily use normal array tools on it yet.


//17.Find the second largest number in an arrray
//to find second largest number in an array - first we will find unique elements and then we'll sort that array in descending order and then we will print the 2nd number of element.
// let arr = [3,5,6,78,3,2,4,5,5,6,7,8,8,4,4,33];
// let ans = [...new Set(arr)];
// let ans2 = ans.sort(function(a,b){
// return b-a;//basically it will sort the array in descending order and a-b will sort the array in ascending order
// });
// console.log(ans2[1]);

//or
//  console.log([...new Set(arr)].sort(function(a,b){
//   return b-a;
// })[1]);

//18.Sort an array in descending order.
// let arr = [3,5,6,78,3,2,4,5,5,6,7,8,8,4,4,33];
// //another wayy
// console.log([...new Set(arr)].sort((a,b) => b-a));


//19.Reverse an array without using .reverse().
// let arr = [1,2,3,45,6,6,7,4,7];
// for(let i = arr.length - 1 ; i >= 0 ; i--){
//   console.log(arr[i]);
// }


//20.Find the most frequent element in an array.
//  let arr = [1,2,3,45,6,6,7,4,7];
//  let obj = {};
//  arr.forEach(function(val){
//   (obj[val] === undefined) ? obj[val] = 1 : obj[val]++;
//  });

//21.Create a function that takes another function as argument and calls it after 3 seconds
// function a(fn){
//   setTimeout(fn,8000);
// };

// a(function(){
//   console.log('3 seconds later');
// })
//22.implement your own version of '.map()' as a higher-order function.
// let arr = [2,4,5,5,6,3,5,6,77,8,9,99];

// function sap(arr,fn){
//   let newarr = [];
//   for(let i = 0 ; i < arr.length ; i++){
//    newarr.push(fn(arr[i]));
//   }
//  return newarr;

// }

//  let ans = sap( arr , function(value){
//   return value + 1;
// });

//23.Write a function that uses closures to create a counter.

// function counter(){
//   let count =  0;
//   return function(){
//     count++;
//     console.log(count);
//   }
// }
// let countt = counter();//return function yaha aake save ho gaya 
// countt();//aur har baar humari count ki value save hoti ja rhi h
// countt();
// countt();

// countt();
// countt();
// counter()();// yaha har bar counter create hoga aur fir count chalega thats whyy ye wale same results denge 
// counter()();


// //24.Implement a function that limits how many times another function can be called (closure + HOF)
// function fnlimiter(fn,limit){
// let total = 0;
// return function(){
//   if(total < limit){
//     total++;
//     fn();
//   }else {
//     console.log('limit over!!');
    
//   }
// }
// }
//  var  f = fnlimiter(function(){
//   console.log('under limit');
// },3)

// f();
// f();

// f();
// f();

//25.Take a function that takes a callback and executes it after every 'n' seconds indefinitely.
// function caller(fn){
//   setInterval(fn,2000);
// }

// caller(function(){
//   console.log('runningg');
// })

//26.Implement a function that returns a function with a preset greeting (Closure).
//      function greeting(greet){
//       return function(msg){
//       console.log(`${greet} ${msg}`)
//       }
//      }
// var firstgreet = greeting('Namaste');
// firstgreet('bindu');
// firstgreet('yurii');


//27.Implement a function that takes a callback and only executes it once (HOF + Closure)
// function onecaller(fn){
//   var executed = false;
// return function(){
// if(executed == false){
//   executed = true;
//   fn();
// }else{
//   console.log('function already executed');
  
// }
// }
// }

//  var runfn = onecaller(function(){
//   console.log('executed');
  
// })

// runfn();
// runfn();

// runfn();

// runfn();



//28.Implement a function that throttles another function(HOF + Closure);
// function throt(fun,delay){
//   var lastCall = 0 ;
// return function(){
//   var current = Date.now();
//   if(( current - lastCall) >= delay){
//     lastCall = current;
//     fun();
//   }else{
//     console.log('throttle functionn');
    
//   }

// }
// }

// var one = throt(function(){
//   console.log('function runninggg!!')
// },5000);

// one();
// one();
// one();

// one();

