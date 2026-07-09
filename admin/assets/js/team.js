document.addEventListener("DOMContentLoaded",()=>{


//==============================
// ELEMENTOS
//==============================


const list =
document.getElementById("teamList");


const modal =
document.getElementById("teamModal");


const newBtn =
document.getElementById("newMemberBtn");


const closeBtn =
document.getElementById("closeTeamModal");


const saveBtn =
document.getElementById("saveMember");



const nameInput =
document.getElementById("memberName");


const roleInput =
document.getElementById("memberRole");


const departmentInput =
document.getElementById("memberDepartment");


const statusInput =
document.getElementById("memberStatus");



//==============================
// BANCO
//==============================


let team =
JSON.parse(
localStorage.getItem("team")
) || [];



let editIndex = null;





//==============================
// ABRIR NOVO
//==============================


newBtn.addEventListener("click",()=>{


editIndex = null;


document.querySelector(
"#teamModal h2"
).innerText =
"Novo Membro";


clearForm();


modal.classList.add("active");


});






//==============================
// FECHAR
//==============================


closeBtn.addEventListener("click",()=>{


modal.classList.remove("active");


});







//==============================
// SALVAR
//==============================


saveBtn.addEventListener("click",()=>{


const member = {


name:
nameInput.value.trim(),


role:
roleInput.value.trim(),


department:
departmentInput.value.trim(),


status:
statusInput.value


};




if(
!member.name ||
!member.role ||
!member.department
){


alert(
"Preencha todos os campos."
);


return;

}




if(editIndex === null){


team.push(member);


}

else{


team[editIndex] = member;


}




saveTeam();



render();



modal.classList.remove("active");



clearForm();



});






//==============================
// RENDER
//==============================


function render(){


list.innerHTML="";



team.forEach((member,index)=>{


list.innerHTML += `


<tr>


<td>

${member.name}

</td>



<td>

${member.role}

</td>



<td>

${member.department}

</td>



<td>

<span class="status active">

${member.status}

</span>

</td>



<td>

<button 
class="edit-member"
data-index="${index}">

<i class="fa-solid fa-pen"></i>

Editar

</button>


<button 
class="delete-member"
data-index="${index}">

<i class="fa-solid fa-trash"></i>

Excluir

</button>

</td>


</tr>


`;



});


}






//==============================
// BOTÕES DA TABELA
//==============================


document.addEventListener("click",(e)=>{



// EDITAR


const edit =
e.target.closest(".edit-member");


if(edit){


editIndex =
Number(edit.dataset.index);



const member =
team[editIndex];



nameInput.value =
member.name;


roleInput.value =
member.role;


departmentInput.value =
member.department;


statusInput.value =
member.status;



document.querySelector(
"#teamModal h2"
).innerText =
"Editar Membro";



modal.classList.add("active");


}




// EXCLUIR


const del =
e.target.closest(".delete-member");



if(del){



const index =
Number(del.dataset.index);



const confirmDelete =
confirm(
"Excluir este membro?"
);



if(!confirmDelete){

return;

}



team.splice(
index,
1
);



saveTeam();



render();



}



});






//==============================
// FUNÇÕES
//==============================


function saveTeam(){


localStorage.setItem(

"team",

JSON.stringify(team)

);


}



function clearForm(){


nameInput.value="";


roleInput.value="";


departmentInput.value="";


statusInput.value="Ativo";


}




// INICIAR


render();



});