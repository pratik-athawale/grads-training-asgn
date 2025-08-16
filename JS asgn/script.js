const entries = [];
let spans = document.querySelectorAll("span");

console.log("in js file");

let validate = (e) =>{
  console.log("we rae validating ");
  e.preventDefault();
  toReturn = true;
  let arr = document.forms["detailsForm"];
  
  let fname = arr["first_name"].value;
  console.log(fname);
  if (fname == ""){
    toReturn = false;
    spans[0].innerText = "first name can't be empty";
  }
    
  let lname = arr["last_name"].value;
  if (lname == ""){
    toReturn = false;
    spans[1].innerText = "last name can't be empty";
  }
    
  let age = arr["age"].value - "0";
  if (age < 18){
    toReturn = false;
    spans[2].innerText = "minimum age is 18";
  }
    
  let mobile = arr["mobile"].value;
  if (mobile.length != 10){
    toReturn = false;
    spans[3].innerText = "invalid mobile number";
  }
  
  if (toReturn){
    entries.push({ fname, lname, age, mobile });
  }
    
  console.log("returned : " + toReturn);
  return toReturn;
}

let cleanFields = () => {
  fields = document.querySelectorAll("#detailsForm input");
  for (let i=0; i<=fields.length-2; i++){
    fields[i].value = '';
    spans[i].innerText = ''; 
  }
}


function updateTable() {
    const tableBody = document.querySelector('#entriesTable tbody');

    tableBody.innerHTML = '';

    entries.forEach((entry) => {
        const row = tableBody.insertRow();
        const cell1 = row.insertCell(0);
        const cell2 = row.insertCell(1);
        const cell3 = row.insertCell(2);
        const cell4 = row.insertCell(3);

        cell1.textContent = entry.fname;
        cell2.textContent = entry.lname;
        cell3.textContent = entry.age;
        cell4.textContent = entry.mobile;
    });
}

document.getElementById('detailsForm').addEventListener('submit', (e) => {
  if (validate(e)){
    cleanFields();
    updateTable();
  }
});

