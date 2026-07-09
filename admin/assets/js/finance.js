document.addEventListener("DOMContentLoaded",()=>{


const list =
document.getElementById("financeList");


const modal =
document.getElementById("financeModal");


const open =
document.getElementById("newTransaction");


const close =
document.getElementById("closeFinance");


const save =
document.getElementById("saveFinance");



const description =
document.getElementById("financeDescription");


const value =
document.getElementById("financeValue");


const type =
document.getElementById("financeType");


const status =
document.getElementById("financeStatus");



let finances =
JSON.parse(
localStorage.getItem("finances")
)||[];



let editIndex=null;




open.onclick=()=>{


editIndex=null;


clear();


modal.classList.add("active");


};



close.onclick=()=>{


modal.classList.remove("active");


};




save.onclick=()=>{


const data={


description:
description.value,


value:
Number(value.value),


type:
type.value,


status:
status.value


};



if(!data.description || !data.value){

alert("Preencha os campos.");

return;

}



if(editIndex===null){

finances.push(data);

}

else{

finances[editIndex]=data;

}



saveData();


render();


modal.classList.remove("active");


};







function render(){


list.innerHTML="";


let income=0;

let expense=0;



finances.forEach((item,index)=>{



if(item.type==="Receita"){

income+=item.value;

}

else{

expense+=item.value;

}




list.innerHTML+=`


<tr>


<td>

${item.description}

</td>


<td>

${item.type}

</td>


<td>

R$ ${item.value}

</td>



<td>

${item.status}

</td>


<td>


<button 
class="delete-finance"
data-index="${index}">

Excluir

</button>


</td>


</tr>


`;



});



document.getElementById("income").innerText =
"R$ "+income;


document.getElementById("expense").innerText =
"R$ "+expense;


document.getElementById("balance").innerText =
"R$ "+(income-expense);



}




document.addEventListener("click",(e)=>{


const del =
e.target.closest(".delete-finance");


if(del){


finances.splice(
del.dataset.index,
1
);



saveData();


render();


}


});





function saveData(){

localStorage.setItem(
"finances",
JSON.stringify(finances)
);

}



function clear(){

description.value="";

value.value="";

type.value="Receita";

status.value="Pago";

}



render();



});