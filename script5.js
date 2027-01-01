//get attribute and set attribute 
//create an element and append it in body 

//bro lets say we wanna know the attribute of the tag we have in our html , so now we will use getattribute 
//1.first we will select the attribute
// var h = document.querySelector('h1');

// var att = h.getAttribute('id');//we'ill get the attribute 



// //2. Now we wanna set the attribute or we wanna change a attribute so we will use setattribute
// h.setAttribute('id','reality');

//proj-1 == swap two images

// var img1 = document.querySelector('#img1');
// var img2 = document.querySelector('#img2');

// var btn = document.querySelector('button');


// btn.addEventListener('click',function(){


// var img1src = img1.getAttribute('src');
// var img2src = img2.getAttribute('src');
// img1.setAttribute('src',img2src);
// img2.setAttribute('src',img1src);



// })

//3.create a element
//  var h1 = document.createElement('h1');
//  h1.innerHTML = 'new h1 created';

//  console.log(h1);
//  //now well append this element in the body there are two ways 

//  var body = document.querySelector('body');
//  body.appendChild(h1)
 
 
//proj2

 
// var btn = document.querySelector('button');


// btn.addEventListener('click',function(){
//   var x = Math.random() * 100;
//   var y = Math.random()* 100 ;
//   var img = document.createElement('img')
//   img.setAttribute('src','https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D');
//   img.style.height = '100px';
//   img.style.position = 'absolute'
//   img.style.left = x + '%';
//   img.style.top = y + '%';
//     document.body.appendChild(img);  
// })


//proj -3
//now we are creating it for multiple images 
// var btn = document.querySelector('button');

// btn.addEventListener('click',function(){
//    var x = Math.floor(Math.random() * 90); // Random number from 0 to 89
//   var y = Math.floor(Math.random() * 90); // Random number from 0 to 89


//  var img1 = document.createElement('img');
//  img1.setAttribute('src','pngs/cartoon.png');

//  var img2 = document.createElement('img');
//  img2.setAttribute('src','pngs/cartoon3.png');

//  var img3 = document.createElement('img');
//  img3.setAttribute('src','pngs/cartoon4.png');

//  var img4 = document.createElement('img');
//  img4.setAttribute('src','pngs/whiteheart.png');

//  img1.style.height = '100px';
//  img2.style.height = '100px';
//  img3.style.height = '100px';
//  img4.style.height = '100px';

//  img1.style.position = 'absolute';
//  img1.style.left = x +'%';
//  img1.style.top = y + '%';

//  img2.style.position = 'absolute';
//  img2.style.left =  x +'%';
//  img2.style.top = y + '%';

//  img3.style.position = 'absolute';
//  img3.style.left = x +'%';
//  img3.style.top = y + '%';

//  img4.style.position = 'absolute';
//  img4.style.left = x +'%';
//  img4.style.top = y + '%';

//  var arr = [img1,img2,img3,img4];
//  var num =   Math.floor(Math.random()*arr.length);
//     document.body.appendChild(arr[num]);
  
// })

//more cleaner approach


// var btn = document.querySelector('button');
// var images = [
//    'pngs/cartoon.png',
//   'pngs/cartoon3.png',
//   'pngs/cartoon4.png',
//   'pngs/whiteheart.png'
// ];

// //yaha par ek aur naya eventlistener use kiye h hum isko double click kehte h bete ji isko dblclick hi likhte hai 
// btn.addEventListener('dblclick',function(){
// var num =  Math.floor(Math.random()*images.length);
// var x = Math.random() * 90 ;
// var y = Math.random() * 90 ;

// var img = document.createElement('img');
// img.setAttribute('src',images[num]);

// img.style.height = '150px';
// img.style.position = 'absolute';
// img.style.left = x + '%';
// img.style.top = y + '%';


// document.body.appendChild(img);
// })

//ab baari h naye events sekhne kiii to chalo suru krte h

//1.mouseenter 

var box = document.querySelector('#box');
 var body = document.querySelector('body')
box.addEventListener('mouseenter',function(){
console.log('mouseEntered');
})


//2.mouseleave 

box.addEventListener('mouseleave',function(){
  console.log('mouse left');
  
})

//3.mousemove

box.addEventListener('mousemove',function(){
  console.log('mousemovingg');
  
})

//4.keypress- if you press any key this event will work

body.addEventListener('keypress',function(){// ye wala event hum body pr use krte hai
  console.log('key pressed');
  
})

body.addEventListener('keydown',function(e){
  console.log('you pressed : ' , e.key);
  
})

body.addEventListener('keyup',function(f){
  console.log('keyyupp',f.key);
  
})

//theres i sone more thing which is dets means details it gives details 
body.addEventListener('click',function(dets){
  console.log(dets.x);
  
})
//there are other events too and we will learn about them laterrr for now these are enough








