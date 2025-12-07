class Storage {
    static getFilmsFromStorage() {
        let films;

        if (localStorage.getItem("films") === null) {
            films = [];
        } else {
            films = JSON.parse(localStorage.getItem("films"));
        }

        return films;
    }
    static addFilmToStorage(newFilm) {
        let films = Storage.getFilmsFromStorage();
        films.push(newFilm);
        localStorage.setItem("films", JSON.stringify(films));
    }
    static deleteFilmFromStorage(title) {
        let films = Storage.getFilmsFromStorage();

        films = films.filter(film => film.title !== title);

        localStorage.setItem("films", JSON.stringify(films));
    }
    static clearAllFilmsFromStorage() {
        localStorage.removeItem("films");
    }   
}
