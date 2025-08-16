let t1 = document.createElement('template');
t1.innerHTML = `
    <h1></h1>
`;

class User extends HTMLElement {
     constructor(){
        super();
     }

     async connectedCallback(){
        this.attachShadow({ mode: 'open' });
        let cloneE = t1.content.cloneNode(true);
        cloneE.querySelector('h1').innerText = "yyyy";

        this.shadowRoot.appendChild(cloneE);
     }
}

customElements.define("user-1", User);
