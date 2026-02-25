// pour afficher dans la console on utilise console.log
console.log("lien réussi");
// alert() permet fait apparaitre un pop up 
// alert("lien réussi");
// VARIBALE 

/*
    variable ca permet de stocker des informations comme du texte, un boolean , un nombre etc 
    Il faut savoir qu'on peut changer la valeur d'une variable c'est a dire la reaffecter une valeur à la variable 
    par exemple si nom = "Tatiana"
    nom = "Alex"
    namePerson => camelCase
*/

// Declarer la variable sans initialiser en claire sans donner de valeur de départ
let nom;
// initialiser, affecter une valeur 
nom = "Tatiana"; // Type de la variable est une chaine de caractere donc String 
// console.log(nom);
// declarer une variable et lui affecter une valeur (initialiser)
let age = 29; // type number 
// console.log(age);
console.log("nom : " + nom + " Age : " + age);
// ${nom} => recupere la valeur de la variable pour l'afficher 
console.log(`nom : ${nom} et l'age ${age}`);
let verite = true; // valeur boolean affiche true ou false 
// console.log(verite);

// CONSTANTE  
/* Quand on declare une constante sont nom est en majuscule 
On ne peut pas reafecter une nouvelle valeur a une constante SAUF POUR UN OBJET
quand je dit réaffecter c'est a dire changer la valeur existante
 
const VILLE = "paris"
INTERDIT
VILLE = "nice"
*/
const VILLE = "Paris";

// TYPE FLOAT - nombre à virgule
let prix  = 3.99;  // type float => nombre a virgule  
// console.log(prix);
// EN PLUS TYPE NaN => NOT A NUMBER 
// typeof => savoir le type d'une varible 
console.log(typeof(prix));

// OPERATEUR + - modulo *

let a = 8;
let b = 6;
//% => modulo renvoie le reste d'une division euclidienne 
let moduloAB = a%b;
console.log(moduloAB);
let addition = a+b;
let multiplication = a*b;
let division = a / b;
// condition / boucle 
// PSEUDO CODE 
/* 
    si a est strictement  > b alors
        affiche("a est strictement  est le plus grand ")
    sinon : 
        affiche("b est strictement plus grand ")

*/
// if => comparer plusieurs element 
if(a > b){
    console.log("a est strictement plus grand ");
}
else{
    console.log("b est strictement plus grand");
}

// OPERATEUR LOGIQUE 
let agePersonne = 18;
let sexePersonne = "homme";

// && => ET -  POUR QUE SE SOIT VRAI IL FAUT QUE LES 2 CONDITIONS SOIT VRAI 
if(agePersonne === 18 && sexePersonne==="homme"){
    console.log("Tu es un homme qui à 18 ans  ");
}
else{
    console.log("Tu n'est pas un homme de 18 ans ");
}

// OU || POUR QUE SE SOIT VRAI IL FAUT QUE 1 CONDITION AU MINIMUM SOIT VRAI 

if(agePersonne === 17 || agePersonne >= 18){
    console.log("Tu as 17 ans ou plus ");
    
}else{
    console.log("Tu a moins de 17 ans ");
    
}

let estAdmin = false;
// ! devant une variable ca inverse sa valeur ici par exemple estAdmin est false donc on dit si admin est false alors on affiche Tu 'n'est pas un admin
// s'il avait pas ! evant la variable estAdmin aurait pour valeur true
if(!estAdmin){
    console.log("Tu 'n'est pas un admin "); 
}else{
    console.log("Tu es un admin ");
    
}

/* != =>  Il considere que les 2 valeurs sont identique car il convertie la chaine de caractere en nb 

!== => est strictement différent => Il considere que les 2 valeurs sont différent car ce n'est pas le meme type que l'on compare car le premier et un number et le second une chaine de caractere (string)
*/
if(25 !== "25"){
    console.log("Différents");
    
}else{
    console.log("Egale");
    
}

/* == => comparer la valeur et convertit automatiquement le type  ce qui fait que ici c'est egale

===  Comparer le type et la valeur 
    Pour que ca affiche egale il faut que se soit le meme type et la meme valeur 
    Ici ca affichera dans la console différent

*/

if(42 === "42"){
console.log("egale");
    
}else{
    console.log("différent");
    
}

// TABLEAU
/* Un tableau c'est une liste  d'élement qui sont ranger selon un ordre que tu defini lors de l'initilisation (quand tu declare le tableau)
 J'ai declarer un tableau fruits contenant une pomme et une banane
    Le premier index est O . Il sagit de l'élement pomme
 */

let fruits = ["Pomme","Banane"];
console.log(fruits);
// console.log(fruits[0]);

// AJOUTE UN ELEMENT A LA FIN DU TABLEAU 
fruits.push("framboise");
// console.log(fruits);
// Modifier la valeur d'un element qui est a l'index 0 
fruits[0] = "Poires";
console.log(fruits);

// Ajouter un element du tableau a la 1er position donc a l'index 0 
fruits.unshift("fraise");
console.log(fruits);

// Supprimer le 1 element du tableau donc celui a l'index 0 
fruits.shift();
console.table(fruits);

// POUR SUPPRIMER LE DERNIER ELEMENT DU TABLEAU ON UTILISE pop()
fruits.pop();
console.table(fruits);

fruits.push("Framboise","Pomme","Fraise");
console.table(fruits);
/* Supprimer un element du tableau ou plusieurs 
    splice(index_de_depart,nombre_element_supprimer)

*/
// fruits.splice(1,2);
// console.table(fruits);

// indexof => permet de connaitre l'index d'un element du tableau par rapport a sa valeur
// console.table(fruits.indexOf("framboise"));
/* Splice ca permet de supprimer des element a partir de l'index defini et d'apres le nombre d'element choisit 
    splice(indexDepart,nbElementAsupprimer)
*/
fruits.splice(2,1);
// console.table(fruits);

// length => permet de connaitre la taille d'un tableau d'une chaine de caracte 
// console.log(fruits.length);

// let tableauxImbrique = [
//     ["netflix",
//         ["Fuller House","Stranger Things"]
//     ],
//     ["disney plus ",
//         ["The marvel", "wandavision"]
//     ]
// ]
// console.table(tableauxImbrique[0])
// console.table(tableauxImbrique[0][1])
// console.table(tableauxImbrique[0][1][0])

// includes permet de recherche un element, une valeur dans le tableau si c'est  present cela renvoie true sinon false 
// console.log(fruits.includes("Pomme"));

let courses = ["pâte","frite","cordon bleu","saucisse"];
/* concat() permet de concatener deux tableau 
    declareUneVariable = nom1tableau.concat(nom2emeTableaux)

    Resulta on a un nouveau tableau ou il a les 2 tableaux fusionnée 
*/
let courseFinale = courses.concat(fruits)

// La fonction filter permet à partir d'un tableau initial de créer un nouveau tableau ou il va avoir le resultat de la condition . ici tous les fruits commençant par F.

let fruitF = fruits.filter(fruit => fruit[0]==="F");
console.table(fruitF);

/* Un objet a des proprietes est des valeurs contrairemnt a un tableau ou on à des index 
prenom,age,estAdmin => propriété
Tatiana,29,true => valeurs 
*/
let utilisateurs = {
    prenom:"Tatiana",
    age:29,
    estAdmin:true
}
// Pour afficher la valeur d'une propriété d'un objet on mets nomObjet.propriete
console.log(utilisateurs.prenom);
// OU
// console.log(utilisateurs["prenom"]);

// Pour modifier la valeur d 'une propriété (ici prenom) il suffit de faire nomObjet.propriete = nouvelleValeur
utilisateurs.prenom = "Tania";
console.log(utilisateurs.prenom);
// On peut fusionner des tableaux et des objets 
let plateforme = {
    series:[
        {
            nom:"Soy luna",
            nbSaison:3,
            description:"Serie parlant de roller et de mystere "
        },
        {
            nom:"Fuller house",
            nbSaison:5,
            description:"Serie familiale ou on voie 3 femmes elever des enfant. Cette serie est humoristique  "
        }
    ]
}
console.table(plateforme.series);
/*
    for => permet de parcourir un tableau index par index 
    PSEUDO CODE
    pour i allant de 0 a a taille du tableau serie; i = i+1
*/
for(let i = 0; i<plateforme.series.length;i++){
    console.log(plateforme.series[i].nom + " - " + plateforme.series[i].nbSaison + " saison " + " - " + plateforme.series[i].description)
}

// FOREACH
/*
    propre au tableau 
    permet de parcourir un tableau . C'est beaucoup plus lisible qu'un for . 
    Attention : Tu peux pas utiliser break => qui permet de stopper le code  
*/

plateforme.series.forEach(serie =>{
    console.log(`${serie.nom} nb de saison ${serie.nbSaison} description: ${serie.description}`);
    
})

/* for of 
    - permet de récupérer directement les valeurs
    - version simplifier de for 
    - utiliser pour des tableau , des chaines de caractères 
    - contrairement a foreach on peut utilsier beak 
    for (let nomVariable of tableau )
*/

for(let serie of plateforme.series){
    // console.log(`${serie.nom} - ${serie.description}`);
    
}

/*
    for in
    ON L'UTILISE SUR DES OBJET PAS SUR UN TABLEAU 
    Parcours les propriétés de l'objet 

*/

for(let index in plateforme.series){
    // console.log(plateforme.series[index].nom + " - " + plateforme.series[index].nbSaison + " saisons");
}

/* MAP
    transforme chaque element du tableau 
    parcours le tableau, et retourne un nouveau tableau transforme c'est à dire que ici le nouveau tableau doubles aura 
    [2,4,6] car  il va parcourir le tableau prendre le premier element faire *2 et l'ajoute et ainsi de suite sur chaque element du tableau 

    En claire il parcours le premier index recupere la valeur fait *2 puis ajoute au nouveau tableau sont resultat et fait pareil pour chaque elements du tableau 
*/
let nb = [1,2,3];
let doubles = nb.map(n => n * 2);
// console.table(doubles);
/*
    while
    execute une action tant que la conditions 
    est vrai 
    a chaque tour la condition est verifier 
    il ne faut pas oublier d'incrementer une variable comme i pour que un moment la condition devienne et que tu ne fait pas de boucle infini 
*/
// let i = 0;
// while (i < plateforme.series.length) {
//     console.log(plateforme.series[i].nom + " - " + plateforme.series[i].nbSaison + " saison");
//     i++;
// }

/*
    DO WHILE
    C'est comme le While on boucle tant que  la condition est vrai . 
    Par contre on EST OBLIGER DE RENTRER AU MOINS UNE FOIS dans la boucle 
*/
let  j = 0;
do{
    console.log(plateforme.series[j].nom + " - " + plateforme.series[j].nbSaison + " saisons");
    j++;
} while(j < plateforme.series.length)

/*
    Switch 
    C'est une structure qui permet de tester une variable par rapport a une liste de valeur que l'on donne . 
    On l'utilise surtout quand on va avoir plusieurs imbrication de if else . C'est plus lisible d'utiliser switch 

    default =>Quand la variable ne correspond a aucune valeur des case alors on rentre dans default pour afficher le message 

    lookup table alternative a switch 
*/

let nomSerie = "Soy luna";
switch(nomSerie){
    case "Soy luna":
        console.log("C'est une série pour ados diffusé sur disney channel !") 
        break;
    case "Fuller House":
        console.log("C'est une série familiale !");
        break;
    default:
        console.log("Série inconnue");

}

/*
    Function 
    Une fonction est du code que l'on va pouvoir réutiliser . C'est à dire que l'on va pouvoir appeller plusieurs fois la meme fonction et executer le meme code sans avoir besoin de récrire le code à l'interrieur de la fonction plusieurs fois .
    
    Il faut savoir que depuis le début tu utilise des fonctions native en js  comme .concat() qui permet de concatener plusieurs tableau pour créer un nouveau tableau.  

    Ici le but est de savoir si un nombre est paire ou impaire 
    nombre => parametres de la fonction 
*/

function paireOuImpaire(nombre){
    if(nombre % 2 ===0){
        console.log("paire");
    }else{
        console.log("impaire");
        
    }
}
// fonction flecher une autre manière d'ecrire des fonction
const paireImpaire = (nombre)=>{
     if(nombre % 2 ===0){
        console.log("paire");
    }else{
        console.log("impaire");
        
    }
}
// Appeller la fonction et on place un argument qui est le nombre 4 
paireOuImpaire(4)

/*
    Selectionner les éléménts du DOM 
    DOM - document object model
    Ca represente la structure de la page HTML que JavaScript peut manipuler. 
    Les elements HTML devienne des objets que tu peux modifier . 

*/
// Selectionner un element , une balise HTML par son id 
let paragraphe = document.getElementById("paragraphe");
// console.log(paragraphe)
// pour afficher le texte du paragraphe 
// console.log(paragraphe.textContent)

// Selectionner un element par rapport a sa classe 
let para =  document.getElementsByClassName("para");
// console.log(para)

// selectionner le premier  element par rapport a sa balise (h1,p etc ...)
let liste = document.getElementsByTagName("ul")
console.log(liste);

// permet de selectionner UN element pa rapport a un element html qui peut etre sa classe, son id sa balise 
let titre = document.querySelector("h1");
console.log(titre);
// let paraClasse= document.querySelector(".para");
// let paraId = document.querySelector("#paragraphe")

// Par rapport au querySelector querySelectorAll selectionne PLUSIEURS element portant le meme nom 
// C'est a dire que si vous avez une classe paragraphe2 qui est utiliser PLUSIEURS FOIS alors ON DOIT UTILISER querySelectorAll
let paraMultiple = document.querySelectorAll(".paragraphe2")
// console.log(paraMultiple);
for(let i = 0; i<paraMultiple.length;i++){
    console.log(paraMultiple[i]);
}

/*
    addEventListener 
    Permet d'effectuer des actions  (click) et d'executer du code par rapport a cette action 
    Par exemple une personne clique sur un bouton et on va afficher un texte etc. 

    Il existe plusieurs action:
    click => click de la souris 
    dbclick => double clique 
    mouseover => quand on passe la souris dessus 
    mouseout => quand la souris sort 
    keydown => quand on appuye sur une touche 
    keyup => quand on relache une touche 
    submit => quand on envoie un formulaire 
    input => modification d'un champs 
*/
// Pour selectionner l'element du dom
let btn = document.querySelector(".btn");
// nomVariable.addEventListener("action",nomFonction)

// function changeCouleur(){
//      console.log("btn")
// }

// btn.addEventListener("click",changeCouleur)
// quand on clique sur le bouton on change ca couleur 
btn.addEventListener("click",()=>{
    btn.style.backgroundColor="#ffeeee";
    btn.style.borderColor="#ffeeee";
})
// quand on appuye sur une touche ca affiche la touche dans la console 
let touche = document.querySelector(".touche");
touche.addEventListener("keydown",(e) =>{
    
     console.log(` touche presser ${e.key}`);
})

// quand on a la souis au dessus de l'element cela change de couleur

let box = document.querySelector(".box");
  box.addEventListener("mouseover", () => {
    box.style.backgroundColor = "purple";
});

// pour remettre la couleur de fond en rose quand on enleve la souris du carre 
box.addEventListener("mouseout",()=>{
    box.style.backgroundColor="pink";
})














