export class Task {
    title;
    date;
    constructor(title, date) {
        this.title = title;
        this.date = date;
    }
    render() {
        const div = document.createElement('div');
        div.className = 'task';
        const titleElement = document.createElement('h2');
        titleElement.textContent = this.title;
        const dateElement = document.createElement('p');
        dateElement.textContent = this.date.toDateString();
        div.appendChild(titleElement);
        div.appendChild(dateElement);
        return div;
    }
}
