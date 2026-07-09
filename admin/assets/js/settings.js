document.addEventListener("DOMContentLoaded",()=>{


const name =
document.getElementById("adminName");


const email =
document.getElementById("adminEmail");


const password =
document.getElementById("adminPassword");


const theme =
document.getElementById("theme");


const save =
document.getElementById("saveSettings");


// VISUALIZAR SENHA

const togglePassword =
document.getElementById("togglePassword");



let settings =
JSON.parse(
localStorage.getItem("settings")
) || {};



name.value =
settings.name || "";


email.value =
settings.email || "";


theme.value =
settings.theme || "dark";



// CARREGAR SENHA SALVA

password.value =
settings.password || "";




// MOSTRAR / OCULTAR SENHA

if(togglePassword){


togglePassword.onclick=()=>{


if(password.type === "password"){


password.type="text";


togglePassword.classList.remove(
"fa-eye"
);


togglePassword.classList.add(
"fa-eye-slash"
);


}

else{


password.type="password";


togglePassword.classList.remove(
"fa-eye-slash"
);


togglePassword.classList.add(
"fa-eye"
);


}


};


}





// SALVAR CONFIGURAÇÕES


save.onclick=()=>{


const data={


name:name.value,


email:email.value,


password:password.value,


theme:theme.value


};



localStorage.setItem(

"settings",

JSON.stringify(data)

);



alert(
"Configurações salvas!"
);



};






// TEMA


theme.onchange=()=>{


if(theme.value==="light"){


document.body.classList.add("light");


}

else{


document.body.classList.remove("light");


}


};



});