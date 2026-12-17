import { Task } from "./Task.js";
const tytulInput = document.querySelector('#tytulInput');
const dateInput = document.querySelector('#dataInput');
const dodajButton = document.querySelector('#dodajButton');
const listaElement = document.querySelector('#lista');
let lista = [];
function aktualizujZadanie() {
    listaElement.replaceChildren(...lista.map((zadanie) => zadanie.render()));
}
dodajButton.addEventListener("click", function () {
    const title = tytulInput.value.trim();
    const dateValue = dateInput.value;
    if (title === "" || dateValue === "") {
        alert("musisz wpisac tytul oraz wybrac date drogi panie");
        return;
    }
    lista.push(new Task(title, new Date(dateValue)));
    tytulInput.value = "";
    dateInput.value = "";
    aktualizujZadanie();
});
