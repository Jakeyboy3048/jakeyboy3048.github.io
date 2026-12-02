
const games = [
    {
    name: "FNAF",
    category: "Horror",
    colour: "#cadf0d",
    icon: "😨",
    url: "https://play.1gdata.com/ursfa9sn/index.html"
   },
   {
    name: "FNAF 2",
    category: "Horror",
    colour: "#cadf0d",
    icon: "😨",
    url: "https://fnaf-2.io/fnaf-2.embed"
   },
   {
    name: "FNAF 3",
    category: "Horror",
    colour: "#cadf0d",
    icon: "😨",
    url: "https://fnaffree.io/embed/five-nights-at-freddy-s-3?pub_id=&preroll=0"
   },
   {
    name: "FNAF 4",
    category: "Horror",
    colour: "#cadf0d",
    icon: "😨",
    url: "https://fnaffree.io/embed/five-nights-at-freddy-s-4?pub_id=&preroll=0"
   },
    {
    name: "FNAF 5 - Sister Location",
    category: "Horror",
    colour: "#cadf0d",
    icon: "😨",
    url: "https://fnaffree.io/embed/fnaf-5-sister-location?pub_id=&preroll=0"
   },
   {
    name: "FNAF Ultimate Custom Night",
    category: "Horror",
    colour: "#cadf0d",
    icon: "😨",
    url: "https://fnaffree.io/embed/fnaf-ultimate-custom-night?pub_id=&preroll=0"
   },
    {
        name: "Traffic Escape",
        category: "Puzzle",
        icon: "🏎️",
        colour: "#3498db",
        url: "https://mentogames.com/embed/traffic-escape"
    },
    {
        name: "Canyon Glide",
        category: "Adventure",
        icon: "🔥",
        colour: "#e4b416",
        url: "https://mentogames.com/embed/canyon-glide"
    },
    {
        name: "Robot Clicker",
        category: "Clicker",
        icon: "🤖",
        colour: "#7e878d",
        url: "https://playkovo.com/embed/robot-clicker"
    },
    {
        name: "Cube Twist",
        category: "Puzzle",
        icon: "🧊",
        colour: "#ad0707",
        url: "https://playkovo.com/embed/cube-twist"
    },
    {
        name: "Iron Crypt 3D",
        category: "Action",
        icon: "🔫",
        colour: "#632e03",
        url: "https://playkovo.com/embed/iron-crypt-3d"
    },
    {
        name: "Bridge Horror House",
        category: "Horror",
        icon: "👻",
        colour: "#000000",
        url: "https://playkovo.com/embed/bridge-horror-house"
    },
    {
        name: "Frontline",
        category: "strategy",
        icon: "💣",
        colour: "#3b9417",
        url: "https://playkovo.com/embed/frontline"
    },
   {
        name: "Bladespin",
        category: "Puzzle",
        icon: "🗡️",
        colour: "#dfbf0a",
        url: "https://mentogames.com/embed/bladespin"
    },
   {
    name: "HyperVox",
    category: "Sandbox",
    icon: "🧱",
    url: "https://capercube.com/hypervox/"
   },
   
   {
    name: "Geometry Dash",
    category: "Adventure",
    icon: "🟩",
    url: "https://geometrylitepc.net/data/html5/index.embed.html"
   },
   

];

const grid = document.getElementById("game-grid");
const search = document.getElementById("search");
const modal = document.getElementById("game-modal");
const gameTitle = document.getElementById("game-title");
const frameContainer = document.getElementById("game-frame-container");

let selectedCategory = "All";

function displayGames() {
    grid.innerHTML = "";

    const searchText = search.value.toLowerCase();

    const filteredGames = games.filter(game => {
        const matchesSearch =
            game.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            game.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    filteredGames.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";

        const image = document.createElement("div");
        image.className = "game-image";
        image.style.background = game.colour;
        image.textContent = game.icon;

        const title = document.createElement("h3");
        title.textContent = game.name;

        const category = document.createElement("p");
        category.textContent = game.category;

        card.append(image, title, category);

        card.addEventListener("click", () => openGame(game));

        grid.appendChild(card);
    });
}

function openGame(game) {
    modal.style.display = "block";
    gameTitle.textContent = game.name;
    frameContainer.innerHTML = "";

    if (game.url) {
        const iframe = document.createElement("iframe");

        iframe.src = game.url;
        iframe.title = game.name;
        iframe.width = "100%";
        iframe.height = "600";
        iframe.style.border = "0";
        iframe.allow = "fullscreen; autoplay; gyroscope; accelerometer";
        iframe.allowFullscreen = true;
        iframe.loading = "eager";

        frameContainer.appendChild(iframe);
    } else {
        const message = document.createElement("p");
        message.textContent = "Game coming soon!";
        frameContainer.appendChild(message);
    }
}

document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".category.active")
            .classList.remove("active");

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        displayGames();
    });
});

search.addEventListener("input", displayGames);

document.getElementById("close-game").addEventListener("click", () => {
    modal.style.display = "none";
    frameContainer.innerHTML = "";
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.style.display = "none";
        frameContainer.innerHTML = "";
    }
});

displayGames();
document.getElementById("fullscreen-game").addEventListener("click", async () => {
    const iframe = frameContainer.querySelector("iframe");

    if (!iframe) return;

    try {
        await iframe.requestFullscreen();
    } catch (error) {
        console.error("Fullscreen failed:", error);
    }
});
