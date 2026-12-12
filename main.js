const header = document.querySelector("header");
const title = "Solo"
const title1 = "Porteros"

header.innerHTML = `
<h1 id="title">${title}<span>${title1}</span></h1>
<nav>
  <ul>
    <li>
      <a href="/">Home</a> 
    </li>
     <li>
      <a href="/">Guantes</a> 
    </li>
  </ul>
</nav>
`


const guantes = [
  {
    name: 'Guantes Predator Pro Strap',
    price: 109.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/333488/medianas/guantes-adidas-predator-pro-strap-negro-1.webp'
  },
   {
    name: 'Guantes Predator Pro',
    price: 79.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/291609/medianas/guantes-adidas-predator-pro-negro-1.webp'
  }, 
  {
    name: 'Guantes Attrakt Freegel SpeedBump',
    price: 89.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/395194/medianas/guantes-reusch-attrakt-freegel-speedbump-multicolor-1.webp'
  }, 
  {
    name: 'Guantes Santoloco',
    price: 79.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/238381/medianas/guantes-rinat-santoloco-negro-1.webp'
  }, 
  {
    name: 'Guantes Fangmaschine Aquagrip Hn',
    price: 149.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/269931/medianas/guantes-uhlsport-fangmaschine-aquagrip-hn-azul-oscuro-1.webp'
  }, 
  {
    name: 'Guantes Attrakt Freegel Gold X',
    price: 99.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/287231/medianas/guantes-reusch-attrakt-freegel-gold-x-multicolor-1.webp'
  }, 
  {
    name: 'Guantes Attrakt Freegel Fusion Goaliator',
    price: 129.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/330221/medianas/guantes-reusch-attrakt-freegel-fusion-goaliator-azul-1.webp'
  }, 
  {
    name: 'Guantes Predator Pro Hybrid',
    price: 139.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/291623/medianas/guantes-adidas-predator-pro-hybrid-negro-1.webp'
  }, 
  {
    name: 'Guantes Attrakt Freegel Fusion',
    price: 109.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/321428/medianas/guantes-reusch-attrakt-freegel-fusion-naranja-1.webp'
  }, 
  {
    name: 'Guantes Earhart Pro Niña',
    price: 29.99,
    stars: 4,
    reviews: 250,
    seller: 'Futbol Emotion',
    image: 'https://www.futbolemotion.com/imagesarticulos/305722/medianas/guantes-sp-futbol-earhart-pro-nino-yellow-grey-1.webp'
  },
  
 
  
];

//Recupero el main para poder utilizarlo
const main = document.querySelector("main");
//Recupero el section
const sectionProductos = document.querySelector("#productos");

// Creo una lista(ul) vacia para poder almacenar los guantes y le asigno un nombre de clase
const ul = document.createElement("ul");
ul.className = "guantes";

//Por cada uno de los elementos (guantes) del array creamos un li vacio con un nombre, un precio, una imagen...
for (const guante of guantes) {
  //Creamos un li vacio por cada uno de los guantes
  const li = document.createElement ("li");
  li.innerHTML = `
  <img src="${guante.image}" alt="${guante.name}"/>
  <h3>${guante.name}</h3>  <h3>${guante.price} €</h3>
  <h4>${guante.seller}</h4>
  
  `
//Añado los li al ul
ul.appendChild(li);
}
//Al terminar el bucle metemos el ul terminado en el main
sectionProductos.appendChild(ul);


