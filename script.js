const c=document.getElementById('c');
document.getElementById('b').onclick=()=>{c.style.animation='none';c.style.transition='transform .8s';c.style.transform='rotateX('+(Math.random()*360|0)+'deg) rotateY('+(Math.random()*360|0)+'deg)'};
