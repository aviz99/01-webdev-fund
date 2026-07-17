// Javascript Function - Rest Parameter
// Rest Parameter adalah sesuatu merepresentasikan argument pada function dengan jumlah yang tidak terbatas menjadi sebuah array.

// function myFunc(a, b, ...myArgs) {
//     return `a = ${a}, b = ${b}, myArgs = ${myArgs}`;
// }

// function myFunc(...myArgs) {
//     return `myArgs = ${myArgs}`;
// }

// function myFunc(...myArgs) {
//     return myArgs;
// }

// function myFunc() {
//     return Array.from(arguments);
// }

// function myFunc() {
//     return [...arguments];
// }

// console.log(myFunc(1, 2, 3, 4, 5));

// function jumlahkan(...angka) {
    // let total = 0;
    // for(const a of angka) {
    //     total += a;
    // }
    // return total;
    // return angka.reduce((a, b) => a + b);
// }

// console.log(jumlahkan(1, 2, 3, 4, 5));

// Array destructuring
// const kelompok1 = ["Ali", "Lala", "Thahirah", "Indah"];
// const [ketua, wakil, ...anggota] = kelompok1;
// console.log(anggota);

// Object destructuring
// const keluarga = {
//     suami: "Ali Havizni",
//     istri: "Lala",
//     anak1: "Kelly",
//     anak2: "Anggara",
//     anak3: "Merry",
//     anak4: "Toni"
// }

// const {suami, istri, ...anak} = keluarga;
// console.log(anak);

// Filtering
function filterBy(type, ...values) {
    return values.filter(v => typeof v === type);
}

console.log(filterBy("boolean", 1, 2, "Ali", true, 10, false, "Lala"));