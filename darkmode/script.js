// selectionne l'element du dom donc le bouton qui paorte la btn-toggle
let btn = document.querySelector(".btn-toggle");
// console.log(btn);

btn.addEventListener("click",()=>{
    /*
        classList => permet de gerer les class on peut les ajouter, les enlevers 
        .toggle => Pemet d'ajoute et d'enlever une classe en alternance 
        C'est à dire si l'element à deja la  classe alors on supprime la classe sinon on ajoute la classe 
        
        Dans notre cas dans le css on a créer une classe .dark ou il a comme couleurs de fond noir. Par defaut la couleur de fond est blanc et on la ecris dans le selecteur body 
        Donc on va selectionner le body avec document.body puis on va faire basculer la class avec class.toggle("dark")

        En résumer => on selectionne l'element et on ajoute la class dark si elle n'est pas sur l'element body sinon on la supprime 

    */
    document.body.classList.toggle("dark");
})
