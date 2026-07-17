// Javascript DOM - DOM Manipulation

// manipulasi Element

// element.innerHTML
// innerHTML bisa menyisipkan tag HTML tidak cuman text
// const judul = document.getElementById("judul");
// judul.innerHTML = "<em>Ali Havizni</em>";

// const sectionA = document.querySelector("section#a");
// sectionA.innerHTML = "Hello World";

// element.style.property-CSS
// const judul = document.querySelector("#judul");
// judul.style.color = "green";
// judul.style.backgroundColor = "yellow";

// const judul = document.getElementsByTagName("h1")[0];
// const a = document.querySelector("section#a a");
// element.setAttribute() adalah menambah attribute baru
// jika menggunakan setAttribute maka attribute sebelumnya akan diganti atau di replace
// judul.setAttribute("name", "ali");
// a.setAttribute("id", "link");

// element.getAttribute() untuk mengetahui isi attribute
// a.getAttribute("href");

// element.removeAttribute() adalah menghapus attribute
// a.removeAttribute("href");

// untuk mengelola Attribute
// Attribute itu sesuat yang menempel pada element html
// Attribute = class, href, id, type, for, name dll

// const p2 = document.querySelector(".p2");
// element.classList() untuk mengelola class
// element.classList.add() untuk nambah class baru
// p2.classList.add("label");
// p2.classList.add("satu");
// p2.classList.add("dua");
// p2.classList.add("tiga");

// element.classList.remove() untuk hapus class
// p2.classList.remove("label");

// element.classList.toggle() yaitu jika sebuah element html tidak memiliki class maka akan dibuat tetapi jika sebuah element html memiliki class maka akan dihapus class yang ada.
// p2.classList.toggle("label");

// element.classList.item() untuk mengetahui class tertentu yang ada didalam sebuah element
// cara perhitungannya dimulai dari 0
// p2.classList.item(2);

// element.classList.contains() kita ngecek apakah sebuah element apakah memiliki class atau tidak
// p2.classList.contains("dua");

// element.classList.replace() untuk mengganti class yang ada dengan class yang baru
// p2.classList.replace("tiga", "empat");

// manipulasi Node

// buat elemen baru
// document.createElement();
const pBaru = document.createElement("p");
// document.createTextNode();
const teksPBaru = document.createTextNode("Paragraf Baru");

// simpan tulisan ke dalam tag Paragraf
// node.appendChild();
pBaru.appendChild(teksPBaru);
// simpan pBaru di akhir Section a
const sectionA = document.getElementById("a");
sectionA.appendChild(pBaru);

const liBaru = document.createElement("li");
const teksLiBaru = document.createTextNode("Item Baru");
liBaru.appendChild(teksLiBaru);
const ul = document.querySelector("section#b ul");
const li2 = ul.querySelector("li:nth-child(2)");
// node.insertBefore();
ul.insertBefore(liBaru, li2);

const link = document.getElementsByTagName("a")[0];
// parentNode.removeChild()
sectionA.removeChild(link);

// tangkap parent dan child nya
const sectionB = document.getElementById("b");
const p4 = sectionB.querySelector("p");

// bikin element baru yang ingin diganti sebelumnya
const h2Baru = document.createElement("h2");
const teksH2Baru = document.createTextNode("Ini Judul Baru Pake H2.");
h2Baru.appendChild(teksH2Baru);
// parentNode.replaceChild()
sectionB.replaceChild(h2Baru, p4);

pBaru.style.backgroundColor = "lightskyblue";
liBaru.style.backgroundColor = "lightskyblue";
h2Baru.style.backgroundColor = "lightskyblue";

// parentNode.append() menambahkan element diakhir sebuah parent
// parentNode.prepend() menambahkan element diawal sebuah parent
// childNode.before()
// childNode.after()
// childNode.remove()
// childNode.replaceWith()