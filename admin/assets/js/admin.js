/*==================================================
        UNLEASHED ADMIN PANEL
==================================================*/

//======================================
// LOGIN ADMIN
//======================================

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",(e)=>{

e.preventDefault();

const username =
document.getElementById("username").value.trim();

const password =
document.getElementById("password").value;

const message =
document.getElementById("loginMessage");

// Usuário e senha temporários

const ADMIN_USER = "admin";
const ADMIN_PASSWORD = "Unleashed@2026";

if(

username === ADMIN_USER &&

password === ADMIN_PASSWORD

){

message.style.color="#53ff9a";

message.textContent="Acesso autorizado.";

sessionStorage.setItem("adminLogged","true");

setTimeout(()=>{

window.location.href="dashboard.html";

},800);

}

else{

message.style.color="#ff6b6b";

message.textContent="Usuário ou senha incorretos.";

}

});

}

//======================================
// PROTEÇÃO DAS PÁGINAS
//======================================

if(

window.location.pathname.includes("dashboard.html")

){

const logged =

sessionStorage.getItem("adminLogged");

if(logged!=="true"){

window.location.href="index.html";

}

}

//======================================
// LOGOUT
//======================================

function logout(){

sessionStorage.removeItem("adminLogged");

window.location.href="index.html";

}

//======================================
// PARTÍCULAS
//======================================

const canvas =
document.getElementById("particles");

if(canvas){

const ctx =
canvas.getContext("2d");

let w =
canvas.width =
window.innerWidth;

let h =
canvas.height =
window.innerHeight;

window.addEventListener("resize",()=>{

w =
canvas.width =
window.innerWidth;

h =
canvas.height =
window.innerHeight;

});

const particles=[];

const total=40;

class Particle{

constructor(){

this.x=Math.random()*w;

this.y=Math.random()*h;

this.r=Math.random()*2+1;

this.dx=(Math.random()-.5)*0.4;

this.dy=(Math.random()-.5)*0.4;

}

update(){

this.x+=this.dx;

this.y+=this.dy;

if(this.x<0||this.x>w) this.dx*=-1;

if(this.y<0||this.y>h) this.dy*=-1;

}

draw(){

ctx.beginPath();

ctx.arc(this.x,this.y,this.r,0,Math.PI*2);

ctx.fillStyle="rgba(120,10,211,.9)";

ctx.fill();

}

}

for(let i=0;i<total;i++){

particles.push(new Particle());

}

function connect(){

for(let a=0;a<particles.length;a++){

for(let b=a+1;b<particles.length;b++){

const dx=

particles[a].x-

particles[b].x;

const dy=

particles[a].y-

particles[b].y;

const dist=

Math.sqrt(dx*dx+dy*dy);

if(dist<100){

ctx.beginPath();

ctx.strokeStyle=

"rgba(120,10,211,.18)";

ctx.moveTo(

particles[a].x,

particles[a].y

);

ctx.lineTo(

particles[b].x,

particles[b].y

);

ctx.stroke();

}

}

}

}

function animate(){

ctx.clearRect(0,0,w,h);

particles.forEach(p=>{

p.update();

p.draw();

});

connect();

requestAnimationFrame(animate);

}

animate();

}

//======================================
// VISUALIZAR SENHA
//======================================

const password =
document.getElementById("password");

const togglePassword =
document.getElementById("togglePassword");

if(password && togglePassword){

togglePassword.addEventListener("click",()=>{

const icon =
togglePassword.querySelector("i");

if(password.type==="password"){

password.type="text";

icon.classList.remove("fa-eye");

icon.classList.add("fa-eye-slash");

}else{

password.type="password";

icon.classList.remove("fa-eye-slash");

icon.classList.add("fa-eye");

}

});

}

//======================================
// MENU MOBILE
//======================================

const menuToggle =
document.getElementById("menuToggle");

const sidebar =
document.querySelector(".sidebar");

const overlay =
document.getElementById("overlay");

if(menuToggle){

menuToggle.addEventListener("click",()=>{

sidebar.classList.toggle("active");

overlay.classList.toggle("active");

});

}

if(overlay){

overlay.addEventListener("click",()=>{

sidebar.classList.remove("active");

overlay.classList.remove("active");

});

}

//==============================
// SISTEMA DE NOTIFICAÇÕES
//==============================


document.addEventListener("DOMContentLoaded",()=>{


const btn =
document.getElementById("notificationBtn");


const panel =
document.getElementById("notificationPanel");


const list =
document.getElementById("notificationList");


const count =
document.getElementById("notificationCount");


const clear =
document.getElementById("clearNotifications");



let notifications =
JSON.parse(
localStorage.getItem("notifications")
)
|| [];




function renderNotifications(){


list.innerHTML="";



count.innerText =
notifications.length;



if(notifications.length===0){


list.innerHTML=`

<p>
Nenhuma notificação.
</p>

`;


return;

}



notifications.forEach(note=>{


list.innerHTML += `

<div class="notification-item">

${note}

</div>

`;

});


}




btn.onclick=()=>{


panel.classList.toggle("active");


};




clear.onclick=()=>{


notifications=[];


localStorage.setItem(

"notifications",

JSON.stringify(notifications)

);


renderNotifications();


};




renderNotifications();



});