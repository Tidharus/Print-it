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

flecheGauche.addEventListener("click", () => {
	console.log("clic la flecheGauche");
});

flecheDroite.addEventListener("click", () => {
	console.log("clic la fleche droite");
});

/******************************************/
//POINTS BULLET SUR SLIDER

//récuperation des points bullets
const dotsContainer = document.querySelector(".dots");

// creation tour de boucle par slide
for (let turn = 0; turn < slides.length; turn++) {
	//creation de point
	const dot = document.createElement("div");

	//relié au dot de la classe css
	dot.classList.add("dot");

	//mettre le classement des dots - 0 le premier dot sera a 0
	if (turn === 0){
		dot.classList.add("dot_selection");
	}

	//mettre les dots dans le conteneur class="dots"
	dotsContainer.appendChild(dot);
}

console.log(dotsContainer);
