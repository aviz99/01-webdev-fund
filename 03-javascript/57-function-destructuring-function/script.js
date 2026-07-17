// Javascript - Destructuring Function
// urutan sangat berpengaruh
// jika urutan nya tidak berpengaruh, maka return value nya kita jadikan object

// function kalkulasi(a,b) {
//     return [a + b, a - b, a * b, a / b];
// }

// function kalkulasi(a,b) {
//     return [a + b, a - b, a * b];
// }

// const [jumlah, kali] = penjumlahanPerkalian(2, 3);
// console.log(jumlah);
// console.log(kali);

// const [tambah, kurang, kali, bagi] = kalkulasi(2, 3);
// const [tambah, kurang, kali, bagi = "tidak ada"] = kalkulasi(2, 3);
// console.log(bagi);

// function kalkulasi(a, b) {
//     return {
//         tambah: a + b,
//         kurang: a - b,
//         kali: a * b,
//         bagi: a / b
//     }
// }

// const {kali, tambah, bagi, kurang} = kalkulasi(2, 3);
// console.log(kali);

// Destructuring function arguments
const player1 = {
    nama: "Cristiano Ronaldo",
    umur: 40,
    posisi: "LW",
    negara: "Portugal",
    skill: {
        gol: 450,
        assist: 500,
        shot: 1200
    }
}

// function cetakPlayer(player) {
//     return `Perkenalakan, nama saya ${player.nama}, saya bermain di posisi ${player.posisi} dan saya berasal dari ${player.negara}.`
// }

// console.log(cetakPlayer(player1));

function cetakPlayer({nama, posisi, negara, skill: {gol, assist, shot}}) {
    return `Perkenalakan, nama saya ${nama}, saya bermain di posisi ${posisi} dan saya berasal dari ${negara} dan jumlah gol saya ${gol}.`;
}

console.log(cetakPlayer(player1));