document.addEventListener("DOMContentLoaded",()=>{


const index =
localStorage.getItem("selectedClient");


let clients =
JSON.parse(localStorage.getItem("clients"));



if(index === null || !clients){
return;
}



const client =
clients[index];



const notes =
document.getElementById("clientNotes");


const saveNotes =
document.getElementById("saveNotes");



document.getElementById("clientName").innerText =
client.name;


document.getElementById("clientCompany").innerText =
client.company;


document.getElementById("clientService").innerText =
client.service;


document.getElementById("clientStatus").innerText =
client.status;


document.getElementById("clientDate").innerText =
client.date || "09/07/2026";



// OBSERVAÇÕES

notes.value =
client.notes || "";



saveNotes.onclick=()=>{


client.notes =
notes.value;


clients[index]=client;


localStorage.setItem(
"clients",
JSON.stringify(clients)
);


alert("Observações salvas!");

};




// PROJETOS


const projectModal =
document.getElementById("projectModal");


const projectsList =
document.getElementById("projectsList");


const newProject =
document.getElementById("newProject");


const saveProject =
document.getElementById("saveProject");


const cancelProject =
document.getElementById("cancelProject");



let projects =
client.projects || [];


let editProjectIndex = null;



newProject.onclick=()=>{


editProjectIndex=null;


document.querySelector("#projectModal h2").innerText =
"Novo Projeto";


clearProjectForm();


projectModal.classList.add("active");


};



cancelProject.onclick=()=>{

projectModal.classList.remove("active");

};




saveProject.onclick=()=>{


const project={

name:
projectName.value,

category:
projectCategory.value,

date:
projectDate.value,

status:
projectStatus.value

};



if(editProjectIndex === null){

projects.push(project);

}

else{

projects[editProjectIndex]=project;

}



client.projects =
projects;


clients[index]=client;


localStorage.setItem(
"clients",
JSON.stringify(clients)
);



renderProjects();


projectModal.classList.remove("active");


clearProjectForm();


};





document.addEventListener("click",(e)=>{


const edit =
e.target.closest(".edit-project");



if(edit){


editProjectIndex =
edit.dataset.index;



const project =
projects[editProjectIndex];


projectName.value =
project.name;


projectCategory.value =
project.category;


projectDate.value =
project.date;


projectStatus.value =
project.status;



document.querySelector("#projectModal h2").innerText =
"Editar Projeto";


projectModal.classList.add("active");


}



const del =
e.target.closest(".delete-project");



if(del){


projects.splice(
del.dataset.index,
1
);


client.projects =
projects;


clients[index]=client;


localStorage.setItem(
"clients",
JSON.stringify(clients)
);


renderProjects();


}



});





function renderProjects(){


projectsList.innerHTML="";


projects.forEach((project,index)=>{


let progress="30";


if(project.status==="Em andamento")
progress="60";


if(project.status==="Finalizado")
progress="100";



projectsList.innerHTML += `

<div class="project-card">

<h3>${project.name}</h3>

<p>${project.category}</p>

<p>${project.status}</p>


<div class="progress">

<span style="width:${progress}%"></span>

</div>


<button class="edit-project"
data-index="${index}">

Editar

</button>


<button class="delete-project"
data-index="${index}">

Excluir

</button>


</div>

`;

});


}





function clearProjectForm(){


projectName.value="";

projectCategory.value="";

projectDate.value="";

projectStatus.value="Planejamento";


}



renderProjects();


});

//==============================
// ARQUIVOS
//==============================


const fileUpload =
document.getElementById("fileUpload");


const filesList =
document.getElementById("filesList");



let files =
client.files || [];




fileUpload.addEventListener("change",()=>{


const file =
fileUpload.files[0];



if(!file)return;



const newFile={


name:file.name,


type:file.type,


date:
new Date().toLocaleDateString()


};



files.push(newFile);



client.files =
files;



clients[index]=client;



localStorage.setItem(

"clients",

JSON.stringify(clients)

);



renderFiles();


});





function renderFiles(){


filesList.innerHTML="";



files.forEach((file,i)=>{


filesList.innerHTML += `


<div class="file-card">


<div>

<h3>

<i class="fa-solid fa-file"></i>

${file.name}

</h3>


<p>

${file.date}

</p>


</div>



<div class="file-actions">


<button 
class="delete-file"
data-index="${i}">

Excluir

</button>


</div>


</div>


`;


});


}




renderFiles();