// Javascript ES6 - Fetch
// fetch() adalah sebuah method pada API js modern ES6 untuk mengambil resources atau sumber dari jaringan dan mengembalikan dalam bentuk promise yang selesai (fullfilled) ketika ada response yang tersedia.
// fetch(resources, init);
// resources = URL, Request Object.
// URL = alamat dari sumber yang kita ambil.
// Request Object = representasi permintaan sumber.
// init opsional didalamnya kita bisa kasih konfigurasi tambahan pada sebuah request berbentuk object.
// method, headers, body, mode, cache, referrer, referrerPolicy, integrity, keepalive, signal.
// response mengembalikan hasil dari fetch nya berupa promise.
// didalam response ada 2 property dan method.
// property isinya = headers, ok, redirected, status, statusText, type, url, body.
// method isinya = clone(), error(), redirect(), blob(), formData(), json(), text().
const searchButton = document.querySelector(".search-button");
searchButton.addEventListener("click", function() {
    // Ambil cards dan tampilkan
    const inputKeyword = document.querySelector(".input-keyword");
    fetch("http://www.omdbapi.com/?apikey=f76ec261&s=" + inputKeyword.value)
     .then(response => response.json())
     .then(response => {
        const movies = response.Search;
        let cards = "";
        movies.forEach(m => cards += showCards(m));
        const movieContainer = document.querySelector(".movie-container");
        movieContainer.innerHTML = cards;

        //  Ambil Modal Box Show Detail ketika diklik tombol nya tampilkan
        const modalDetailButton = document.querySelectorAll(".modal-detail-button");
        modalDetailButton.forEach(btn => {
            btn.addEventListener("click", function(){
                const imdbid = this.dataset.imdbid;
                fetch("http://www.omdbapi.com/?apikey=f76ec261&i=" + imdbid)
                 .then(response => response.json())
                 .then(response => {
                    const movieDetail = showMovieDetail(response);
                    const modalBody = document.querySelector(".modal-body");
                    modalBody.innerHTML = movieDetail;
                 });
            });
        });
     });

});

// Menampilkan tiap - tiap card beserta poster film nya
function showCards(m) {
    return `<div class="col-md-4 my-5">
                <div class="card">
                    <img src="${m.Poster}" class="card-img-top">
                        <div class="card-body">
                            <h5 class="card-title">${m.Title}</h5>
                            <h6 class="card-subtitle mb-2 text-muted">${m.Year}</h6>
                            <a href="#" class="btn btn-primary modal-detail-button" data-toggle="modal" data-target="#movieDetailModal" data-imdbid="${m.imdbID}">Show Details</a>
                        </div>
                </div>
            </div>`;
}

// Menampilkan ketika mengklik tombol Show Details
function showMovieDetail(m) {
    return `<div class="container-fluid">
                <div class="row">
                    <div class="col-md-3">
                        <img src="${m.Poster}" class="img-fluid">
                    </div>
                    <div class="col-md">
                        <ul class="list-group">
                            <li class="list-group-item"><h4>${m.Title} (${m.Year})</h4></li>
                            <li class="list-group-item"><strong>Director : </strong>${m.Director}</li>
                            <li class="list-group-item"><strong>Actors : </strong>${m.Actors}</li>
                            <li class="list-group-item"><strong>Writer : </strong>${m.Writer}</li>
                            <li class="list-group-item"><strong>Plot : </strong> <br> ${m.Plot}</li>
                        </ul>
                    </div>
                </div>
            </div>`;
}