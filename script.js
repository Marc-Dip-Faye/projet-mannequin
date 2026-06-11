const inscription = document.querySelector(".container");
const index = document.querySelector(".container-index");
const informationPerso = document.querySelector(".container2");

// index.style.display = "none";
informationPerso.style.display ="none"
inscription.style.display = "none";

let connexion = document.querySelector(".connexion-index");
connexion.addEventListener("click", function(){
    index.style.display = "none";
    inscription.style.display = "flex";
    informationPerso.style.display = "none"
})
let infoPerso = document.querySelector(".inscription-index");
infoPerso.addEventListener("click", function(){
    index.style.display = "none";
    inscription.style.display = "none";
    informationPerso.style.display = "flex"
})

let inscrire = document.querySelector(".inscrire");
inscrire.addEventListener('click', function(){
    index.style.display = "none";
    inscription.style.display = "none";
    informationPerso.style.display = "flex";
})




/* recupération et stockage */
fetch("users.json")
  .then(res => res.json())
  .then(data => {
      users = data;
      isLoaded = true;
})

function register() {
    let mail = document.getElementById("mail").value;
    let motdepass = document.getElementById("motdepass").value;

    users.push({ mail, motdepass });

    alert("Compte créé !");
}

function login() {
    if (!isLoaded) return alert("Chargement...");

    let mail = document.getElementById("champp").value;
    let motdepass = document.getElementById("champ2").value;

    let userFound = users.find(u =>
        u.mail === mail && u.motdepass === motdepass
    );

    if (userFound){
        alert("Connexion réussie !");
        index.style.display = "block";
        inscription.style.display = "none";
        informationPerso.style.display = "none"
        document.querySelector(".contain-connexion-index").style.display = "none";
    }
    else alert("Email ou mot de passe incorrect");
}




























// rafétale
