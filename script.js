//console.log('hyyeye')
//console.warn('please be careful')
//console.error('human error')

// var a = 10;
// //console.log(a)
// var b = 20;
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);

// let ans  = prompt('are you learning js ?')
// console.log(ans);
// let ans2 = confirm('you are a enginner?')
// console.log(ans)
// alert('use javasript only');
//console.log('whatsupp');
//Data types - 1.Primitive - Number(10,2.4), String , undefined, Null , symbol, bigINT 
//2.reference - Array, Object , Function 

//var a ='23';
//var b= 'twothree';
//console.log(a,b);//another types of adding them 
//using concatenation
//console.log(a + b);
 

// var a  = prompt('enter your age ?');
// console.log(a);//it basically give string
//  var b = prompt("number 1 :");
//  var c = prompt("number 2 :");

 //console.log(b+c);// prompt always gives the value in the string format so wee need to convert it , we will use type conversion now

//  var numb = Number(b)
//  var numc = Number(c)
//  console.log(numb + numc);


// var cd; //undefined
// console.log(cd);

// var full = null;
// console.log(full);

//=(used for assigning), ==(check only values) , ===(check values along with data types)
// var one = 1;
// var two = '1';
// console.log(one==two);
// console.log(one===two);

//conditionals - if , else , else if 
// let a = 10 ;
// let b = 20;
// if(a<b){
// console.log('condition true');

// }

// if(a>b){
//   console.log(' a is greater');
  
// }else{
//   console.log("b is greater");
  
// }

// var a = 10 ;
//  var c = 10;

//  if(a>c){
//   console.log(' a is greater');
  
// }else if(a==c){
// console.log("equal");

// }
// else{
//   console.log("b is greater");
  
// }

//var a = 10;
// while (a<100){
//   console.log(a);
//   a++;
  
// }
// do{
//   console.log(a);
//   a++
// }while(a<100);


// for( b = 10 ; b > 0 ; b--){
//   console.log(b);
  
// }

//  var a = 10;
//  var b = 1;
// console.log((a>b)?"yes":"no");//ternary operator

// string opertaions : strings are immutable in js , any work done on strings results in new string 

//slice 
// var str = "immutable";
// var ans = str.slice(0,4);//isme value 0 index se 4 ke ek pehle mtlb 3rd index tak aajayegi 
// console.log(ans);

//split - used to split string in different parts , foe ex 
// let str = "A person should be able to articulate their opinions clearly in order to have meaningful connections"
// var newans = str.split('o');
// console.log(newans);

//replace
// let anss = str.replace('o','oo')// replace only starting symbol not all
// let anss = str.replaceAll('o','oo')// replace all symbols 

// console.log(anss);

// let anrr = str.includes('be');
// console.log(anrr);

//template string - basically these are backticks in which we can perform operations for ex 
// console.log(`heyy, 1 + 2 is ${1+2}`);

//conditional operator in js - if , if-else , elseif, switch 
// switch('joe'){
//   case 'harry':
//     console.log('found harry');
//     break;
//     case 'joe':
//       console.log('found joe');
//       break;
//       default:
//         console.log('noone')
    
// }

//break , continue 

// for(var i = 0 ; i < 16 ; i++)
//   {
//   if(i === 12) break; // breaks the loop
//   console.log(i);  
// }

// for(let i = 5 ; i <= 20 ; i = i+2 ){
// if(i  === 11) continue; // skips this value and continue from next value 
// console.log(i);

// }

//functions
//block of code that execute when we call it
// function rj(){//this is how we create function statement //function declaration
//   console.log("full name :- rajeshwari");

// }

// rj();

// function  newwords(word1,word2){//parameters
//   console.log("word1:-"+word1);
//   console.log("word2:-"+word2);
// }

// newwords('intriguing','complacent');//arguments//intriguing meaning:-Dilchasp, jo jigyasa paida kare. , complacent : - Apni current situation se itna santusht ho jaana ki sudhar karne ki koshish hi chhod dena.


// var ic = function(){//function expression
//   console.log('good');
// }

// ic();


//ambiguous function
// function(){
//   console.log('function without name');
// }
 
//fat arrow function 
// var greet = () => {
//   console.log("Ola!!");
// }

// greet();
 
//fat arrow with one parametr

// var wordd = (word) => {
//   console.log(word);
// }

// wordd('resilient');

//fat arrow return 
// var grr = ()=> 3;

// console.log(grr());

//better use case 
// var add = (a,b) => a+b ;
// console.log(add(2,5));

//rest paarmetrs = those parametres which we want in a common array and dont want them separately for ex 
// function restt(a,b,...rest){
//   console.log(a,b,rest);
// }

// restt(3,5,2,6,7,3,2,2);

//iife -- immediately invoked function expression -- a function which runs automatically when created

// (function(){
//   console.log('for the rest of my life');
  
// })();

//hof - higher order function - a function which return or recieve a function as a argument 
//  function fight(){
//   return function(){
//     console.log('fightinggg..');
    
//   }
// }
// fight()();
//or
// function varr(func){//this is hof
//   func();
// }

// varr(function(){//this is callback functionn
//   console.log('callback one ');

// })

//first class function - ye ek darja hai jo js mae function ko diya hai , iska mtlb ki hum functions ko parameter mae pass kr skte h aur js mae hum function ko first class function kehte hai 

//pure function -- jo external values ko hmodify nhi krta h use impure function kehte h and jo 
// impure - external values ko modify krta h use hum impure function kehte h 
// var h = 4 ;
// function add(a){
//   h = h+ a;
//   console.log(h);
// }
// add(7);

//closures : -a child function accessing the properties of the parent function 
// function parent(){
// var a = 7;
// return Children(){
//   var b =8;
//   console.log(a + b);
// }
// }

