// Javascript - Getter & Setter
// Getter & Setter adalah kemampuan membuat function yang berbeda untuk mengambil data (Getter) dan mengubah data (Setter) pada sebuah property Object.
// Dengan menggunakan Getter & Setter, kita bisa melakukan hal apapun dalam function sebelum sebuah property di akses atau diubah, misal menambah validasi dll.

// Getter
const person = {
    firstName: "Ali",
    lastName: "Havizni",
    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    // Setter
    set fullName(value) {
        const array = value.split(" ");
        this.firstName = array[0];
        this.lastName = array[1];
    }
}
// console.log(person.fullName);
person.fullName = "Abdul Malik";
console.table(person);

person.fullName = "Tresna Tabah";
console.table(person);

person.fullName = "Naufal Ariq";
console.table(person);