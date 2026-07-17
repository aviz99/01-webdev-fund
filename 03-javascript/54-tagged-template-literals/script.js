// Javascript Template Literals - Tagged Template Literals
// Tagged Template Literals adalah bentuk kompleks dari template literal yang memungkinkan kita untuk membaca template literals melalui sebuah function.
// strings buat ngambil string biasa
// ...values buat ngambil expression
// Penggunaan lain dari Tagged Template Literals :
// Escaping HTML Tags
// Translation & Internationalization
// Styled Components

// const nama = "Ali Havizni";
// const umur = 29;
// function coba(strings, ...values) {
//     // let result = '';
//     // strings.forEach((str, i) => {
//     //     result += `${str}${values[i] || ""}`;
//     // });
//     // return result;

//     return strings.reduce((result, str, i) => `${result}${str}${values[i] || ''}`, '');
// }

// const str = coba`Halo, nama saya ${nama}, umur saya adalah ${umur} tahun.`;
// console.log(str);

// Highlight
const nama = "Ali Havizni";
const umur = 29;
const email = "ahavizni@gmail.com"
function highlight(strings, ...values) {
    return strings.reduce((result, str, i) => `${result}${str}<span class="hl">${values[i] || ''}</span>`, '');
}

const str = highlight`Halo, nama saya ${nama}, umur saya adalah ${umur} tahun, email saya ${email}`;
// console.log(str);
document.body.innerHTML = str;