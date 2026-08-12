let MesCitations =["« Le succès, c’est tomber sept fois et se relever huit fois. » — Proverbe japonais","« La vie est un voyage, pas une destination. » — Ralph Waldo Emerson","« Croyez en vous et vous serez invincible. » — Anonyme","« Chaque jour est une nouvelle chance de changer votre vie. » — Anonyme","« Le seul moyen de faire du bon travail est d’aimer ce que vous faites. » — Steve Jobs","« N’abandonnez jamais, car les grandes choses prennent du temps. » — Anonyme","« La réussite appartient à ceux qui travaillent dur. » — Anonyme","« Il n’est jamais trop tard pour devenir ce que vous auriez pu être. » — George Eliot"]

let resultat = document.getElementById("resultat");
resultat.textContent = MesCitations;
let bouton = document.getElementById("btn")
let color='123456789ABCDEF'
let colorbody=""
// let index = 0
bouton.addEventListener("click",function(){
       colorbody=""
for (let i = 0; i < 6; i++) {
   colorbody += color[Math.floor(Math.random()*15)] 
 }
   document.body.style.backgroundColor="#"+colorbody
    // if (index < MesCitations.length) {
    //     resultat.textContent = MesCitations[index];
    //     index++;
    // }
    let indexAleatoire = Math.floor(Math.random() * MesCitations.length);
    resultat.textContent = MesCitations[indexAleatoire];

   })




