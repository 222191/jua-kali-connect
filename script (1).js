

console.log(
"Jua Kali Connect Loaded"
);




const buttons =
document.querySelectorAll(
".btn-primary"
);

buttons.forEach(
(button)=>{

button.addEventListener(
"mouseenter",

()=>{

button.style.transform=
"scale(1.04)";

}

);

button.addEventListener(
"mouseleave",

()=>{

button.style.transform=
"scale(1)";

}

);

}

);




const forms =
document.querySelectorAll(
"form"
);

forms.forEach(
(form)=>{

form.addEventListener(
"submit",

function(e){

e.preventDefault();

alert(
"Submitted successfully!"
);

}

);

}

);