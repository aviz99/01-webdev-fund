// Javascript - Template Literals Latihan 9

// 1. HTML Fragments
// const mhs = {
//     nama: "Ali Havizni",
//     umur: 29,
//     nrp: "201631253",
//     email: "ahavizni@gmail.com"
// };

// const el = `<div class="mhs">
//     <h2>${mhs.nama}</h2>
//     <span class="nrp">${mhs.nrp}</span>
// </div>`;

// 2. Looping
// const mhs = [
//     {
//         nama: "Ali Havizni",
//         email: "ahavizni@gmail.com"
//     },
//     {
//         nama: "Naufal",
//         email: "naufal@gmail.com"
//     },
//     {
//         nama: "Malik",
//         email: "malik@gmail.com"
//     }
// ];

// const el = `<div class="mhs">
//  ${mhs.map(m => `<ul>
//      <li>${m.nama}</li>
//      <li>${m.email}</li>
//     </ul> `).join("")}
// </div>`;

// 3. Conditional / Ternary Operator
// ternary
// const lagu = {
//     judul: "Dehidrasi",
//     penyanyi: "Hindia",
//     feat: "Petra Sihombing"
// }

// const el = `<div class="lagu">
//      <ul>
//       <li>${lagu.penyanyi}</li>
//       <li>${lagu.judul} ${lagu.feat ? `(feat. ${lagu.feat})` : ""}</li>
//     </ul>
// </div>`;

// 4. Nested HTML Fragment Bersarang
const mhs = {
    nama: "Ali Havizni",
    semester: 5,
    matakuliah: [
        "Rekayasa Perangkat Lunak",
        "Teknik Kompilasi",
        "Pemrograman Berbasis Objek",
        "Sistem Basis Data"
    ]
};

function cetakMataKuliah(matakuliah) {
    return `
        <ol>
            ${matakuliah.map(mk => `<li>${mk}</li>`).join("")}
        </ol>
    `;
}

const el = `<div class="mhs">
    <h2>${mhs.nama}</h2>
    <span class="semester">Semester : ${mhs.semester}</span>
    <h4>Mata Kuliah :</h4>
    ${cetakMataKuliah(mhs.matakuliah)}
</div>`;

document.body.innerHTML = el;

