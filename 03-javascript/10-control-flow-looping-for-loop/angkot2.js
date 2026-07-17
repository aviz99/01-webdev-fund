// Javascript Control Flow - Pengulangan Looping For Statement Latihan 2 Juragan Angkot
var jmlAngkot = 10;
var angkotBeroperasi = 6;
var noAngkot = 1;

while( noAngkot <= angkotBeroperasi ) {
    console.log("Angkot No." + noAngkot + " beroperasi dengan baik.");
    noAngkot++;
}

for( var noAngkot = angkotBeroperasi + 1; noAngkot <= jmlAngkot; noAngkot++ ) {
    console.log("Angkot No." + noAngkot + " sedang tidak beroperasi.");
}