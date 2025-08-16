
function fillForm(storedFormData, index)
{
    let dis = myForm.style.display;
    if (dis == 'none' || dis == ''){
        myForm.style.display = 'block';
        document.querySelector("#myForm input[type='text']").value = storedFormData[index].title;
        let taskDate = new Date(storedFormData[index].date.substring(0, 10));
        document.querySelector("#myForm input[type='date']").valueAsDate = taskDate;

        // document.querySelector("#myForm input[type='hidden']").value = storedFormData[id].id;
        document.querySelector("#myForm input[type='hidden']").value = index;

        let favbtn = document.getElementById('fav');
        if (storedFormData[index].favourite){
            favbtn.classList.add('selected');
            isfav = true;
        }
        
        let btns = document.querySelectorAll('.prioButtons button')
        if (storedFormData[index].prio_high){
            selectButton(btns, prioSelecetd, 0);
        }
        else if (storedFormData[index].prio_medium){
            selectButton(btns, prioSelecetd, 1);
        }
        else if (storedFormData[index].prio_low){
            selectButton(btns, prioSelecetd, 2);
        }

        let repeat_btns = document.querySelectorAll('.repeatButtons button')
        if (storedFormData[index].repeat_daily){
            selectButton(repeat_btns, repeatSelected, 0);
        }
        else if (storedFormData[index].repeat_weekly){
            selectButton(repeat_btns, repeatSelected, 1);
        }
        else if (storedFormData[index].repeat_alternative){
            selectButton(repeat_btns, repeatSelected, 2);
        }
        else if (storedFormData[index].repeat_weekends){
            selectButton(repeat_btns, repeatSelected, 3);
        }

        const displayImg = document.getElementById('displayImgID');
        let imageData = storedFormData[index].imageData;
        if (imageData){
            displayImg.src = imageData;
        }
        else {
            console.log("some image error");
        }
    }
    else 
        myForm.style.display = 'none';
}

function deleteTask(storedFormData, index, directDelete)
{
    if (directDelete || confirm("Do u want to delete this task!")) {
        if (storedFormData[index].favourite)
        {
            let myCarousel1 = document.querySelector('my-carousel');
            myCarousel1.updateCarousel(index, 'remove');
            myCarousel1.displayCarousel();
        }
        storedFormData.splice(index, 1);
        localStorage.setItem('tasksList', JSON.stringify(storedFormData));
        updateCurrentPage();
    }
}

const toDoTemplate = document.createElement('template');
toDoTemplate.innerHTML = `
    <style>
        .myicons {
            height: 45px;
            color: green;
        }

        .myStar {
            height: 25px;
            color: green;
        }
        
        .task {
            display: flex;
            align-items: center;
            border: 2px solid var(--theme-color3);
            justify-content: space-between;
            position: relative;
            padding: 10px 10px;
            border-radius: 5px;
            font-size: 20px;
            font-family: sans-serif;
            font-weight: 500;
            background-color: var(--theme-color4);
        }
        
        .tasksWrapper {
            border: 1px solid red;
        }

        h3 {
            margin: 0;
        }

        .modify{
            display: none;
            position: absolute;     /* magic  */
            z-index: 5;
            top: -30%;
            right: 0;
        }

        .modify-btn {
            border-radius: 5px;
            border: 1px solid var(--theme-color3);
        }

        .modify-btn:hover {
            background-color: var(--theme-color3);
            color: var(--theme-color4);
        }
    </style>
        
    <div class="task">
        <img src="uncheck.png" alt="" class="myicons" id="tickIcon">
        <h3></h3>    
        <img src="star-regular.svg" alt="" class="myStar" id="favIcon"> 

        <div class="modify">
            <button id="edit" class="modify-btn">edit</button>
            <button id="delete" class="modify-btn">delete</button>
            <button id="view" class="modify-btn">view</button>
        </div>
    </div>
`;
{/* <i class="fa-regular fa-star"></i> */}
// <i class="fa-solid fa-star"></i>
class ToDo extends HTMLElement {
    constructor() 
    { 
        super();
        // console.log("to do reached");
    }
    async connectedCallback() 
    {
        try {
            this.attachShadow({ mode: 'open' }); 
            let index = this.getAttribute('id');
            const toDoClone = toDoTemplate.content.cloneNode(true);     // creating clone            

            let storedFormData = JSON.parse(localStorage.getItem('tasksList'));            

            // toDoClone.querySelector('h3').innerHTML = storedFormData[index].title + " : " + index;
            toDoClone.querySelector('h3').innerHTML = storedFormData[index].title;
            const favIcon =  toDoClone.getElementById('favIcon');
            if (storedFormData[index].favourite){
                favIcon.src = "star-solid.svg";
            }

            this.shadowRoot.appendChild(toDoClone);         // appending clone 
            

            myCarousel = document.querySelector('my-carousel');
            favIcon.addEventListener('click', () => {
                if (storedFormData[index].favourite){
                    storedFormData[index].favourite = false;
                    myCarousel.updateCarousel(index, 'remove');
                }
                else {
                    storedFormData[index].favourite = true;
                    myCarousel.updateCarousel(index, 'push');
                }
                saveFormData(storedFormData[index], index);
                updateCurrentPage();
                myCarousel.displayCarousel();
            })

            let tickIcon = this.shadowRoot.getElementById('tickIcon');
            tickIcon.addEventListener('click', () => {
                tickIcon.src = "check.png";
                setTimeout(() => {
                    deleteTask(storedFormData, index, true);
                }, 500);
            })

            
            const taskElement = this.shadowRoot.querySelector('.task');
            taskElement.addEventListener('mouseover', () => {
                const modify = this.shadowRoot.querySelector('.modify');
                modify.style.display = 'block';
            });
            taskElement.addEventListener('mouseout', () => {
                const modify = this.shadowRoot.querySelector('.modify');
                modify.style.display = 'none';
            });
            const view = this.shadowRoot.getElementById('view');
            view.addEventListener('click', () => {
                fillForm(storedFormData, index);
                document.querySelector("#myForm button[type='submit']").disabled = true; 
            });

            const del = this.shadowRoot.getElementById('delete');
            del.addEventListener('click', () => {
                deleteTask(storedFormData, index, false);
            });

            const edit = this.shadowRoot.getElementById('edit');
            edit.addEventListener('click', () => {
                fillForm(storedFormData, index);
            });

        } catch (error) {
            console.log(error);   
        }
    }



    disconnectedCallback() {
        
    }
}
customElements.define("to-do", ToDo);


function initializeWithSampleTodos() {
    const todo = {
        "title": "abc",
        "date": "2024-12-04T05:46:49.366Z",
        "imageData": false,
        "favourite": false,
        "repeat_daily": false,
        "repeat_weekly": false,
        "repeat_alternative": false,
        "repeat_weekends": false,
        "prio_high": false,
        "prio_medium": false,
        "prio_low": false,
        "all_tasks": true
    }
}




