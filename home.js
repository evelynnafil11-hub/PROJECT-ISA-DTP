// File ini bertugas mengambil data film dari TMDB API lalu merender beberapa section:
// - Constants: API_KEY, BASE_URL, IMG_URL
// - fetchMovies: fungsi fetch umum yang mengembalikan JSON
// - createMovieCard: buat card film (poster tegak)
// - createWideCard: buat card film lebar (backdrop)
// - loadSections: memanggil beberapa endpoint, lalu mem-push hasil ke DOM
// - scrollCarousel: scroll kontainer carousel secara horizontal
// Panggilan loadSections() di akhir akan memicu pengisian konten saat halaman dibuka.

// Konstanta API & URL
const API_KEY = "8fa5af138d2597abcb92a0df2c91cbc8";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

// GENERAL FETCH FUNCTION
// Ambil data dari URL yang diberikan dan kembalikan hasil JSON.
// Catatan: saat ini belum ada error handling (try/catch) — disarankan ditambahkan.
async function fetchMovies(url) {
    const res = await fetch(url);
    return await res.json();
}

// ...existing code...

// FETCH REVIEWS FOR HERO FEATURE (Stranger Things)
async function fetchFeaturedReviews(query = "Stranger Things") {
    try {
        // Cari resource (bisa berupa tv atau movie)
        const search = await fetch(`${BASE_URL}/search/multi?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1`);
        const searchJson = await search.json();

        if (!searchJson.results || searchJson.results.length === 0) {
            renderHeroReviews([]);
            return;
        }

        // Pilih item pertama yang memiliki tipe 'tv' atau 'movie'
        const first = searchJson.results.find(r => r.media_type === 'tv' || r.media_type === 'movie') || searchJson.results[0];
        const type = first.media_type === 'tv' ? 'tv' : 'movie';
        const id = first.id;

        // Ambil review berdasarkan type/id
        const reviewsReq = await fetch(`${BASE_URL}/${type}/${id}/reviews?api_key=${API_KEY}&language=en-US&page=1`);
        const reviewsJson = await reviewsReq.json();

        renderHeroReviews(reviewsJson.results || []);
    } catch (err) {
        console.error("Error fetching featured reviews:", err);
        renderHeroReviews([]);
    }
}

function renderHeroReviews(reviews) {
    const list = document.getElementById("hero-reviews-list");
    if (!list) return;

    if (!reviews || reviews.length === 0) {
        list.innerHTML = '<p style="color:#ccc">No reviews available for this title.</p>';
        return;
    }

    // Render max 3 review singkat
    list.innerHTML = reviews.slice(0, 3).map(r => `
        <div class="hero-review" style="margin-bottom:12px;">
            <strong style="display:block; color:#fff; margin-bottom:6px;">${r.author}</strong>
            <p style="color:#ddd; font-size:14px;">${r.content.substring(0,300)}${r.content.length > 300 ? '...' : ''}</p>
        </div>
    `).join("");
}

// Toggle visibility tombol & fetch saat pertama buka
document.addEventListener('click', (e) => {
    // Toggle tombol close via id
    const btn = e.target;
    if (btn && btn.id === 'heroReviewBtn') {
        const container = document.getElementById('hero-reviews');
        if (!container) return;
        const isHidden = container.style.display === 'none' || container.style.display === '';
        if (isHidden) {
            fetchFeaturedReviews(); // ambil dan render
            container.style.display = 'block';
        } else {
            container.style.display = 'none';
        }
    }

    if (btn && btn.id === 'closeHeroReviews') {
        document.getElementById('hero-reviews').style.display = 'none';
    }
});

// ...existing code...

// RENDER MOVIE CARD
// Menghasilkan HTML string untuk card standar (menggunakan poster image).
// Menggunakan movie.title dan release_date (mengambil tahun saja).
function createMovieCard(movie) {
    return `
        <a href="movie.html?id=${movie.id}">
            <div class="movie-card" 
                style="background-image: url('${IMG_URL + movie.poster_path}'); 
                background-size: cover; background-position: center;">
                
                <div class="play-icon"></div>
                
                <div class="movie-overlay">
                    <h3>${movie.title}</h3>
                    <p>${movie.release_date?.slice(0, 4)}</p>
                </div>
            </div>
        </a>
    `;
}

// RENDER WIDE CARD (Continue Watching style)
// Mirip createMovieCard namun menggunakan backdrop image dan tampilan wide.
function createWideCard(movie) {
    return `
        <a href="movie.html?id=${movie.id}">
            <div class="movie-card wide"
                style="background-image: url('${IMG_URL + movie.backdrop_path}');
                background-size: cover; background-position: center;">
                
                <div class="play-icon"></div>

                <div class="movie-overlay">
                    <h3>${movie.title}</h3>
                    <p>${Math.floor(Math.random() * 100)}% watched</p>
                </div>
            </div>
        </a>
    `;
}

// LOAD SECTIONS
// Memanggil API untuk beberapa daftar (now_playing, popular, top_rated),
// lalu memasukkan HTML ke elemen DOM dengan id yang sesuai.
async function loadSections() {

    // NEW RELEASES (Now Playing)
    const newReleases = await fetchMovies(
        `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=en-US&page=1`
    );

    document.getElementById("new-releases").innerHTML = 
        newReleases.results.map(createMovieCard).join("");

    // CONTINUE WATCHING (Popular)
    const continueWatching = await fetchMovies(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
    );

    document.getElementById("continue").innerHTML =
        continueWatching.results.map(createWideCard).join("");

    // TOP 10 (Top Rated)
    const top10 = await fetchMovies(
        `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`
    );

    document.getElementById("top10").innerHTML =
        top10.results.slice(0, 10).map(createMovieCard).join("");
}

// SCROLL FUNCTION
// Menggerakkan carousel ke kiri/kanan melalui scrollBy.
function scrollCarousel(id, direction) {
    const container = document.getElementById(id);
    container.scrollBy({
        left: direction * 300,
        behavior: "smooth"
    });
}

// Mulai memuat section saat script dijalankan
loadSections();