//1.Make a Instagram Like feature with dblclick event and setTimeout

// var heart = document.querySelector('#heart');
// var img = document.querySelector('img');

// img.addEventListener('dblclick', function(){
//  clearTimeout(timer);

// heart.style.transform = 'translate(-50%,-50%) scale(1)';
// heart.style.opacity = '0.9';

//  var timer = setTimeout(function(){
// heart.style.transform = 'translate(-50%,-50%) scale(0)';
// heart.style.opacity = '0';

// },3000)

 
// })


//2.Make custom cursor feature with the help of mousemove, mouseenter and mouseleave


// var main = document.querySelector('main');
// var cur = document.querySelector('.cursor');


// // 1. Follow the mouse when moving
// main.addEventListener('mousemove',function(dets){
//   cur.style.left = dets.x + 'px';
//   cur.style.top = dets.y + 'px';
  
// });


// // 2. Snap to position & show cursor when entering <main>
// main.addEventListener('mouseenter',function(dets){
//   cur.style.left = dets.x + 'px';
//   cur.style.top = dets.y + 'px';
//   cur.style.opacity = 1;
  
// })

// // 3. Hide cursor when leaving <main>
// main.addEventListener('mouseleave',function(){
//   cur.style.opacity = 0 ;
// })



//3.when you scroll down  Navigation bar goes up and disappear and when you scroll up it comes back
let navbar = document.querySelector('nav');

let prevScroll = 0;

window.addEventListener('scroll',function(){
  let curScroll = window.scrollY;
  if(curScroll > prevScroll){
    navbar.classList.add("hide");
  }else {

        navbar.classList.remove("hide");

    }
    prevScroll = curScroll;
})



