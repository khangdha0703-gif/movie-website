// https://api.themoviedb.org/3/movie/popular?api_key=30656d96df9615044e41692c25d8638d&language=vi-VN&page=1
// Check who logged in and display their name
window.onload = function() {
    const currentUser = localStorage.getItem("loggedInUser");
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }
    document.getElementById("welcomeUser").textContent = currentUser;

    loadMovie()
};

function watchMovie(title) {
    alert("Now playing preview for: " + title + " 🍿");
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}

function loadMovie() {
    fetch("https://api.themoviedb.org/3/movie/popular?api_key=30656d96df9615044e41692c25d8638d&language=vi-VN&page=1")
    .then (res => res.json())
    .then (res => {
        let movieList = document.getElementById("movie-list")
        let body = ``
        let results = res.results
        console.log(results)
        results.forEach(m => {
            body+= `
                <div class="movie-card">
                    <div class="poster">
                        <img src="https://image.tmdb.org/t/p/w500${m.poster_path}"/>
                    </div>
                    <div class="movie-info">
                        <div class="movie-title">${m.original_title}</div>
                        <div class="movie-genre">${m.release_date}</div>
                        <button class="btn-watch" onclick="watchTrailer(${m.id})">▶ Watch Trailer</button>
                    </div>
                </div>
            `
        })

        movieList.innerHTML = body
    })
    .catch (e => console.log(e.message))
}

async function watchTrailer(movieId) {
    try {
        const url = `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=30656d96df9615044e41692c25d8638d&language=vi-VN`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Cannot get trailer");
        }

        const data = await response.json();

        const trailer = data.results.find(video =>
            video.site === "YouTube" &&
            video.type === "Trailer"
        );

        if (trailer) {
            const youtubeUrl = `https://www.youtube.com/watch?v=${trailer.key}`;

            window.open(youtubeUrl, "_blank");
        } else {
            alert("Not found trailer!");
        }

    } catch (error) {
        console.log(error);
    }
}   