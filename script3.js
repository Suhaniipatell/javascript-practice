//DOM - Document object model
//Four pillars of DOM
//1.Selectionof element
//2.changingHtml
//3.changing Css
//4.Add event listener

//1.Selectionof element
// var h  = document.querySelector('h1');//aise  hum elements select krte hai aur agar koi element ko hume id ya class se sel;ect krna hai to hum  . aur # ka use krte hai 
// // and there are other wayss too
// var h2 = document.getElementById('htow');
// //h2.innerHTML = 'It is bright like a light';//this is how we use 2nd pillar
// //h.style.color = 'red';//this is how we use 3rd pillar
// var btn = document.querySelector('button')

// //eventlistener
// btn.addEventListener('click',function(){
//   h.style.color = 'white';
//   h2.style.color = 'rgb(45,67,221)';
// })

var h3 = document.querySelector('h3');
var btn = document.querySelector('button');

// btn.addEventListener('click',function(){// ab ye jo hai humara viceversa chlna chiye to ab hum flag ka use karenge
//   btn.innerHTML = 'remove';
//   h3.innerHTML = 'Friends';
//   btn.style.color = 'red';
//   h3.style.color = 'green'
//   btn.style.backgroundColor = 'white'
// })


 let flag = 0;
 btn.addEventListener('click',function(){
//   if(flag == 0 ){
//  btn.innerHTML = 'remove';
//   h3.innerHTML = 'Friends';
//   btn.style.color = 'red';
//   h3.style.color = 'green'
//   btn.style.backgroundColor = 'white'
//   flag = 1;
//   }else
//   {
//   btn.innerHTML = 'Add Friend';
//   h3.innerHTML = 'Stranger';
//   btn.style.color = 'beige';
//   h3.style.color = 'rgb(106, 24, 24)'
//   btn.style.backgroundColor = 'rgb(80, 80, 163)'
//   flag = 0 ;
//   }
if(flag == 0 ){
  h3.innerHTML = 'request sending';
  h3.style.color = 'gold'
  btn.innerHTML = 'pending';
  btn.style.color = 'purple';
setTimeout(function(){
  h3.innerHTML = 'Friends';
  h3.style.color = 'green';
  btn.innerHTML  = 'remove';
  btn.style.color = 'red';

},3000)
 flag = 1;
}else
  {
  btn.innerHTML = 'Add Friend';
  h3.innerHTML = 'Stranger';
  btn.style.color = 'beige';
  h3.style.color = 'rgb(106, 24, 24)'
  btn.style.backgroundColor = 'rgb(80, 80, 163)'
  flag = 0 ;
  }



})
