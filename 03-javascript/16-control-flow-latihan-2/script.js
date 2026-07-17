// Javascript - Control Flow Latihan 2 Membuat Game Suwit Jawa

var tanya = true;

while( tanya == true ) {
    
    // Menangkap pilihan player
    var p = prompt("Pilih : gajah, semut, orang");

    // Menangkap pilihan computer
    // Membangkitkan / mengenerate bilangan random
    var comp = Math.random();

    if( comp < 0.34  ) {
        comp = "gajah";
    } else if( comp >= 0.34 && comp <= 0.67 ) {
        comp = "orang";
    } else {
        comp = "semut";
    }
    console.log(comp);

    var hasil = "";
    // Menentukan rules
    if( p == comp ) {
        hasil = "SERI";
    } else if( p == "gajah" ) {
        hasil = ( comp == "orang" ) ? "MENANG" : "KALAH";
    } else if( p == "orang" ) {
        hasil = ( comp == "gajah" ) ? "KALAH" : "MENANG";
    } else if( p == "semut" ) {
        hasil = ( comp == "orang" ) ? "KALAH" : "MENANG";
    } else {
        hasil = "Memasukkan pilihan yang salah."
    }

    // Tampilkan hasilnya
    alert("Kamu memilih : " + p + " & Komputer memilih : " + comp + "\nmaka hasil nya adalah : " + hasil);

    tanya = confirm("Mau main lagi ?");
}
alert("Terima kasih sudah bermain.")