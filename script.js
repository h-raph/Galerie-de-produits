// Tableau de produits
const produits = [
    {
        nom: 'Laptop Pro',
        prix: 999,
        categorie: 'electronique',
        stock: 5,
        image: 'https://cdn.pixabay.com/photo/2020/10/21/18/07/laptop-5673901_1280.jpg'
    },
    {
        nom: 'T-Shirt Classic',
        prix: 29,
        categorie: 'vetements',
        stock: 0,
        image: 'https://cdn.pixabay.com/photo/2017/09/03/14/41/mock-up-2710535_1280.jpg'
    },
    {
        nom: 'JavaScript Guide',
        prix: 45,
        categorie: 'livres',
        stock: 12,
        image: 'https://cdn.pixabay.com/photo/2019/10/03/12/12/javascript-4523100_1280.jpg'
    },
    {
        nom: 'Casque Audio',
        prix: 149,
        categorie: 'electronique',
        stock: 3,
        image: 'https://cdn.pixabay.com/photo/2020/12/15/14/01/sound-5833737_1280.jpg'
    },
    {
        nom: 'Jean Denim',
        prix: 79,
        categorie: 'vetements',
        stock: 8,
        image: 'https://cdn.pixabay.com/photo/2014/08/26/21/49/jeans-428614_1280.jpg'
    },
    {
        nom: 'HTML Guide',
        prix: 20,
        categorie: 'livres',
        stock: 0,
        image: 'https://cdn.pixabay.com/photo/2016/03/27/18/54/technology-1283624_1280.jpg'
    }
];

const div = document.getElementById("galerie");

for (let i = 0; i < 6; i++){
    // ——————————————————CARTES——————————————————
    const cartes = document.createElement("div")
    cartes.classList.add("carte")
    cartes.setAttribute('id', 'carte')
    div.appendChild(cartes)

    // ————————————————CATEGORIES————————————————
    const c = produits[i].categorie
    cartes.setAttribute('data-categorie', c)

    // ——————————————————IMAGES——————————————————
    const images = document.createElement("img")
    images.setAttribute("src", produits[i].image)
    images.setAttribute("alt", "image")
    images.setAttribute("width", "400")
    images.classList.add("photos-produits")
    cartes.appendChild(images)

    // ——————————————————CONTENUS——————————————————
    const contenus = document.createElement("div")
    contenus.setAttribute("id", "carte-contenu")
    cartes.appendChild(contenus)

    // ——————————————————BADGES——————————————————
    const badges = document.createElement("span")
    console.log(badges)
    badges.classList.add("badges")
    badges.classList.add(c)
    badges.textContent = c

    // ————————————————PARAGRAPHES————————————————
    const h3 = document.createElement("h3")
    const paras = document.createElement("p")
    const prix = document.createElement("p")
    const s = produits[i].stock
    const n = produits[i].nom
    const p = produits[i].prix
    paras.setAttribute("data-stock", produits[i].stock)
    contenus.appendChild(h3)
    contenus.appendChild(paras)
    contenus.appendChild(prix)
    h3.append("Nom : " + n, " ", badges)
    prix.append(" Prix : " + p + "€")

    if (produits[i].stock > 0){
        paras.append(" En stock : " + s)
        paras.classList.add("stock-disponible")
        cartes.classList.add("en-stock")
    }
    else{
        paras.append(" Rupture de stock")
        paras.classList.add("rupture-stock")
        cartes.classList.add("rupture")
    }
}

const zone = document.getElementById("carte")
console.log(zone)
const son = new Audio("son.mp3")

zone.addEventListener("mouseenter", function() {
    son.currentTime = 0;
    son.play();
})