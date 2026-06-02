
setInterval(()=>{
 let h=document.createElement('div');
 h.className='heart'; h.innerHTML='❤️';
 h.style.left=Math.random()*100+'vw';
 document.body.appendChild(h);
 setTimeout(()=>h.remove(),6000);
},400);

document.addEventListener('DOMContentLoaded',()=>{
 const img=document.getElementById('slide');
 if(img){
  const pics=['photo1.jpeg','photo2.jpeg','photo3.jpeg','photo4.jpeg','photo5.jpeg','photo6.jpeg','photo7.jpeg'];
  let i=0;
  setInterval(()=>{i=(i+1)%pics.length; img.src=pics[i];},2500);
 }
});
