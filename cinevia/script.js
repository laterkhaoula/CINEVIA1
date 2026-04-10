const films = [
    {
        id: 1,
        titre: "Mean Girls",
        categorie: "comiq",
        description: "Une comédie lycéenne drôle et pleine de rivalités.",
        image: "banat.jpg"
    },
    {
        id: 2,
        titre: "Home Alone",
        categorie: "comiq",
        description: "Un enfant malin protège sa maison contre des voleurs.",
        image: "cckktt.webp"
    },
    {
        id: 3,
        titre: "Mask",
        categorie: "comiq",
        description: "Une comédie culte avec un personnage complètement fou.",
        image: "CJgDEMcEOgUxLjEuOA==.webp"
    },
    {
        id: 4,
        titre: "YesMan",
        categorie: "comiq",
        description: "Une aventure comique entre deux amis très différents.",
        image: "images.webp"
    },
    {
        id: 5,
        titre: "Rush Hour",
        categorie: "comiq",
        description: "Une comédie hilarante entre amis au lycée.",
        image: "OIP.webp"
    },
    {
        id: 6,
        titre: "White Chicks",
        categorie: "comiq",
        description: "Deux agents infiltrés dans une mission très drôle.",
        image: "rjel.jpg"
    },
    {
        id: 7,
        titre: "John Wick",
        categorie: "Action",
        description: "Un ancien tueur reprend du service pour se venger.",
        image: "action3.webp"
    },
    {
        id: 8,
        titre: "Mad Max",
        categorie: "Action",
        description: "Courses, vitesse et action sans arrêt.",
        image: "actio.webp"
    },
    {
        id: 9,
        titre: "Live Die Repeat ",
        categorie: "Action",
        description: "Une mission dangereuse et pleine de suspense.",
        image: "action.webp"
    },
    {
        id: 10,
        titre: "Smile",
        categorie: "Horror",
        description: "Une présence mystérieuse poursuit ses victimes.",
        image: "smile-2022.jpg"
    },
    {
        id: 11,
        titre: "Scream",
        categorie: "Horror",
        description: "Un tueur masqué terrorise une ville entière.",
        image: "screm.webp"
    },
    {
        id: 12,
        titre: "Halloween",
        categorie: "Horror",
        description: "Une famille confrontée à des forces maléfiques.",
        image: "halo.webp"
    }
];

let favoris = [];

const moviesContainer = document.getElementById("movies-container");
const favorisContainer = document.getElementById("favoris-container");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const modalContainer = document.getElementById("modal-container");
const exploreBtn = document.getElementById("explore-btn");

function afficherFilms(liste) {
    moviesContainer.innerHTML = "";

    liste.forEach(film => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${film.image}" alt="${film.titre}">
            <h3>${film.titre}</h3>
            <p>${film.categorie}</p>

            <button onclick="voirDetails(${film.id})">
                Voir détails
            </button>

            <button onclick="toggleFavori(${film.id})">
                ${favoris.includes(film.id) ? "❤️ Retirer" : "🤍 Favori"}
            </button>
        `;

        moviesContainer.appendChild(card);
    });
}

function voirDetails(id) {
    const film = films.find(f => f.id === id);

    modalContainer.innerHTML = `
        <div class="modal">
            <div class="modal-content">
                <span class="close-btn" onclick="fermerModal()">&times;</span>
                <img src="${film.image}" alt="${film.titre}" width="200">
                <h2>${film.titre}</h2>
                <p><strong>Catégorie :</strong> ${film.categorie}</p>
                <p>${film.description}</p>
                <button onclick="toggleFavori(${film.id})">
                    ${favoris.includes(id) ? "❤️ Retirer" : "🤍 Favorite"}
                </button>
            </div>
        </div>
    `;
}

function fermerModal() {
    modalContainer.innerHTML = "";
}

function toggleFavori(id) {
    if (favoris.includes(id)) {
        favoris = favoris.filter(favId => favId !== id);
    } else {
        favoris.push(id);
    }

    afficherFilms(films);
    afficherFavoris();
}

function afficherFavoris() {
    favorisContainer.innerHTML = "";

    const filmsFavoris = films.filter(film =>
        favoris.includes(film.id)
    );

    filmsFavoris.forEach(film => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${film.image}" alt="${film.titre}">
            <h3>${film.titre}</h3>
            <p>${film.categorie}</p>
              <button onclick="voirDetails(${film.id})">
                       Voir détails
              </button>
            <button onclick="toggleFavori(${film.id})">
                ❤️ Retirer
            </button>
        `;

        favorisContainer.appendChild(card);
    });
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const categorie = button.textContent;

        if (categorie === "Tous") {
            afficherFilms(films);
        } else {
            const resultat = films.filter(film =>
                film.categorie === categorie
            );

            afficherFilms(resultat);
        }
    });
});

searchInput.addEventListener("input", function () {
    const mot = this.value.toLowerCase();

    const resultat = films.filter(film =>
        film.titre.toLowerCase().startsWith(mot)
    );

    afficherFilms(resultat);
});

exploreBtn.addEventListener("click", () => {
    document.getElementById("movies-container").scrollIntoView({
        behavior: "smooth"
    });
});

afficherFilms(films);
afficherFavoris();