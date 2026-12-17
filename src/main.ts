import { Task } from "./Task.js";

const tytulInput = document.querySelector('#tytulInput') as HTMLInputElement;
const dateInput = document.querySelector('#dataInput') as HTMLInputElement;
const dodajButton = document.querySelector('#dodajButton') as HTMLButtonElement;
const listaElement = document.querySelector('#lista') as HTMLElement;

let lista = [] as Task[];

function aktualizujZadanie(): void 
{
    listaElement.replaceChildren(...lista.map((zadanie) => zadanie.render()));
}

dodajButton.addEventListener("click", function() 
{
    const title = tytulInput.value.trim();
    const dateValue = dateInput.value;

    if(title === "" || dateValue ===""){
        alert("musisz wpisac tytul oraz wybrac date drogi panie");
        return;
    }

    lista.push(new Task(title, new Date(dateValue)));
    tytulInput.value = "";
    dateInput.value = "";
    aktualizujZadanie();
});