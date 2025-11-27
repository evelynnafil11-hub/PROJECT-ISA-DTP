const API_KEY = "8fa5af138d2597abcb92a0df2c91cbc8";
const BASE_URL = "https://api.themoviedb.org/3";

async function loadSTReviews() {
    // Ambil elemen DOM tempat daftar review akan ditampilkan
    const container = document.getElementById('reviews-list');

    // Jika container tidak ditemukan, hentikan fungsi untuk menghindari error
    if (!container) return;

    try {
        // Request reviews untuk TV show dengan ID 66732 (Stranger Things)
        const res = await fetch(`${BASE_URL}/tv/66732/reviews?api_key=${API_KEY}&language=en-US&page=1`);

        // Tangani HTTP error, mis. 401/404 -> lempar error agar masuk catch
        if (!res.ok) throw new Error(`${res.status}`);

        // Parsing JSON response dari API
        const data = await res.json();

        // Jika tidak ada review, beri pesan fallback
        if (!data.results || data.results.length === 0) {
            container.innerHTML = '<p style="color:#ccc">No reviews available.</p>';
            return;
        }

        // Render semua review yang diterima
        // - author: nama penulis review
        // - content: isi review (white-space: pre-wrap untuk menjaga newline)
        container.innerHTML = data.results.map(r => `
            <div style="border-bottom:1px solid #222; padding:12px 0;">
                <strong style="color:#fff; display:block">${r.author}</strong>
                <p style="color:#ddd; white-space:pre-wrap">${r.content}</p>
            </div>
        `).join('');
    } catch (err) {
        // Jika fetch atau parsing gagal, tampilkan pesan error sederhana di UI
        container.innerHTML = `<p style="color:#c88">Failed to load reviews.</p>`;
        // Log detail error di console untuk keperluan debugging
        console.error(err);
    }
}

// Event listener: panggil loadSTReviews() saat halaman selesai dimuat
// - memastikan DOM sudah siap (element #reviews-list tersedia)
window.addEventListener('load', loadSTReviews);