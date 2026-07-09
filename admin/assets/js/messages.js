document.addEventListener("DOMContentLoaded",()=>{


const container =
document.getElementById("messagesContainer");


const modal =
document.getElementById("messageModal");


const open =
document.getElementById("newMessageBtn");


const close =
document.getElementById("closeMessage");


const save =
document.getElementById("saveMessage");



const sender =
document.getElementById("sender");


const subject =
document.getElementById("subject");


const text =
document.getElementById("messageText");



const search =
document.getElementById("searchMessage");



let messages =
JSON.parse(
localStorage.getItem("messages")
) || [];





open.onclick=()=>{


clear();


modal.classList.add("active");


};




close.onclick=()=>{


modal.classList.remove("active");


};






save.onclick=()=>{


const message={


sender:sender.value,


subject:subject.value,


text:text.value,


read:false,


date:new Date().toLocaleDateString()


};




if(
!message.sender ||
!message.subject ||
!message.text
){

alert("Preencha todos os campos.");

return;

}



messages.push(message);



saveData();


render();



modal.classList.remove("active");


};







function render(){


container.innerHTML="";



messages.forEach((msg,index)=>{


container.innerHTML+=`


<div class="message-card ${msg.read ? "read" : "unread"}">


<h3>

${msg.subject}

</h3>


<p>

De: ${msg.sender}

</p>


<p>

${msg.text}

</p>


<small>

${msg.date}

</small>



<div class="message-actions">


<button 
class="read-btn"
data-index="${index}">

${msg.read ? "Lida ✓" : "Marcar lida"}

</button>


<button
class="delete-message"
data-index="${index}">

Excluir

</button>



</div>


</div>


`;



});



}





document.addEventListener("click",(e)=>{


const read =
e.target.closest(".read-btn");


if(read){


const index =
read.dataset.index;


messages[index].read = true;



saveData();


render();


}





const del =
e.target.closest(".delete-message");


if(del){


messages.splice(
del.dataset.index,
1
);



saveData();


render();


}


});






search.addEventListener("input",()=>{


const value =
search.value.toLowerCase();



document.querySelectorAll(
".message-card"
)
.forEach(card=>{


card.style.display =
card.innerText
.toLowerCase()
.includes(value)
?
"block"
:
"none";


});


});





function saveData(){


localStorage.setItem(

"messages",

JSON.stringify(messages)

);


}




function clear(){


sender.value="";

subject.value="";

text.value="";


}




render();



});