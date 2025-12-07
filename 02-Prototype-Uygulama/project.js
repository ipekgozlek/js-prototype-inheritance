const cardBody = document.querySelectorAll(".card-body")[1];
const form= document.getElementById("film-form");
const titleElement= document.getElementById("title");
const directorElement= document.getElementById("director");
const urlElement= document.getElementById("url");
const clear= document.getElementById("clear-films");

//UI Objesi
const ui= new UI();

//Tüm eventleri yükleme
eventListeners();
function eventListeners() {
    cardBody.addEventListener("click", deleteFilm);
    form.addEventListener("submit", addFilm);
    document.addEventListener("DOMContentLoaded", loadAllFilms);
    clear.addEventListener("click", clearAllFilms);
} 
function clearAllFilms() {
    ui.clearAllFilmsFromUI();
    Storage.clearAllFilmsFromStorage();
    ui.displayMessages("Tüm filmler silindi...", "success");
}


function deleteFilm(e) {
    console.log(e.target);
    if (e.target.id === "delete-film") {
        ui.deleteFilmFromUI(e.target);
    }
    console.log(e.target);
}
function addFilm(e) {
    e.preventDefault(); //  Sayfanın yenilenmesini engeller
    const title = titleElement.value;
    const director = directorElement.value;
    const url = urlElement.value;
    if (title === "" || director === "" || url === "") {
        //Hata Mesajı
        ui.displayMessages("Tüm alanları doldurun...", "danger");
    } else {
        //Yeni Film
        const newFilm = new Film(title, director, url);

        //UI'a Film Ekleme
        ui.addFilmToUI(newFilm);

        Storage.addFilmToStorage(newFilm);
        

        ui.clearInputs(titleElement, directorElement, urlElement);
        ui.displayMessages("Film başarıyla eklendi...", "success");
    }   
};

function loadAllFilms() {
    let films =Storage.getFilmsFromStorage();
    ui.loadAllFilms(films);
}

// = [
//         { title: "Film 1", director: "Yönetmen 1", 
//             url: "https://upload.wikimedia.org/wikipedia/tr/thumb/3/36/Matrix-film.jpg/250px-Matrix-film.jpg" },
//         { title: "Film 2", director: "Yönetmen 2", 
//             url: "https://upload.wikimedia.org/wikipedia/tr/a/a3/MatrixRevolutions-DVDKapa%C4%9F%C4%B1.jpg" },
//     ];
//     ui.loadAllFilms(films); 