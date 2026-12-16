import Poet from "./Poet.js";

const poets = [
    new Poet("Мария Лесная", 3, true, "Пейзажная лирика"),
    new Poet("Иван Воздухан", 7, false, "Вентилятор")
];

for (const poet of poets) {
    poet.show();

    const item = document.createElement("li");
    item.textContent = [poet.name, poet.genre, "Книг: " + poet.bookCount,
        poet.isActive ? "Продолжает писать" : "Завершил творческую деятельность"
    ].join(" · ");
    document.querySelector("#poets").append(item);
}
