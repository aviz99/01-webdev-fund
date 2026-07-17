// Javascript Function - Spread Operator
// Spread Operator adalah operator yang memecah ( expand / unpack ) iterables menjadi single element.

// Memecah iterables menjadi single element
// const mhs = ["Ali", "Lala", "Cindy Gulla", "Jacquelyn Chandra"];
// console.log(...mhs[0]);

// Bisa digunakan untuk :

// Menggabungkan 2 array
// const mhs = ["Ali", "Lala", "Cindy Gulla", "Jacquelyn Chandra"];
// const dosen = ["Jatnika", "Rosida", "Rakhmadi", "Dine"];
// const orang = [...mhs, "Fauzan", ...dosen];
// console.log(orang);

// Meng-copy array
// const mhs = ["Ali", "Lala", "Cindy Gulla", "Jacquelyn Chandra"];
// const mhs1 = [...mhs];
// mhs1[0] = "Andri";
// console.log(mhs);
// console.log(mhs1);


// const liMhs = document.querySelectorAll("li");
// const mhs = [...liMhs].map(m => m.textContent);
// console.log(mhs);

// Membuat string menjadi single element lalu kita sisipkan span ke dalam element tersebut
const nama = document.querySelector(".nama");
const huruf = [...nama.textContent].map( h => `<span>${h}</span>`).join("");
nama.innerHTML = huruf;