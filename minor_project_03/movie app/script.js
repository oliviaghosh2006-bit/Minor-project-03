// ===============================
// OMDb API Key
// ===============================

const apiKey = "c7671978";

// ===============================
// DOM Elements
// ===============================

const movieInput = document.getElementById("movieInput");
const searchBtn = document.getElementById("searchBtn");

const loader = document.getElementById("loader");
const error = document.getElementById("error");
const movieCard = document.getElementById("movieCard");

const poster = document.getElementById("poster");
const title = document.getElementById("title");
const rating = document.getElementById("rating");
const released = document.getElementById("released");
const genre = document.getElementById("genre");
const runtime = document.getElementById("runtime");
const director = document.getElementById("director");
const actors = document.getElementById("actors");
const language = document.getElementById("language");
const plot = document.getElementById("plot");

// ===============================
// Event Listeners
// ===============================

searchBtn.addEventListener("click", searchMovie);

movieInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        searchMovie();

    }

});

// ===============================
// Search Movie
// ===============================

async function searchMovie() {

    const movie = movieInput.value.trim();

    error.textContent = "";
    movieCard.style.display = "none";

    if (movie === "") {

        error.textContent = "Please enter a movie name.";

        return;

    }

    loader.style.display = "block";

    try {

        const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(movie)}`;

        const response = await fetch(url);

        const data = await response.json();

        if (data.Response === "False") {

            throw new Error(data.Error);

        }

        // ES6 Destructuring

        const {

            Title,
            Poster,
            imdbRating,
            Released,
            Genre,
            Runtime,
            Director,
            Actors,
            Language,
            Plot

        } = data;

        // Poster

        if (Poster === "N/A") {

            poster.src = "https://via.placeholder.com/220x330?text=No+Poster";

        }

        else {

            poster.src = Poster;

        }

        // Display Movie Details

        title.textContent = Title;

        rating.textContent = imdbRating;

        released.textContent = Released;

        genre.textContent = Genre;

        runtime.textContent = Runtime;

        director.textContent = Director;

        actors.textContent = Actors;

        language.textContent = Language;

        plot.textContent = Plot;

        movieCard.style.display = "block";

    }

    catch (err) {

        error.textContent = err.message;

    }

    finally {

        loader.style.display = "none";

    }

}