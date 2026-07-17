// Javascript ES6 - Async & Await
// Async (Asynchronous Function) adalah sebuah function yang bekerja secara asynchronous (melalui event loop), yang menghasilkan (implisit) promise sebagai return value-nya, tapi cara penulisan code-nya menggunakan penulisan yang synchronous (standard).
// Fungsi yang berjalan secara asynchronous,
// Menghasilkan (implisit) promise,
// Cara penulisan nya sama seperti synchronous function (function biasa).
// Sebuah async function dapat memiliki keyword await didalamnya untuk memberhentikan sementara eksekusi fungsinya sambil menunggu promise-nya selesai.

// const coba = new Promise(resolve => {
//     setTimeout(() => {
//         resolve("selesai")
//     }, 2000);
// });
// console.log(coba);
// coba.then(() => console.log(coba));

function cobaPromise() {
    return new Promise((resolve, reject) => {
     const waktu = 5000;
     if(waktu < 5000) {
        setTimeout(() => {
            resolve("selesai")
        }, waktu);
     } else {
        reject("lambat lu kayak prabowo!!!");
     }
  });
}

// const coba = cobaPromise();
// coba
//  .then(() => console.log(coba))
//  .catch(() => console.log(coba));

// async function cobaAsync() {
//     const coba = await cobaPromise();
//     console.log(coba);
// }

// cobaAsync();

async function cobaAsync() {
    try {
      const coba = await cobaPromise();
      console.log(coba);
    } catch(error) {
        console.log(error);
    }
}

cobaAsync();