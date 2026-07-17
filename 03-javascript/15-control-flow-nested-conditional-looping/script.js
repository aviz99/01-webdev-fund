// Javascript Control Flow - Nested Conditional Statement & Looping Statement

var s = "";

// Segitiga Terbalik
// for( var i = 0; i <= 10; i++ ) {
//     for( var j = 0; j <= i; j++ ) {
//         s += ""
//     }

//     for( var k = j; k <= 10; k++ ){
//         s += "*"
//     }
//     s += "\n";
// }

// Panah pergabungan segitiga atas dan segitiga bawah
// for( var i = 0; i < 10; i++ ) {
//     for( var j = 0; j <= i; j++ ) {
//         s += "*"
//     }
//     s += "\n";
// }

// for( var i = 10 - 1; i > 0; i-- ){
//     for(var j = 0; j < i; j++) {
//         s += "*"
//     }
//     s += "\n"
// }

// Segitiga Biasa
// for( var i = 1; i <= 5; i++ ) {
//     for( var j = i; j <= 5; j++ ) {
//         s += ""
//     }
//     for( var k = 1; k <= i; k++ ) {
//         s += "*"
//     }
//     for( var l = 1; l <= i - 1; l++ ) {
//         s += "*"
//     }
//     s += "\n";
// }

// Segitiga
// for(var i = 0; i < 5; i++) {
//     for( var j = 0; j <= i; j++ ) {
//         s += "*";
//     }
//     s += "\n"
// }

// Segitiga Terbalik Kebawah
for(var i = 5; i > 0; i--) {
    for( var j = 0; j < i; j++ ) {
        s += "*";
    }
    s += "\n"
}
console.log(s);