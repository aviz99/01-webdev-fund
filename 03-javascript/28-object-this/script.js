// Javascript Object - This
// this adalah sebuah keyword spesial yang secara otomatis itu didefinisikan pada setiap function

// cara 1 - function declaration
function halo() {
    console.log(this);
}

this.halo();
// this mengembalikan object global.

// cara 2 - object literal
var obj = {a : 10, nama : "Ali Havizni"};
obj.halo = function() {
    console.log(this);
}
obj.halo();
// this mengembalikan object yang bersangkutan.

// cara 3 - constructor
function Sayhi() {
    console.log(this);
}
var obj1 = new Sayhi();
var obj2 = new Sayhi();
// this mengembalikan object yang baru dibuat ( instance ).