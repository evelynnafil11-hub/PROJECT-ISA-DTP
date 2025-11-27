const API_KEY = "8fa5af138d2597abcb92a0df2c91cbc8";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

// AMBIL ID FILM DARI URL
// URLSearchParams membaca parameter query dari URL (misal: ?id=550).
// Contoh: movie.html?id=550 → movieID = "550"
const urlParams = new URLSearchParams(window.location.search);
const movieID = urlParams.get("id");

// CEK JIKA ID TIDAK ADA
// Jika user membuka halaman tanpa parameter id, tampilkan alert dan hentikan proses.
if (!movieID) {
    alert("Movie ID not found!");
}

// FETCH DETAIL FILM
// Fungsi async yang mengambil data detail film dari API TMDB berdasarkan movieID.
// Data yang diambil: title, poster_path, overview, release_date, vote_average, runtime, genres.
// Hasilnya ditampilkan ke elemen HTML berdasarkan id masing-masing (movieTitle, moviePoster, dll).
async function getMovieDetail() {
    const res = await fetch(`${BASE_URL}/movie/${movieID}?api_key=${API_KEY}&language=en-US`);
    const data = await res.json();

    // Set judul film
    document.getElementById("movieTitle").innerText = data.title;
    
    // Set gambar poster film
    document.getElementById("moviePoster").src = IMG_URL + data.poster_path;
    
    // Set deskripsi/overview film
    document.getElementById("overview").innerText = data.overview;
    
    // Set tanggal rilis
    document.getElementById("releaseDate").innerText = data.release_date;
    
    // Set rating film (dibulatkan 1 desimal, misal: 8.5)
    document.getElementById("rating").innerText = data.vote_average.toFixed(1);
    
    // Set durasi film (dalam menit)
    document.getElementById("runtime").innerText = data.runtime + " min";
    
    // Set genre film (diambil nama genre dan digabung dengan koma)
    // Contoh: "Action, Thriller, Drama"
    document.getElementById("genres").innerText = data.genres.map(g => g.name).join(", ");
}

// FETCH REVIEWS/ULASAN FILM
// Fungsi async yang mengambil daftar review/ulasan film dari API TMDB.
// Setiap review ditampilkan dengan nama author dan isi review (dipotong maksimal 300 karakter).
async function getReviews() {
    const res = await fetch(`${BASE_URL}/movie/${movieID}/reviews?api_key=${API_KEY}&language=en-US`);
    const data = await res.json();

    // Ambil kontainer reviews di HTML
    const container = document.getElementById("reviews");
    
    // Kosongkan konten sebelumnya (jika ada)
    container.innerHTML = "";

    // CEK JIKA TIDAK ADA REVIEW
    // Jika array results kosong, tampilkan pesan "No reviews available"
    if (data.results.length === 0) {
        container.innerHTML = "<p>No reviews available.</p>";
        return;
    }

    // LOOP SETIAP REVIEW DAN TAMBAHKAN KE DOM
    // Untuk setiap review: buat div baru, isi dengan nama author & konten review.
    data.results.forEach(review => {
        const div = document.createElement("div");
        div.innerHTML = `
            <strong>${review.author}</strong>
            <p>${review.content.substring(0, 300)}...</p>
        `;
        container.appendChild(div);
    });
}

// getMovieDetail() → tampilkan data detail film
// getReviews() → tampilkan daftar review film
getMovieDetail();
getReviews();