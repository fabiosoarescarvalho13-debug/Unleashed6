document.addEventListener("DOMContentLoaded",()=>{


//======================================
// ELEMENTOS
//======================================


const container =
document.getElementById("projectsContainer");


const modal =
document.getElementById("projectModal");


const openBtn =
document.getElementById("newProjectBtn");


const saveBtn =
document.getElementById("saveProject");


const closeBtn =
document.getElementById("closeModal");


const projectName =
document.getElementById("projectName");


const projectClient =
document.getElementById("projectClient");


const projectStatus =
document.getElementById("projectStatus");


// extras (caso existam no HTML)

const searchInput =
document.getElementById("searchProject");


const statusFilter =
document.getElementById("statusFilter");




//======================================
// BANCO DE DADOS
//======================================


let projects =
JSON.parse(
localStorage.getItem("allProjects")
) || [];



let clients =
JSON.parse(
localStorage.getItem("clients")
) || [];



let editIndex = null;




//======================================
// CARREGAR CLIENTES
//======================================


function loadClients(){


projectClient.innerHTML = `

<option value="">
Selecionar cliente
</option>

`;



clients.forEach((client,index)=>{


projectClient.innerHTML += `

<option value="${index}">

${client.name}

</option>

`;

});


}





//======================================
// ABRIR NOVO PROJETO
//======================================


openBtn.onclick = ()=>{


editIndex = null;


loadClients();



document.querySelector(
".modal-content h2"
).innerText =
"Novo Projeto";



clearForm();



modal.classList.add("active");


};






//======================================
// FECHAR MODAL
//======================================


closeBtn.onclick = ()=>{


modal.classList.remove("active");


};






//======================================
// SALVAR PROJETO
//======================================


saveBtn.onclick = ()=>{


const clientIndex =
projectClient.value;



if(
projectName.value.trim()==="" ||
clientIndex===""

){

alert(
"Preencha todos os campos."
);

return;

}



const client =
clients[clientIndex];



const project = {


id:
Date.now(),


name:
projectName.value.trim(),


client:
client.name,


clientId:
clientIndex,


status:
projectStatus.value,


date:
new Date().toLocaleDateString(),


progress:
0


};




// NOVO

if(editIndex === null){


projects.push(project);


addProjectToClient(
clientIndex,
project
);


}



// EDITAR

else{


projects[editIndex]=project;


}




save();



renderProjects();



modal.classList.remove("active");


clearForm();


};






//======================================
// ADICIONAR PROJETO AO CLIENTE
//======================================


function addProjectToClient(index,project){


if(!clients[index].projects){

clients[index].projects=[];

}



clients[index]
.projects
.push(project);



localStorage.setItem(

"clients",

JSON.stringify(clients)

);


}






//======================================
// RENDER PROJETOS
//======================================


function renderProjects(){


container.innerHTML="";



let list =
projects;



// pesquisa

if(searchInput){


const search =
searchInput.value.toLowerCase();



list =
list.filter(project=>

project.name
.toLowerCase()
.includes(search)

||

project.client
.toLowerCase()
.includes(search)

);


}





// filtro status

if(statusFilter &&
statusFilter.value !== "Todos"){


list =
list.filter(project=>

project.status ===
statusFilter.value

);


}




list.forEach((project,index)=>{


container.innerHTML += `


<div class="project-card">


<h2>

${project.name}

</h2>



<p>

Cliente:

${project.client}

</p>



<span class="project-status">

${project.status}

</span>



<div class="progress">

<div style="width:${project.progress}%">

</div>

</div>



<div class="project-actions">


<button

class="edit-project"

data-index="${index}">

<i class="fa-solid fa-pen"></i>

Editar

</button>



<button

class="delete-project"

data-index="${index}">

<i class="fa-solid fa-trash"></i>

Excluir

</button>



</div>



</div>


`;


});


}







//======================================
// EDITAR / EXCLUIR
//======================================


document.addEventListener(
"click",
(e)=>{


const edit =
e.target.closest(
".edit-project"
);



if(edit){


editIndex =
edit.dataset.index;



const project =
projects[editIndex];



loadClients();



projectName.value =
project.name;



const clientIndex =
clients.findIndex(

client=>

client.name ===
project.client

);



projectClient.value =
clientIndex;



projectStatus.value =
project.status;



document.querySelector(
".modal-content h2"
).innerText =
"Editar Projeto";



modal.classList.add("active");


}





const del =
e.target.closest(
".delete-project"
);



if(del){



const index =
del.dataset.index;



if(
confirm(
"Excluir este projeto?"
)

){


projects.splice(
index,
1
);



save();


renderProjects();


}



}



});







//======================================
// PESQUISA
//======================================


if(searchInput){


searchInput.addEventListener(
"input",
renderProjects
);


}



if(statusFilter){


statusFilter.addEventListener(
"change",
renderProjects
);


}







//======================================
// FUNÇÕES
//======================================


function save(){


localStorage.setItem(

"allProjects",

JSON.stringify(projects)

);


}





function clearForm(){


projectName.value="";


projectClient.value="";


projectStatus.value=
"Planejamento";


}

function loadClients(){


const clients =
JSON.parse(
localStorage.getItem("clients")
) || [];



projectClient.innerHTML = `

<option value="">
Selecionar cliente
</option>

`;



clients.forEach((client,index)=>{


projectClient.innerHTML += `

<option value="${index}">

${client.name}

</option>

`;

});


}




// inicializar

renderProjects();



});