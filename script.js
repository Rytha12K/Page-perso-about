let nom = prompt("Comment tu t'appelles ?"); 
console.log(nom);
let salut = document.querySelector("#salut");
if (nom ==="") salut.textContent = "Bonjour inconnu !"; 
else salut.textContent = "Bonjour "+ nom +"!";
salut.textContent = "Bienvenue !";
console.log(message);
