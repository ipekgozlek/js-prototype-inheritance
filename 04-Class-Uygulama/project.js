const cardBody = document.querySelectorAll(".card-body")[1];
const form= document.getElementById("film-form");
const titleElement= document.getElementById("title");
const directorElement= document.getElementById("director");
const urlElement= document.getElementById("url");
const clear= document.getElementById("clear-films");



//Tüm eventleri yükleme
eventListeners();
function eventListeners() {
    cardBody.addEventListener("click", deleteFilm);
    form.addEventListener("submit", addFilm);
    document.addEventListener("DOMContentLoaded", loadAllFilms);
    clear.addEventListener("click", clearAllFilms);
} 
function clearAllFilms() {
    UI.clearAllFilmsFromUI();
    Storage.clearAllFilmsFromStorage();
    UI.displayMessages("Tüm filmler silindi...", "success");
}


function deleteFilm(e) {
    console.log(e.target);
    if (e.target.id === "delete-film") {
        UI.deleteFilmFromUI(e.target);
    }
    console.log(e.target);
}
function addFilm(e) {
    e.preventDefault(); // Film ekle butonuna bastığında otomatik Sayfanın yenilenmesini engeller
    const title = titleElement.value;
    const director = directorElement.value;
    const url = urlElement.value;
    if (title === "" || director === "" || url === "") {
        //Hata Mesajı
        UI.displayMessages("Tüm alanları doldurun...", "danger");
    } else {
        //Yeni Film
        const newFilm = new Film(title, director, url);

        //UI'a Film Ekleme
        UI.addFilmToUI(newFilm);

        Storage.addFilmToStorage(newFilm);
        

        UI.clearInputs(titleElement, directorElement, urlElement);
        UI.displayMessages("Film başarıyla eklendi...", "success");
    }   
};

function loadAllFilms() {
    let films =Storage.getFilmsFromStorage();
    UI.loadAllFilms(films);
}
