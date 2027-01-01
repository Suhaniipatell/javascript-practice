//today we have learnt about math.random and math.floor
//math.random- used to randomly generate a number between 0 to 1 and there are infinete numbers between them
//  var num = (Math.random()*10);//when we multipy with 10 then we can genarate values betwwen 1 to 9 and if we wanna solve the problem of point numbers then we can use math.floor
// var num2 = Math.floor(Math.random()*10);
// console.log(num2);

//project 1                                                                                                   

// var btn = document.querySelector('button')
// var box = document.querySelector('#box');

// btn.addEventListener('click',function(){
// var num1 = Math.floor(Math.random()*256);
// var num2 = Math.floor(Math.random()*256);
// var num3 = Math.floor(Math.random()*256);

// box.style.backgroundColor = `rgb(${num1},${num2},${num3})`;
  
// })
//project 2
// var arr = ['AUS','BEL','GER','ARG','ENG','PAK','IND'];

// var h3 = document.querySelector('h3');
// var btn = document.querySelector('button');

// btn.addEventListener('click',function(){
//  var num = Math.floor(Math.random()* arr.length);
//  var winner = arr[num];
//  h3.innerHTML = winner;
  
// })



// var arr = [{
//     team: 'IND',
//     primary : 'blue',
//     secondary: 'white'
//   },
//   {
//      team: 'GER',
//     primary :'white',
//     secondary:'Black'
//   },
//   {
//       team: 'PAK',
//     primary :'green',
//     secondary:'white'
//   },
//   {
//       team: 'ENG',
//     primary : 'purple',
//     secondary: 'white'
//   },
//   {
//     team: 'ESP',
//     primary : 'Red',
//     secondary: 'Yellow'
//   }
// ]

// var h3 = document.querySelector('h3');
// var btn = document.querySelector('button');

// btn.addEventListener('click',function(){
//     var num = Math.floor(Math.random()* arr.length);
//    var winner = arr[num];
//    h3.innerHTML = winner.team;
//    h3.style.backgroundColor = winner.primary;
//    h3.style.color = winner.secondary;
  
// })

//use of setTimeout and settimeIntervalo90pi
  //setTimeout = delayy
  //settimeinterval - controlled loop

  

  //setTimeout and setInterval proj
  var btn = document.querySelector('button');
  var per = document.querySelector('#percent');
  var growth = document.querySelector('#growth');

var grow = 0 ;
  btn.addEventListener('click',function(){
   var l = setInterval(function(){
    grow++;;
    per.innerHTML = grow + '%';
    growth.style.width = grow + '%'
   
   },50);

   setTimeout(function(){
    clearInterval(l);
    btn.innerHTML ='Downloaded';
    btn.style.opacity = 0.5;
   },5000)

    
  })



