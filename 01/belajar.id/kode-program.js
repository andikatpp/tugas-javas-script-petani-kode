// kode-program.js

// Menampilkan alert sederhana
alert("Hello, ini adalah program JS eksternal!");

// Menampilkan pesan di console
console.log("File JS eksternal berhasil dijalankan");

// Membuat fungsi sederhana
function sapa(nama) {
    return "Halo, " + nama + "! Selamat belajar JavaScript 😊";
}

// Memanggil fungsi
let pesan = sapa("King Garz");
console.log(pesan);

// Contoh manipulasi DOM
document.addEventListener("DOMContentLoaded", function() {
    let p = document.createElement("p");
    p.textContent = "Paragraf ini ditambahkan dengan JavaScript eksternal.";
    document.body.appendChild(p);
});
