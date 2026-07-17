// Javascript ES6 - Promise
// Promise adalah sebuah object yang merepresentasikan keberhasilan / kegagalan sebuah event yang asynchronous yang akan terjadi di masa yang akan datang.
// janji( terpenuhi / ingkar ).
// promise pada js bisa disebut dengan = states keadaan nya
// states(fulfilled / rejected / pending).
// untuk menjalankan states atau keadaan ini, ada 3 fungsi callback yang kalian ingat yaitu :
// callback(resolve / reject / finally).
// Didalam promise ini akan ada aksi yang kita jalankan yaitu :
// aksi(then / catch).
// method finally ini ketika method then dan catch pada promise sudah siap dijalankan.
// method finally biasa nya digunakan untuk animasi loading.

// JQuery
// $.ajax({
//     url: "http://www.omdbapi.com/?apikey=dca61bcc&s=avengers",
//     success: movies => console.log(movies)
// });

// Vanilla Javascript
// const xhr = new XMLHttpRequest();
// xhr.onreadystatechange = function() {
//     if(xhr.status === 200) {
//         if(xhr.readyState === 4) {
//             console.log(JSON.parse(xhr.response));
//         }
//     } else {
//         console.log(xhr.responseText);
//     }
// }
// xhr.open("get", "http://www.omdbapi.com/?apikey=dca61bcc&s=avengers");
// xhr.send();

// Fetch
// const movies = fetch("http://www.omdbapi.com/?apikey=dca61bcc&s=avengers");
// console.log(movies);
// fetch("http://www.omdbapi.com/?apikey=dca61bcc&s=avengers")
//     .then(response => response.json())
//     .then(response => console.log(response));

// Promise

// contoh 1
// let ditepati = false;
// const janji1 = new Promise((resolve, reject) => {
//     if(ditepati) {
//         resolve("Janji telah ditepati!")
//     } else {
//         reject("Pengkhianat...")
//     }
// });

// console.log(janji1);
// janji1
//     .then(response => console.log("OK! : " + response))
//     .catch(response => console.log("NOT OK : " + response));

// contoh 2
// const janji2 = new Promise((resolve, reject) => {
//     let ditepati = true;
//     if( ditepati ) {
//         setTimeout(() => {
//             resolve("Ditepati setelah beberapa waktu!");
//         }, 2000);
//     } else {
//         setTimeout(() => {
//             resolve("Tidak ditepati setelah beberapa waktu!");
//         }, 2000);
//     }
// });

// console.log("mulai");
// console.log(janji2.then(() => console.log(janji2)));
// janji2
//     .then(response => console.log("OK! : " + response))
//     .catch(response => console.log("NOT OK : " + response));
// janji2
//     .finally(() => console.log("Selesai menunggu!"))
//     .then(response => console.log("OK! : " + response))
//     .catch(response => console.log("NOT OK : " + response));
// console.log("selesai");

// Promise.all()

// contoh 3 mengambil data film
const film = new Promise( resolve => {
    setTimeout(() => {
        resolve([{
            judul: "Jujutsu Kaisen",
            sutradara: "Gege Akutami",
            pemeran: "Itadori Yuji, Gojo Satoru"
        }]);
    }, 1000);
});

const cuaca = new Promise( resolve => {
    setTimeout(() => {
        resolve([{
            kota: "Tangerang Selatan",
            temp: 26,
            kondisi: "Cerah Berawan"
        }]);
    }, 500);
});

// film.then(response => console.log(response));
// cuaca.then(response => console.log(response));

// Jalanin sekaligus
// Promise.all([film, cuaca]).then(response => console.log(response));
Promise.all([film, cuaca])
    .then(response => {
        const [film, cuaca] = response;
        console.log(film);
        console.log(cuaca);
    });
