export default class Author {
    #name;
    #bookCount;
    #isActive;
    #deleted = false;

    constructor(name, bookCount, isActive) {
        this.name = name;
        this.bookCount = bookCount;
        this.isActive = isActive;
    }

    _checkAccess() {
        if (this.#deleted) {
            throw new Error("Автор удалён");
        }
    }

    get name() {
        this._checkAccess();
        return this.#name;
    }

    set name(value) {
        this._checkAccess();
        if (typeof value !== "string" || !value.trim()) {
            throw new TypeError("Укажите имя автора");
        }
        this.#name = value.trim();
    }

    get bookCount() {
        this._checkAccess();
        return this.#bookCount;
    }

    set bookCount(value) {
        this._checkAccess();
        if (!Number.isSafeInteger(value) || value < 0) {
            throw new RangeError("Количество книг должно быть целым и неотрицательным");
        }
        this.#bookCount = value;
    }

    get isActive() {
        this._checkAccess();
        return this.#isActive;
    }

    set isActive(value) {
        this._checkAccess();
        if (typeof value !== "boolean") {
            throw new TypeError("Укажите true или false");
        }
        this.#isActive = value;
    }

    #publicationStatus() {
        return this.bookCount > 0 ? "Есть изданные книги" : "Книг пока нет";
    }

    show() {
        console.log("Автор:", this.name);
        console.log("Количество книг:", this.bookCount);
        console.log("Продолжает писать:", this.isActive);
        console.log(this.#publicationStatus());
    }

    // В JavaScript нельзя удалить чужие ссылки. Блокируем доступ через каждую из них.
    delete() {
        this._checkAccess();
        this.#deleted = true;
    }

    copy() {
        this._checkAccess();
        return this;
    }

    static clone(author) {
        return new Author(author.name, author.bookCount, author.isActive);
    }
}
