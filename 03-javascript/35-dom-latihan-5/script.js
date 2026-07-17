
// Mengubah warna
const ubahBtn = document.getElementById("ubah-btn");
ubahBtn.addEventListener("click", function() {
    // document.body.style.backgroundColor = "salmon";
    // document.body.setAttribute("class", "salmon-muda");
    document.body.classList.toggle("salmon-muda");
});

// Membuat Tombol Acak Warna
const btnAcakWarna = document.createElement("button");
const teksBtnAcakWarna = document.createTextNode("Warna Random");
btnAcakWarna.appendChild(teksBtnAcakWarna);
btnAcakWarna.setAttribute("type", "button");
ubahBtn.after(btnAcakWarna);
btnAcakWarna.addEventListener("click", function() {
    const r = Math.round(Math.random() * 255 + 1);
    const g = Math.round(Math.random() * 255 + 1);
    const b = Math.round(Math.random() * 255 + 1);
    document.body.style.backgroundColor = "rgb("+ r + "," + g + "," + b + ")";
});


// Slider Mengubah Warna
const sMerah = document.querySelector("input[name=sMerah]");
const sHijau = document.querySelector("input[name=sHijau]");
const sBiru = document.querySelector("input[name=sBiru]");
sMerah.addEventListener("input", function() {
    // value digunakan untuk mengambil nilai yang ada didalam input
    const r = sMerah.value;
    const g = sHijau.value;
    const b = sBiru.value;
    document.body.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
});
sHijau.addEventListener("input", function() {
    // value digunakan untuk mengambil nilai yang ada didalam input
    const r = sMerah.value;
    const g = sHijau.value;
    const b = sBiru.value;
    document.body.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
});
sBiru.addEventListener("input", function() {
    // value digunakan untuk mengambil nilai yang ada didalam input
    const r = sMerah.value;
    const g = sHijau.value;
    const b = sBiru.value;
    document.body.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
});

// Ubah warna berdasarkan pergerakan kursor
document.body.addEventListener("mousemove", function(event) {
    // clientX untuk mengetahui titik kordinat dari sumbu x
    // clientY untuk mengetahui titik kordinat dari sumbu y
    // clientX & clientY ini harus menempel pada sebuah object dan object nya harus dikirim ke dalam argument (e)
    // innerWidth untuk mengetahui ukuran lebar document pada browser
    // innerHeight untuk mengetahui ukuran tinggi document pada browser

    // posisi mouse
    // console.log(event.clientY);
    // ukuran browser
    // console.log(window.innerWidth);
    const xPos = Math.round((event.clientX / window.innerWidth) * 255);
    const yPos = Math.round((event.clientY / window.innerHeight) * 255);
    document.body.style.backgroundColor = "rgb(" + xPos + "," + yPos + ", 100)";
})