export class Task {
    public title: string;
    public date: Date;

    constructor(title: string, date: Date) {
        this.title = title;
        this.date = date;
    }   

    render(): HTMLElement {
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