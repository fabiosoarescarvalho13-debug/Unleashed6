/*==================================================
                CLIENTES CRUD
==================================================*/

document.addEventListener("DOMContentLoaded", () => {


const modal = document.getElementById("clientModal");
const openBtn = document.getElementById("newClientBtn");
const cancelBtn = document.getElementById("cancelModal");
const saveBtn = document.getElementById("saveClient");

const clientName =
document.getElementById("clientName");

const clientCompany =
document.getElementById("clientCompany");

const clientService =
document.getElementById("clientService");

const clientStatus =
document.getElementById("clientStatus");

const statusFilter =
document.getElementById("statusFilter");


const searchInput =
document.getElementById("searchClient");

const tbody = document.querySelector(".client-table tbody");


let editIndex = null;


let clients = JSON.parse(
    localStorage.getItem("clients")
) || [

{
name:"João Silva",
company:"Silva Tech",
service:"Website",
status:"Ativo"
},

{
name:"Maria Costa",
company:"MC Store",
service:"Branding",
status:"Em andamento"
},

{
name:"Pedro Santos",
company:"AutoCar",
service:"Sistema Web",
status:"Finalizado"
}

];


localStorage.setItem(
    "clients",
    JSON.stringify(clients)
);



/*==============================
        ABRIR MODAL
==============================*/

openBtn.addEventListener("click",()=>{

editIndex = null;

document.querySelector(".modal-content h2").innerText =
"Novo Cliente";

clearForm();

modal.classList.add("active");

});



/*==============================
        FECHAR MODAL
==============================*/

cancelBtn.addEventListener("click",()=>{

modal.classList.remove("active");

});



/*==============================
        SALVAR
==============================*/

saveBtn.addEventListener("click",()=>{


const name =
clientName.value.trim();


const company =
clientCompany.value.trim();


const service =
clientService.value.trim();


const status =
clientStatus.value;


if(searchInput){

searchInput.addEventListener("input",()=>{
renderClients();
});

}


if(statusFilter){

statusFilter.addEventListener("change",()=>{
renderClients();
});

}



if(!name || !company || !service){

alert("Preencha todos os campos.");

return;

}



const client = {

name:name,

company:company,

service:service,

status:status,

date:new Date().toISOString()

};


if(editIndex === null){

clients.push(client);

}

else{

clients[editIndex]=client;

}



localStorage.setItem(
"clients",
JSON.stringify(clients)
);



renderClients();


modal.classList.remove("active");


clearForm();


});



/*==============================
        RENDERIZAR
==============================*/

function renderClients(){


tbody.innerHTML="";


let filtered = clients;



// FILTRO STATUS

if(statusFilter.value !== "Todos"){


filtered =
filtered.filter(client =>

client.status === statusFilter.value

);


}



// PESQUISA

const search =
searchInput.value.toLowerCase();



if(search){


filtered =
filtered.filter(client =>


client.name.toLowerCase().includes(search)

||

client.company.toLowerCase().includes(search)

||

client.service.toLowerCase().includes(search)


);


}




filtered.forEach((client)=>{


const index =
clients.indexOf(client);



const row =
document.createElement("tr");



row.innerHTML = `

<td>

<a href="#" 
class="client-link"
data-index="${index}">

${client.name}

</a>

</td>

<td>${client.company}</td>

<td>${client.service}</td>

<td>

<span class="status 
${client.status.toLowerCase().replace(" ","-")}">

${client.status}

</span>

</td>


<td>


<button 
class="table-btn edit-btn"
data-index="${index}">

<i class="fa-solid fa-pen"></i>

</button>


<button 
class="table-btn delete-btn"
data-index="${index}">

<i class="fa-solid fa-trash"></i>

</button>


</td>

`;


tbody.appendChild(row);


});


}


/*==============================
        EDITAR / EXCLUIR
==============================*/

document.addEventListener("click",(e)=>{


const edit =
e.target.closest(".edit-btn");


if(edit){


editIndex =
edit.dataset.index;


const client =
clients[editIndex];


clientName.value =
client.name;


clientCompany.value =
client.company;


clientService.value =
client.service;

clientStatus.value =
client.status;


document.querySelector(".modal-content h2").innerText =
"Editar Cliente";


modal.classList.add("active");


}



const del =
e.target.closest(".delete-btn");


if(del){


const index =
del.dataset.index;


clients.splice(index,1);


localStorage.setItem(

"clients",

JSON.stringify(clients)

);


renderClients();


}



});



function clearForm(){

clientName.value="";

clientCompany.value="";

clientService.value="";

clientStatus.value="Ativo";

}



renderClients();


});

document.addEventListener("click",(e)=>{


const link =
e.target.closest(".client-link");


if(link){


localStorage.setItem(

"selectedClient",

link.dataset.index

);


window.location.href =
"client-profile.html";


}


});

// ABRIR PERFIL DO CLIENTE

document.addEventListener("click",(e)=>{


const link =
e.target.closest(".client-link");


if(!link) return;


e.preventDefault();


localStorage.setItem(
"selectedClient",
link.dataset.index
);


window.location.href =
"client-profile.html";


});

//==============================
// ATUALIZAR CARDS
//==============================

function updateClientCards(){


const clients =
JSON.parse(
localStorage.getItem("clients")
) || [];



const projects =
JSON.parse(
localStorage.getItem("allProjects")
) || [];




// CLIENTES ATIVOS

const active =
clients.filter(client =>
client.status === "Ativo"
).length;



document.getElementById(
"activeClients"
).innerText = active;




// PROJETOS

document.getElementById(
"totalProjects"
).innerText =
projects.length;





// NOVOS CLIENTES

const currentMonth =
new Date().getMonth();



const newClients =
clients.filter(client=>{


if(!client.date){

return false;

}


return new Date(client.date)
.getMonth()
=== currentMonth;


}).length;



document.getElementById(
"newClients"
).innerText =
newClients;




}



updateClientCards();