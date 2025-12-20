// 1. Fungsi Welcoming Speech (Nama melalui Prompt)
function welcomeSpeech() {
    let name = prompt("Masukkan nama Anda untuk memulai:", "");
    const title = document.getElementById("welcome-speech");
    
    if (name) {
        title.innerHTML = "Hi " + name + ", Welcome To Website";
    } else {
        title.innerHTML = "Hi Guest, Welcome To Website";
    }
}

// Jalankan saat halaman dimuat
window.onload = welcomeSpeech;

// 2. Logika Form Message Us
const messageForm = document.getElementById("message-form");

messageForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Mencegah halaman refresh

    // Ambil data dari input
    const nameInput = document.getElementById("name-input").value;
    const dobInput = document.getElementById("dob-input").value;
    const genderInput = document.querySelector('input[name="gender"]:checked').value;
    const messageInput = "Lagi Belajar buat Website"; // Contoh pesan manual atau tambahkan textarea di HTML
    const currentTime = new Date();

    // Validasi Sederhana
    if (nameInput === "" || dobInput === "") {
        alert("Semua kolom harus diisi!");
        return false;
    }

    // Tampilkan ke Result Display (Bagian Kanan)
    document.getElementById("res-time").innerText = currentTime.toString();
    document.getElementById("res-name").innerText = nameInput;
    document.getElementById("res-dob").innerText = dobInput;
    document.getElementById("res-gender").innerText = genderInput;
    document.getElementById("res-message").innerText = messageInput;

    alert("Pesan Berhasil Terkirim!");
});