document.addEventListener('DOMContentLoaded', function() {
    // 1. Dapatkan tombol "Jelajahi Koleksi"
    const tombolJelajahi = document.getElementById('tombol-jelajahi');
    
    // 2. Tambahkan event listener untuk klik
    tombolJelajahi.addEventListener('click', function() {
        // 3. Gulir halaman dengan mulus ke bagian Koleksi
        document.getElementById('koleksi').scrollIntoView({ 
            behavior: 'smooth' 
        });

        // Contoh alert sederhana (opsional)
        // alert('Anda diarahkan ke Koleksi kami!');
    });

    // Anda bisa menambahkan script lain di sini, 
    // seperti efek hover yang lebih kompleks atau validasi formulir.
});