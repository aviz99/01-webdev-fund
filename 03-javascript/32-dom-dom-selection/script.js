// Javascript DOM - DOM Selection
// getElementById() yaitu kita memilih element yang ada didalam DOM kita berdasarkan ID.
// getElementsByTagName() yaitu kita memilih element yang ada didalam DOM kita berdasarkan element - element dengan tag tertentu.
// getElementsByClassName() yaitu kita memilih element yang ada didalam DOM kita berdasarkan nama Class tertentu.
// querySelector() yaitu kita mencari element berdasarkan selector yang kita tentukan.
// querySelectorAll() yaitu kita mencari lebih dari 1 element berdasarkan selector yang kita tentukan.
// getElementById() mengembalikan element.
// getElementsByTagName() mengembalikan HTMLCollection.
// getElementsByClassName() mengembalikan HTMLCollection.
// querySelector() mengembalikan element.
// querySelectorAll() mengembalikan nodeList.

// document.getElementById() -> element
// const judul = document.getElementById("judul");
// judul.style.color = "red";
// judul.style.backgroundColor = "gold";
// judul.innerHTML = "Welcome To The Jungle";

// document.getElementsByTagName() -> HTMLCollection
// const p = document.getElementsByTagName("p");
// for( let i = 0; i < p.length; i++ ) {
//     p[i].style.backgroundColor = "lightgreen";
// }

// const h1 = document.getElementsByTagName("h1")[0];
// h1.style.fontSize = "50px";

// document.getElementsByClassName() -> HTMLCollection
// const p1 = document.getElementsByClassName("p1");
// p1[0].innerHTML = "Ini diubah dengan DOM Javascript.";

// document.querySelector() -> element
// const p4 = document.querySelector("#b p");
// p4.style.color = "orange";
// p4.style.fontSize = "30px";

// const item2 = document.querySelector("section#b ul li:nth-child(2)");
// item2.style.backgroundColor = "yellow";

// document.querySelectorAll() -> nodeList
// const p = document.querySelectorAll("p");
// for( let i = 0; i < p.length; i++ ) {
//     p[i].style.backgroundColor = "lightgreen";
// }

// mengubah Node Root
const sectionB = document.querySelector("section#b");
const p4 = sectionB.getElementsByTagName("p")[0];
p4.style.backgroundColor = "orange";