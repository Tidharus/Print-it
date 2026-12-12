const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]
//FLECHE GAUCHE ET DOITE 
const flecheGauche = document.querySelector(".arrow--left");
const flecheDroite = document.querySelector(".arrow--right");
// console.log(flecheGauche);
// console.log(flecheDroite);
const bannerImg = document.querySelector(".banner-img");//l'image de la banniere
//console.log(bannerImg);
const bannerText = document.querySelector("#banner p"); //le texte de la banniere
//console.log(bannerText);

//Modifier Slide avec le button

let indexActuel = 0; // carroussel slide actuel 

/******************************************/
//POINTS BULLET SUR SLIDER

//récuperation des points bullets
const dotsContainer = document.querySelector(".dots");

// creation tour de boucle par slide
for (let i = 0; i < slides.length; i++) {
	//creation de point
	const dot = document.createElement("div");

	//relié au dot de la classe css
	dot.classList.add("dot");

	//mettre le classement des dots - 0 le premier dot sera a 0
	if (i === 0){
		dot.classList.add("dot_selected");
	}

	//mettre les dots dans le conteneur class="dots"
	dotsContainer.appendChild(dot);
}
const dots = document.querySelectorAll(".dot"); //recupere tous les elements .dot

// console.log(dotsContainer);
// console.log(dots);


/********************************************************* */
//changer l'affichage
function afficherSlide() {
	
	bannerImg.src = `./assets/images/slideshow/${slides[indexActuel].image}`;

	bannerText.textContent = slides[indexActuel].tagLine;

		for (const dot of dots) {
			dot.classList.remove("dot_selected");
		}
		dots[indexActuel].classList.add("dot_selected");
}

/**AFFICHAGE DU SLIDE  */

flecheDroite.addEventListener("click", () => {
	indexActuel++;                          // slide suivante
	if (indexActuel === slides.length) {    // après la dernière (index 4, qui n'existe pas)
		indexActuel = 0;                     //  retour à la première
	}
	afficherSlide();
});

// console.log(slides.length);

flecheGauche.addEventListener("click", () => {
	indexActuel--;                          // slide précédente
	if (indexActuel < 0) {                  // avant la première (index -1, qui n'existe pas)
		indexActuel = slides.length - 1;     // passage à la dernière (index 3)
	}
	afficherSlide();
});