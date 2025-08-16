let prioSelecetd = [false, false, false]
let repeatSelected = [false, false, false, false]
let isfav = false;
let repeatButtons = document.querySelectorAll('.repeatButtons button');
let prioButtons = document.querySelectorAll('.prioButtons button');
let currentPage = 'all_tasks'; 
let max_carousel_size = 6;
let sidebar_width = document.querySelector('.sidebar').offsetWidth;

function createTaskObject(title, date, imageData)
{
    var formData = {
        // "id": hidID,
        title: title,
        date: date,
        "imageData": imageData,
        favourite: isfav,
        repeat_daily: repeatSelected[0],
        repeat_weekly: repeatSelected[1], 
        repeat_alternative: repeatSelected[2], 
        repeat_weekends: repeatSelected[3],
        prio_high: prioSelecetd[0],
        prio_medium: prioSelecetd[1], 
        prio_low: prioSelecetd[2],
        "all_tasks": true 
    }
    return formData;
}

// appends data 
function saveFormData(formData, index) 
{
    const storedFormData = JSON.parse(localStorage.getItem('tasksList')) || [];
    if (index == ''){
        // let index = formData.id;
        // while (index >= 0 && index != storedFormData[index].id) index--;
        storedFormData.push(formData);
    }
    else {
        storedFormData[index] = formData;
    }
    localStorage.setItem('tasksList', JSON.stringify(storedFormData));
}


function saveImageInLS(imageFile, index, title, date)
{
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
        reader.addEventListener('load', (event) => {
            let imageData = event.target.result;
            console.log("image loaded");

            var formData = createTaskObject(title, date, imageData);
            saveFormData(formData, index);
            resolve(true);
        });

        reader.readAsDataURL(imageFile);
    })  
}

let myCarousel = document.querySelector('my-carousel');
myCarousel.displayCarousel();

// validates data and stores in local storage 
async function validate(e)
{
    let toReturn = true;
    e.preventDefault();

    let title = document.forms["myForm"]["title"].value;
    if (title == ''){
        toReturn = false;
        alert("invalid title");
    }

    let today = new Date();
    let max_date = new Date();
    max_date.setDate(today.getDate() + 30);
    let date = document.forms["myForm"]["date"].valueAsDate;
    
    if (date == null) {
        date = today;
    }
    else if (date.getDate() < today.getDate() || date > max_date){
        toReturn = false;
        alert("invalid date");
    }
    
    let index = document.forms["myForm"]["forID"].value;

    if (toReturn)
    {
        if (isfav)
        {
            myCarousel = document.querySelector('my-carousel');
            if (index != ''){
                myCarousel.updateCarousel(index, 'push');
            }
            else {
                myCarousel.updateCarousel('max', 'push');
            }
        }

        if (index != '' && !isfav)
        {
            myCarousel.updateCarousel(index, 'remove'); // will remove only if it exist in carousel 
        }
        
        const imageInput = document.querySelector("input[type='file']");
        if (imageInput.files.length != 0) 
        {
            const imageFile = imageInput.files[0];
            toReturn = false;
            // console.log("hi toReturn" + toReturn);
            toReturn = await saveImageInLS(imageFile, index, title, date);
            // console.log("hi toReturn" + toReturn);
            
        }
        else 
        {
            var formData = createTaskObject(title, date, false);
            saveFormData(formData, index);
        }
        return toReturn;
    }
    else {
        return false;
    }
}

myForm.addEventListener('submit', async (e) => {
    if (await validate(e)){
        // console.log("form validation successfull");
        updateCurrentPage();
    }
    else {
        console.log("invalid");
    }
    clearFields();
    myCarousel = document.querySelector('my-carousel');
    myCarousel.displayCarousel();
    myForm.style.display = 'none';
    document.querySelector("#myForm button[type='submit']").disabled = false;
});

function clearFields(){
    title = document.querySelector("input[type='text']");
    title.value = '';

    date = document.querySelector("input[type='date']");
    date.value = '';

    fav.classList.remove("selected");
    isfav = false;

    for (let i=0; i<repeatButtons.length; i++){
        repeatButtons[i].classList.remove('selected');
        repeatSelected[i] = false;
    }

    for (let i=0; i<prioButtons.length; i++){
        prioButtons[i].classList.remove('selected');
        prioSelecetd[i] = false;
    }

    const imageInput = document.querySelector("input[type='file']");
    imageInput.value = null;

    const displayImg = document.getElementById('displayImgID');
    displayImg.src = '';

    hidId = document.querySelector("input[type='hidden']");
    hidId.value = '';
}

function updateCurrentPage()
{
    // console.log("updating current page");
    let storedFormData = JSON.parse(localStorage.getItem('tasksList')) || [];
    document.getElementById('tasks-wrapper').innerHTML = '';
    document.getElementById('title').innerText = currentPage;

    let today = new Date().toISOString().substring(0,10);
    if (currentPage == "today")
    {
        // console.log(currentPage);
        let index = 0;
        storedFormData.forEach(task => {
            let taskDate = task["date"].substring(0,10);
            if (today == taskDate){   
                let e = document.createElement('to-do');
                e.id = index;
                document.getElementById('tasks-wrapper').appendChild(e);

                e.addEventListener('click', () => {
                    console.log("clicked on to do");
                })
            }
            index++;
        });
    }
    else if (currentPage == "nextWeek"){
        // console.log(currentPage);
        let next7 = new Date();
        next7.setDate(next7.getDate() + 7);

        today = new Date();
        let index = 0;
        storedFormData.forEach(task => {
            // let taskDate = JSON.parse(task["date"]);
            // let taskDate = task["date"];
            // const d = new Date("2022-03-25");
            let taskDate = new Date(task["date"].substring(0, 10));
            if (taskDate <= next7 && taskDate >= today){   
                let e = document.createElement('to-do');
                e.id = index;
                document.getElementById('tasks-wrapper').appendChild(e);
            }
            index++;
        });
    }
    else{
        // console.log(currentPage);
        let index = 0;
        storedFormData.forEach(task => {
            console.log(task);
            if (task[currentPage] == true){   
                let e = document.createElement('to-do');
                e.id = index;
                document.getElementById('tasks-wrapper').appendChild(e);
            }
            index++;
        });
    }
    
}

let navs = document.getElementsByTagName('li');
for (let i=0; i<navs.length; i++){
    navs[i].addEventListener('click', () => {
        currentPage = navs[i].id;
        selectSideBarButton(navs, i);
        updateCurrentPage();
    })
}
navs[0].classList.add('selected'); // initialization 

for (let i=0; i<prioButtons.length; i++){
    let e = prioButtons[i];
    e.addEventListener('click', () => {
        selectButton(prioButtons, prioSelecetd, i);
    })
}

for (let i=0; i<repeatButtons.length; i++){
    let e = repeatButtons[i];
    e.addEventListener('click', () => {
        selectButton(repeatButtons, repeatSelected, i);
    })
}

fav.addEventListener('click', () => {
    fav.classList.toggle('selected');
    if (fav.classList.contains('selected'))
        isfav = true;
    else 
        isfav = false;
})

function selectButton(btnArray, btnSelected, index){
    for (let i=0; i<btnArray.length; i++){
        if (i != index){
            btnArray[i].classList.remove('selected');
            btnSelected[i] = false;
        }
    }
    btnArray[index].classList.toggle('selected');
    btnSelected[index] = (btnSelected[index])? false: true;
    console.log(btnSelected);
}

function selectSideBarButton(btnArray, index){
    for (let i=0; i<btnArray.length; i++){
        if (i != index){
            btnArray[i].classList.remove('selected');
        }
    }
    btnArray[index].classList.toggle('selected');
}

updateCurrentPage();

document.getElementById("hamburger").addEventListener('click', () => {
    let dis = document.getElementsByClassName('sidebar')[0].style.display;
    console.log(dis);
    if (dis == 'block' || dis == ''){
        document.getElementsByClassName('sidebar')[0].style.display = 'none';
        document.getElementsByClassName('content')[0].style.marginLeft = '0px';
    }
    else {
        document.getElementsByClassName('sidebar')[0].style.display = 'block';
        document.getElementsByClassName('content')[0].style.marginLeft = sidebar_width+"px";
    }
})

addButton.addEventListener('click', () => {
    let dis = myForm.style.display;
    if (dis == 'none' || dis == '')
        myForm.style.display = 'block';
    else {
        myForm.style.display = 'none';
        document.querySelector("#myForm button[type='submit']").disabled = false;
        clearFields();
    }
})

cancelBtn.addEventListener('click', () => {
    myForm.style.display = 'none';
    document.querySelector("#myForm button[type='submit']").disabled = false;
    clearFields();
})





