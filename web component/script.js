const template = document.createElement('template');
template.innerHTML = `
<style>
    .card {
        border: 1px solid black;
        display: flex;
        justify-content: left;
        padding: 10px;
        margin: 20px 0;
        border-radius: 5px;
        box-shadow: 0 0 5px 5px grey;
    }

    .info {
        // border: 1px solid blue;
        margin-left: 20px;
        display: flex;
        flex-direction: column;
    }

    p {
        margin: 10px 0;
    }

    @media screen and (max-width: 600px) {
        .card {
            flex-direction: column;
        }
    }
</style>
`;
class TodoList extends HTMLElement {
    constructor() { 
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
    async connectedCallback() {
        try {
            const URL = this.getAttribute('url');
          
            const response = await fetch(URL);
            console.log(typeof response);
            console.log(response)

            const data = await response.json();
            console.log(typeof data);
            console.log(data);
            
            let i = 0;

            data.forEach(e => {

                const card = document.createElement('div');
                card.className = 'card';

                const img = document.createElement('img');
                img.src = `https://xsgames.co/randomusers/assets/avatars/male/${i++}.jpg`;
                card.appendChild(img);

                const info = document.createElement('div');
                info.className = 'info';

                const p1 = document.createElement('p');
                p1.innerHTML = `<b>id: </b>${e.id}`;
                info.appendChild(p1);

                const p2 = document.createElement('p');
                p2.innerHTML = `<b>name: </b>${e.name}`;
                info.appendChild(p2);

                const p3 = document.createElement('p');
                p3.innerHTML = `<b>username: </b>${e.username}`;
                info.appendChild(p3);

                const p4 = document.createElement('p');
                p4.innerHTML = `<b>address: </b>${e.address.street} ${e.address.city} ${e.address.zipcode}`;
                info.appendChild(p4);

                const p5 = document.createElement('p');
                p5.innerHTML = `<b>phone: </b>${e.phone}`;
                info.appendChild(p5);

                const p6 = document.createElement('p');
                p6.innerHTML = `<b>website: </b>${e.website}`;
                info.appendChild(p6);

                const p7 = document.createElement('p');
                p7.innerHTML = `<b>company: </b>${e.company.name}`;
                info.appendChild(p7);

                card.appendChild(info);

                this.shadowRoot.appendChild(card);
            });
        } catch (error) {
            console.log(error);   
        }
    }
    disconnectedCallback() {
        
    }
}
customElements.define("todo-list", TodoList);
