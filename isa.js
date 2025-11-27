// ===========================================
        // API CONFIGURATION
        // ===========================================
        const API_KEY_PUBLIC = '8fa5af138d2597abcb92a0df2c91cbc8';
        const BASE_URL = 'https://api.themoviedb.org/3/';
        const IMG_BASE_URL = 'https://image.tmdb.org/t/p/w500';

        // ===========================================
        // FETCH API WITH LOADING STATE
        // ===========================================
        async function fetchAPI(url) {
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                return data;
            } catch (error) {
                console.error('Error fetching data:', error);
                return null;
            }
        }

        // EVENT KETIKA POSTER DITEKAN
document.querySelectorAll(".movie-card").forEach((card, index) => {
  card.addEventListener("click", () => {
    const movie = movies[index];

    // Sembunyikan halaman utama, tampilkan detail
    document.getElementById("mainContent").style.display = "none";
    document.getElementById("movieDetailPage").style.display = "block";

    // Isi detail film
    document.getElementById("movieContent").innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" style="width:250px;border-radius:15px;">
      <h1>${movie.title}</h1>
      <p>⭐ <strong>Rating:</strong> ${movie.vote_average}</p>
      <p>📅 <strong>Rilis:</strong> ${movie.release_date}</p>
      <p>🔥 <strong>Popularitas:</strong> ${movie.popularity}</p>
      <h3>Deskripsi:</h3>
      <p>${movie.overview}</p>
    `;
  });
});

// TOMBOL KEMBALI KE BERANDA
document.getElementById("backBtn").addEventListener("click", () => {
  document.getElementById("movieDetailPage").style.display = "none";
  document.getElementById("mainContent").style.display = "block";
});


        // ===========================================
        // FETCH MOVIE DATA
        // ===========================================
        
        // Fetch New Releases (Now Playing)
        async function fetchNewReleases() {
            const url = `${BASE_URL}movie/now_playing?api_key=${API_KEY_PUBLIC}&language=id-ID&page=1`;
            const data = await fetchAPI(url);
            if (data && data.results) {
                displayMovies(data.results.slice(0, 6), 'new-releases');
            }
        }

        // Fetch Popular Movies (Top 10)
        async function fetchPopular() {
            const url = `${BASE_URL}movie/popular?api_key=${API_KEY_PUBLIC}&language=id-ID&page=1`;
            const data = await fetchAPI(url);
            if (data && data.results) {
                displayMoviesWithRank(data.results.slice(0, 5), 'top10');
            }
        }

        // Fetch Trending Movies (Continue Watching)
        async function fetchTrending() {
            const url = `${BASE_URL}trending/movie/week?api_key=${API_KEY_PUBLIC}&language=id-ID`;
            const data = await fetchAPI(url);
            if (data && data.results) {
                displayWideMovies(data.results.slice(0, 5), 'continue');
            }
        }

        // Fetch Top Rated Movies (Bollywood Drama)
        async function fetchTopRated() {
            const url = `${BASE_URL}movie/top_rated?api_key=${API_KEY_PUBLIC}&language=id-ID&page=1`;
            const data = await fetchAPI(url);
            if (data && data.results) {
                displayMovies(data.results.slice(0, 5), 'bollywood');
            }
        }

        // Fetch Upcoming Movies
        async function fetchUpcoming() {
            const url = `${BASE_URL}movie/upcoming?api_key=${API_KEY_PUBLIC}&language=id-ID&page=1`;
            const data = await fetchAPI(url);
            if (data && data.results) {
                return data.results[0]; // Return first movie for hero section
            }
            return null;
        }

        // Search Movies
        async function searchMovie(query) {
            if (!query || query.trim() === '') {
                alert('Silakan masukkan nama film untuk mencari.');
                return;
            }

            const url = `${BASE_URL}search/movie?api_key=${API_KEY_PUBLIC}&language=id-ID&query=${encodeURIComponent(query)}`;
            const data = await fetchAPI(url);

            if (data && data.results && data.results.length > 0) {
                displayMovies(data.results.slice(0, 6), 'new-releases');
                document.querySelector('.section-title').textContent = `Hasil Pencarian: "${query}"`;
            } else {
                alert(`Tidak ada film yang ditemukan dengan nama "${query}"`);
            }
        }

        // Fetch Movie Details
        async function fetchMovieDetails(movieId) {
            const url = `${BASE_URL}movie/${movieId}?api_key=${API_KEY_PUBLIC}&language=id-ID`;
            const data = await fetchAPI(url);
            return data;
        }

        // Fetch Movie Reviews
        async function fetchMovieReviews(movieId) {
            const url = `${BASE_URL}movie/${movieId}/reviews?api_key=${API_KEY_PUBLIC}&language=id-ID`;
            const data = await fetchAPI(url);
            return data;
        }

        // ===========================================
        // DISPLAY FUNCTIONS
        // ===========================================
        
        // Display regular movie cards
        function displayMovies(movies, containerId) {
            const container = document.getElementById(containerId);
            container.innerHTML = '';
            
            movies.forEach(movie => {
                if (!movie.poster_path) return; // Skip movies without poster
                
                const card = document.createElement('div');
                card.className = 'movie-card';
                card.style.background = `url(${IMG_BASE_URL}${movie.poster_path}) center/cover`;
                card.style.backgroundColor = '#1a1a2e';
                
                card.innerHTML = `
                    <div class="play-icon"></div>
                    <div class="movie-overlay">
                        <h3>${movie.title || movie.name}</h3>
                        <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'} • ${movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}</p>
                    </div>
                `;
                
                card.addEventListener('click', () => showMovieDetail(movie));
                container.appendChild(card);
            });
        }

        // Display wide movie cards (for Continue Watching)
        function displayWideMovies(movies, containerId) {
            const container = document.getElementById(containerId);
            container.innerHTML = '';
            
            movies.forEach(movie => {
                if (!movie.backdrop_path) return;
                
                const card = document.createElement('div');
                card.className = 'movie-card wide';
                card.style.background = `url(${IMG_BASE_URL}${movie.backdrop_path}) center/cover`;
                card.style.backgroundColor = '#1a1a2e';
                
                card.innerHTML = `
                    <div class="play-icon"></div>
                    <div class="movie-overlay">
                        <h3>${movie.title || movie.name}</h3>
                        <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
                    </div>
                `;
                
                card.addEventListener('click', () => showMovieDetail(movie));
                container.appendChild(card);
            });
        }

        // Display movies with ranking numbers
        function displayMoviesWithRank(movies, containerId) {
            const container = document.getElementById(containerId);
            container.innerHTML = '';
            
            movies.forEach((movie, index) => {
                if (!movie.poster_path) return;
                
                const card = document.createElement('div');
                card.className = 'movie-card';
                card.style.background = `url(${IMG_BASE_URL}${movie.poster_path}) center/cover`;
                card.style.backgroundColor = '#1a1a2e';
                
                card.innerHTML = `
                    <div class="rank-number">${index + 1}</div>
                    <div class="play-icon"></div>
                    <div class="movie-overlay">
                        <h3>${movie.title || movie.name}</h3>
                        <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
                    </div>
                `;
                
                card.addEventListener('click', () => showMovieDetail(movie));
                container.appendChild(card);
            });
        }

        // Update Hero Section with real movie data
        async function updateHeroSection() {
            const movie = await fetchUpcoming();
            if (movie) {
                const heroContent = document.querySelector('.hero-content');
                const hero = document.querySelector('.hero');
                
                // Update background if backdrop exists
                if (movie.backdrop_path) {
                    hero.style.background = `
                        linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(10,10,10,1)),
                        url(${IMG_BASE_URL}${movie.backdrop_path}) center/cover
                    `;
                }
                
                // Update hero content
                heroContent.querySelector('.hero-title').textContent = movie.title || movie.name;
                heroContent.querySelector('.rating span:last-child').textContent = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
                heroContent.querySelector('.hero-description').textContent = movie.overview || 'Deskripsi tidak tersedia.';
                
                // Update meta info
                const metaSpans = heroContent.querySelectorAll('.hero-meta span');
                if (metaSpans[1]) metaSpans[1].textContent = movie.release_date ? movie.release_date.substring(0, 4) : 'N/A';
            }
        }

        // Show detailed movie information in modal/alert
        async function showMovieDetail(movie) {
            const details = await fetchMovieDetails(movie.id);
            
            if (details) {
                const genres = details.genres ? details.genres.map(g => g.name).join(', ') : 'N/A';
                const runtime = details.runtime ? `${details.runtime} menit` : 'N/A';
                
                const detail = `
🎬 ${details.title || details.name}

⭐ Rating: ${details.vote_average ? details.vote_average.toFixed(1) : 'N/A'}/10
📅 Tanggal Rilis: ${details.release_date || 'N/A'}
⏱️ Durasi: ${runtime}
🎭 Genre: ${genres}
📊 Popularitas: ${details.popularity ? details.popularity.toFixed(0) : 'N/A'}

📝 Deskripsi:
${details.overview || 'Tidak ada deskripsi tersedia.'}
                `;
                
                alert(detail);
            } else {
                alert('Gagal memuat detail film.');
            }
        }

        // ===========================================
        // INITIALIZE APP
        // ===========================================
        
        // Load all data when page loads
        window.addEventListener('DOMContentLoaded', () => {
            console.log('🎬 Movie Town loaded with TMDB API');
            
            // Load all movie data
            updateHeroSection();
            fetchNewReleases();
            fetchPopular();
            fetchTrending();
            fetchTopRated();
        });

        // ===========================================
        // UI INTERACTIONS
        // ===========================================

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        function toggleMobileMenu() {
            const nav = document.getElementById('nav');
            nav.classList.toggle('mobile-active');
        }

        // Carousel scroll function
        function scroll(id, direction) {
            const container = document.getElementById(id);
            const scrollAmount = window.innerWidth < 768 ? 250 : 400;
            container.scrollBy({
                left: direction * scrollAmount,
                behavior: 'smooth'
            });
        }

        // Search functionality with Enter key support
        document.querySelector('.search-icon').addEventListener('click', () => {
            const query = prompt('Cari film atau TV show:');
            if (query && query.trim() !== '') {
                searchMovie(query.trim());
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            const nav = document.getElementById('nav');
            const mobileMenu = document.querySelector('.mobile-menu');
            if (nav.classList.contains('mobile-active') && 
                !nav.contains(e.target) && 
                !mobileMenu.contains(e.target)) {
                nav.classList.remove('mobile-active');
            }
        });

        // Handle Enter key for search
        function handleEnter(event) {
            if (event.key === 'Enter') {
                const query = event.target.value.trim();
                if (query) {
                    searchMovie(query);
                }
            }
        }

        // buat card film bisa diklik
document.addEventListener("click", function (e) {
    const card = e.target.closest(".movie-card");
    if (!card) return;

    const id = card.getAttribute("data-id");
    window.location.href = `movie.html?id=${id}`;
});
