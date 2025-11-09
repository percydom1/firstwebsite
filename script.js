 console.log("JavaScript aktif!");

 document.addEventListener("DOMContentLoaded", function() {
    alert("welcome to the jungle!");
 });

 const tombol = document.getElementById("tombolHalo");
 const pesan = document.getElementById("pesan");

 tombol.addEventListener("click", function() {
    pesan.textContent = "Kamsahamida 😄";
 });

 const waktuBtn = document.createElement("button");
 waktuBtn.textContent = "Lihat Waktu Sekarang";
 document.body.appendChild(waktuBtn);

 waktuBtn.addEventListener("click", () => {
    alert("Sekarang jam: " + new Date().toLocaleTimeString());
 });