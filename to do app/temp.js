// let prioSelecetd = [false, false, false]
// let repeatSelected = [false, false, false, false]
// let isfav = false;
// let repeatButtons = document.querySelectorAll('.repeatButtons button');
// let prioButtons = document.querySelectorAll('.prioButtons button');
// let currentPage = 'all_tasks'; 
// let max_carousel_size = 6;
// let sidebar_width = document.querySelector('.sidebar').offsetWidth;


// function createTaskObject(title, date, imageData)
// {
//     var formData = {
//         // "id": hidID,
//         title: title,
//         date: date,
//         "imageData": imageData,
//         favourite: isfav,
//         repeat_daily: repeatSelected[0],
//         repeat_weekly: repeatSelected[1], 
//         repeat_alternative: repeatSelected[2], 
//         repeat_weekends: repeatSelected[3],
//         prio_high: prioSelecetd[0],
//         prio_medium: prioSelecetd[1], 
//         prio_low: prioSelecetd[2],
//         "all_tasks": true 
//     }
//     return formData;
// }


// function saveFormData(formData, index) 
// {
//     const storedFormData = JSON.parse(localStorage.getItem('tasksList')) || [];
//     if (index == ''){
//         storedFormData.push(formData);
//     }
//     else {
//         storedFormData[index] = formData;
//     }
//     localStorage.setItem('tasksList', JSON.stringify(storedFormData));
// }


// function saveImageInLS(imageFile, index, title, date)
// {
//     const reader = new FileReader();
//     return new Promise((resolve, reject) => {
//         reader.addEventListener('load', (event) => {
//             let imageData = event.target.result;
//             var formData = createTaskObject(title, date, imageData);
//             saveFormData(formData, index);
//             resolve(true);
//         });

//         reader.readAsDataURL(imageFile);
//     })  
// }


// // validates data and stores in local storage 
// async function validate(e)
// {
//     let toReturn = true;
//     e.preventDefault();

//     let title = document.forms["myForm"]["title"].value;
//     if (title == ''){
//         toReturn = false;
//         alert("invalid title");
//     }

//     let today = new Date();
//     let max_date = new Date();
//     max_date.setDate(today.getDate() + 30);
//     let date = document.forms["myForm"]["date"].valueAsDate;
    
//     if (date == null) {
//         date = today;
//     }
//     else if (date.getDate() < today.getDate() || date > max_date){
//         toReturn = false;
//         alert("invalid date");
//     }
    
//     let index = document.forms["myForm"]["forID"].value;

//     if (toReturn)
//     {   
//         const imageInput = document.querySelector("input[type='file']");
//         if (imageInput.files.length != 0) 
//         {
//             const imageFile = imageInput.files[0];
//             toReturn = false;
//             // console.log("hi toReturn" + toReturn);
//             toReturn = await saveImageInLS(imageFile, index, title, date);
//             console.log("object with image saved");
//         }
//         else 
//         {
//             var formData = createTaskObject(title, date, false);
//             saveFormData(formData, index);
//             // return true;
//         }
//         console.log("returnighg");
//         return toReturn;
//     }
//     else {
//         return false;
//     }
// }

// myForm.addEventListener('submit', (e) => {
//     if (validate(e)){
//         console.log("form validation successfull");
//         updateCurrentPage();
//     }
//     else {
//         console.log("invalid entries");
//     }
// });
