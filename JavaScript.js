// Typing Animation
const text = ["Full Stack Developer", "Java & Python Enthusiast", "Future Web3 Builder"];
let i=0, j=0, current="", isDeleting=false;
const typing = document.getElementById("typing");

function type(){
if(!typing) return;
current = text[i];
if(!isDeleting){
typing.textContent = current.slice(0,++j);
if(j===current.length){isDeleting=true;setTimeout(type,1000);return;}
}
else{
typing.textContent = current.slice(0,--j);
if(j===0){isDeleting=false;i=(i+1)%text.length;}
}
setTimeout(type,isDeleting?50:100);
}
type();

// Scroll Reveal
const reveals=document.querySelectorAll(".reveal");

function revealOnScroll(){
reveals.forEach(r=>{
if(r.getBoundingClientRect().top < window.innerHeight-100){
r.style.opacity=1;
r.style.transform="translateY(0)";
}
});
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);