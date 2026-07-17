var tanya = true;
while(tanya == true){
    alert("Selamat Datang Di Tebak Angka Anda harus menebak angka dari 1 - 10\nKamu memiliki 3 kesempatan.")
    var comp = Math.round(Math.random() * 10); 
    for( var i = 3; i > 0; i-- ) {
        var p = prompt("Masukkan angka :\nKesempatan anda: " + i);
        var hasil = "";
        if( p > comp ) {
            hasil = "Angka yang anda masukkan TERLALU TINGGI\nSisa kesempatan anda adalah : " + (i - 1);
        } else if( p < comp ) {
            hasil = "Angka yang anda masukkan TERLALU RENDAH\nSisa kesempatan anda adalah : " + ( i - 1);
        } else {
            hasil = "Angka yang anda masukkan BENAR";
        }

        if( p == comp ) {
            alert("Anda memasukkan angka : " + p + "\n" + hasil);
            break;
        } else if( p <= comp || player >= comp ) {
            alert("Anda memasukkan angka : " + p + "\n" + hasil);
        } else {
            alert("Masukkan angka 1 sampai dengan 10.");
        }
    }
    tanya = confirm("Mau main lagi ?");

}
alert("Terima kasih sudah bermain.");
