// Javascript DOM - Game Suwit Jawa Remake

// Ambil pilihan komputer
function getPilComp() {
    const comp = Math.random();

    if( comp < 0.34  ) {
        return "gajah";
    } else if( comp >= 0.34 && comp <= 0.67 ) {
        return "orang";
    } else {
        return "semut";
    }
}

// Ambil nilai hasil
function getHasil(comp, player) {
    if( player == comp ) {
        return "SERI";
    }

    if( player == "gajah" ) {
        return ( comp == "orang" ) ? "MENANG" : "KALAH";
    }

    if( player == "orang" ) {
        return ( comp == "gajah" ) ? "KALAH" : "MENANG";
    }

    if( player == "semut" ) {
        return ( comp == "orang" ) ? "KALAH" : "MENANG";
    }
}

// buat function putar pilihan gambar komputer
function putar() {
    const imgComputer = document.querySelector(".img-komputer");
    const gambar =["gajah", "semut", "orang"];
    let i = 0;
    // untuk mendapatkan waktu yang ditentukan atau saat itu
    const waktuMulai = new Date().getTime();
    setInterval(function() {
        // kalo waktu tersebut sudah selisih 1 detik kita hentikan
        if( new Date().getTime() - waktuMulai > 1000 ) {
            clearInterval;
            return;
        }
        imgComputer.setAttribute("src", "img/" + gambar[i++] + ".png");
        if( i == gambar.length ) {
            i = 0;
        }
    }, 100);
}

// ambil ketiga gambar sekaligus
const pilihan = document.querySelectorAll("li img");
// looping ketiga gambar sekaligus
pilihan.forEach(function(pil) {
    // kasih events untuk tiap - tiap pilihan yang player klik
    pil.addEventListener("click", function() {
        //  ambil pilihan komputer
        const pilKomp = getPilComp();
        // ambil pilihan player
        const pilPlayer = pil.className;
        // buat var nama hasil
        const hasil = getHasil(pilKomp, pilPlayer);

        // panggil function putar
        putar();

        // nunggu dulu 1 detik
        setTimeout(function() {
            // ganti gambar random
            const imgComp = document.querySelector(".img-komputer");
            // ganti gambar dengan manipulasi attribute nya
            imgComp.setAttribute("src", "img/" + pilKomp + ".png");

            // masukin informasi menang, kalah atau seri
            const info = document.querySelector(".info");
            // info nya kita ambil tengah nya dan manipulasi
            info.innerHTML = hasil;
        }, 1000);

    });
});

// // Ambil element event "gajah"
// const pGajah = document.querySelector(".gajah");
// pGajah.addEventListener("click", function() {
//     // ambil pilihan komputer
//     const pilKomp = getPilComp();
//     // ambil pilihan player
//     const pilPlayer = pGajah.className;
//     // buat var nama hasil
//     const hasil = getHasil(pilKomp, pilPlayer);
    
//     // ganti gambar random
//     const imgComp = document.querySelector(".img-komputer");
//     // ganti gambar dengan manipulasi attribute nya
//     imgComp.setAttribute("src", "img/" + pilKomp + ".png");

//     // masukin informasi menang, kalah atau seri
//     const info = document.querySelector(".info");
//     // info nya kita ambil tengah nya dan manipulasi
//     info.innerHTML = hasil;
// });

// // Ambil element event "orang"
// const pOrang = document.querySelector(".orang");
// pOrang.addEventListener("click", function() {
//     // ambil pilihan komputer
//     const pilKomp = getPilComp();
//     // ambil pilihan player
//     const pilPlayer = pOrang.className;
//     // buat var nama hasil
//     const hasil = getHasil(pilKomp, pilPlayer);
    
//     // ganti gambar random
//     const imgComp = document.querySelector(".img-komputer");
//     // ganti gambar dengan manipulasi attribute nya
//     imgComp.setAttribute("src", "img/" + pilKomp + ".png");

//     // masukin informasi menang, kalah atau seri
//     const info = document.querySelector(".info");
//     // info nya kita ambil tengah nya dan manipulasi
//     info.innerHTML = hasil;
// });

// // Ambil element event "semut"
// const pSemut = document.querySelector(".semut");
// pSemut.addEventListener("click", function() {
//     // ambil pilihan komputer
//     const pilKomp = getPilComp();
//     // ambil pilihan player
//     const pilPlayer = pSemut.className;
//     // buat var nama hasil
//     const hasil = getHasil(pilKomp, pilPlayer);
    
//     // ganti gambar random
//     const imgComp = document.querySelector(".img-komputer");
//     // ganti gambar dengan manipulasi attribute nya
//     imgComp.setAttribute("src", "img/" + pilKomp + ".png");

//     // masukin informasi menang, kalah atau seri
//     const info = document.querySelector(".info");
//     // info nya kita ambil tengah nya dan manipulasi
//     info.innerHTML = hasil;
// });