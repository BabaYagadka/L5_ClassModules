import Author from "./Author.js";

export default class Poet extends Author {
    #genre;

    constructor(name, bookCount, isActive, genre) {
        super(name, bookCount, isActive);
        this.genre = genre;
    }

    get genre() {
        this._checkAccess();
        return this.#genre;
    }

    set genre(value) {
        this._checkAccess();
        if (typeof value !== "string" || !value.trim()) {
            throw new TypeError("Укажите жанр стихотворений");
        }
        this.#genre = value.trim();
    }

    show() {
        super.show();
        console.log("Жанр:", this.genre);
    }

    static clone(poet) {
        return new Poet(poet.name, poet.bookCount, poet.isActive, poet.genre);
    }
}
