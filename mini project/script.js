let ffns = [], visas = [], clubs = [];

function clearFFNFields(){
    document.getElementById('airline-name').value = '';
    document.getElementById('ffn').value = '';
    let spans = document.querySelectorAll('#ffn-details span');
    spans.forEach((span) => {
        span.innerHTML = '';
    })
}

function updateFFNTable() {
    const tableBody = document.querySelector('#ffn-table tbody');
    tableBody.innerHTML = '';

    ffns.forEach((entry, i) => {
        console.log(entry)
        const row = tableBody.insertRow();

        const cell1 = row.insertCell(0);
        const cell2 = row.insertCell(1);
        const cell3 = row.insertCell(2);
        const cell4 = row.insertCell(3);

        cell1.textContent = i+1;
        cell2.textContent = entry.airline_name;
        cell3.textContent = entry.ffn;
        // cell4.innerHTML = "<button type='button'>delete</button>";

        let btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'delete';
        btn.addEventListener('click', () => {
            console.log('clicked ' + i);
            ffns.splice(i, 1);
            updateFFNTable();
        })
        cell4.appendChild(btn);
    });
}

function validateFFN(){
    let toReturn = true;
    let airline_name = document.getElementById('airline-name').value;
    let ffn = document.getElementById('ffn').value;
    let spans = document.querySelectorAll('#ffn-details span');

    let msg = isSpaceAlphabetic(airline_name);
    if (msg != 'true'){
        toReturn = false;
        spans[0].innerHTML = msg;
    }
    else {
        spans[0].innerHTML = '';
    }

    msg = isAlphaNumeric(ffn);
    if (msg != 'true'){
        toReturn = false;
        spans[1].innerHTML = msg;
    }
    else {
        spans[1].innerHTML = '';
    }

    if (toReturn){
        ffns.push({airline_name:airline_name, ffn:ffn});
    }

    return toReturn;
}

let ffn_add = document.getElementById('ffn-add');
ffn_add.addEventListener('click', () => {
    if (validateFFN()){
        updateFFNTable();
        clearFFNFields();
    }
})
//-----------
function clearClubFields(){
    document.getElementById('club-name').value = '';
    document.getElementById('membership-no').value = '';
    let spans = document.querySelectorAll('#club-details span');
    spans.forEach((span) => {
        span.innerHTML = '';
    })
}

function updateClubTable() {
    const tableBody = document.querySelector('#club-table tbody');
    tableBody.innerHTML = '';

    clubs.forEach((entry, i) => {
        console.log(entry)
        const row = tableBody.insertRow();

        const cell1 = row.insertCell(0);
        const cell2 = row.insertCell(1);
        const cell3 = row.insertCell(2);
        const cell4 = row.insertCell(3);

        cell1.textContent = i+1;
        cell2.textContent = entry.club_name;
        cell3.textContent = entry.membership_no;

        let btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'delete';
        btn.addEventListener('click', () => {
            console.log('clicked ' + i);
            clubs.splice(i, 1);
            updateClubTable();
        })
        cell4.appendChild(btn);
    });
}

function validateMemberShip(){
    let toReturn = true;
    let club_name = document.getElementById('club-name').value;
    let membership_no = document.getElementById('membership-no').value;
    let spans = document.querySelectorAll('#club-details span');

    if (club_name == ''){
        toReturn = false;
        spans[0].innerHTML = 'Please Enter Club Name';
    }
    else {
        spans[0].innerHTML = '';
    }
    if (membership_no == ''){
        toReturn = false;
        spans[1].innerHTML = 'Please Enter Membership No';
    }
    else {
        spans[1].innerHTML = '';
    }

    if (toReturn){
        clubs.push({club_name:club_name, membership_no:membership_no});
    }

    return toReturn;
}

let membership_add = document.getElementById('membership-add');
membership_add.addEventListener('click', () => {
    if (validateMemberShip()){
        updateClubTable();
        clearClubFields();
    }
})

//-----------
function updateVisaTable() {
    const tableBody = document.querySelector('#visa-table tbody');
    tableBody.innerHTML = '';

    visas.forEach((entry, i) => {
        console.log(entry)
        const row = tableBody.insertRow();

        const cell1 = row.insertCell(0);
        const cell2 = row.insertCell(1);
        const cell3 = row.insertCell(2);
        const cell4 = row.insertCell(3);
        const cell5 = row.insertCell(4);
        const cell6 = row.insertCell(5);

        cell1.textContent = i+1;
        cell2.textContent = entry.visa_type;
        cell3.textContent = entry.issuing_counry;
        cell4.textContent = entry.visa_number;
        cell5.textContent = entry.visa_date;
        let btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'delete';
        btn.addEventListener('click', () => {
            console.log('clicked ' + i);
            visas.splice(i, 1);
            updateVisaTable();
        })
        cell6.appendChild(btn);
    });
}

function clearVisaFields(){
    document.getElementById("visa-type").value = '';
    document.getElementById("issuing-country").value = '';
    document.getElementById('visa-number').value = '';
    document.getElementById('visa-date').value = null;
    let spans = document.querySelectorAll('#visa-details span');
    spans.forEach((span) => {
        span.innerHTML = '';
    })
}

function valiadteVisaNumber(visa_number){
    if (visa_number != ''){
        return 'true';
    }
    else {
        return "visa number cant be empty";
    }
}

function validateVisa(){

    let toReturn = true;
    let spans = document.querySelectorAll('#visa-details span');

    let visa_type = document.getElementById("visa-type");
    visa_type = visa_type.options[visa_type.selectedIndex].text;
    if (visa_type == 'Select Visa Type'){
        toReturn = false;
        spans[0].innerHTML = 'Please select visa type';
    }
    else {
        spans[0].innerHTML = '';
    }

    let issuing_counry = document.getElementById("issuing-country");
    issuing_counry = issuing_counry.options[issuing_counry.selectedIndex].text;
    if (issuing_counry == 'Select'){
        toReturn = false;
        spans[1].innerHTML = 'Please select  issuing country';
    }
    else {
        spans[1].innerHTML = '';
    }

    let visa_number = document.getElementById('visa-number');
    visa_number = visa_number.value;
    let msg = valiadteVisaNumber(visa_number);
    if (msg != 'true'){
        toReturn = false;
        spans[2].innerHTML = msg;
    }
    else {
        spans[2].innerHTML = '';
    }

    let visa_date = document.getElementById('visa-date');
    visa_date = visa_date.valueAsDate;
    if (visa_date == '' || visa_date < new Date()){
        toReturn = false;
        spans[3].innerHTML = 'Please use valid visa'
    }
    else {
        visa_date = visa_date.toISOString().substring(0, 10);
        spans[3].innerHTML = ''
    }

    if (toReturn){
        visas.push({visa_type:visa_type, issuing_counry:issuing_counry, visa_number:visa_number, visa_date:visa_date});
    }

    return toReturn;
}


let visa_add = document.getElementById('visa-add');
visa_add.addEventListener('click', () => {

    if (validateVisa()){
        updateVisaTable();
        clearVisaFields();
    }
})
//--------------

function valiadtePassport(passport){
    if (passport != ''){
        return 'true';
    }
    else {
        return "Passport cant be empty";
    }
}
function validateForm(){
    let toReturn = true;

    // validate passport
    let spans = document.querySelectorAll("#passport-details span");
    passport_no = document.forms["travelProfileForm"]['passport'].value;
    let msg = valiadtePassport(passport_no);
    if (msg != 'true'){
        toReturn = false;
        spans[0].innerHTML = msg;
    }
    else {
        spans[0].innerHTML = '';
    }

    let passport_date = document.forms["travelProfileForm"]['passport-date'].valueAsDate;
    if (passport_date == '' || passport_date < new Date()){
        toReturn = false;
        spans[1].innerHTML = 'Please use valid passport'
    }
    else {
        spans[1].innerHTML = '';
    }


    // validate food radio
    let radioButtons = document.getElementsByName('food');
    let noneChecked = true;
    for (let radio of radioButtons) {
        if (radio.checked) {
            noneChecked = false;
        }
    }
    if (noneChecked){
        document.querySelector('#food-details span').innerHTML = 'please choose preferred food type';
        toReturn = false;
    }
    else {
        document.querySelector('#food-details span').innerHTML = '';
    }

    // validate personal details
    let spans1 = document.querySelectorAll("#personal-details span");
    let emp_name = document.forms["travelProfileForm"]['emp-name'].value;
    let emp_id = document.forms["travelProfileForm"]['emp-id'].value;
    let emp_email = document.forms["travelProfileForm"]['emp-email'].value;
    let emp_pemail = document.forms["travelProfileForm"]['emp-pemail'].value;
    let emp_phone = document.forms["travelProfileForm"]['emp-phone'].value;
    let emp_aadhar = document.forms["travelProfileForm"]['emp-aadhar'].value;
    let emp_birth = document.forms["travelProfileForm"]['emp-birth'].valueAsDate;
    let emp_adr = document.forms["travelProfileForm"]['emp-adr'].value;

    let msg1 = isSpaceAlphabetic(emp_name);
    if (msg1 != 'true') {
        toReturn = false;
        spans1[0].textContent = msg1;
    }
    else {
        spans1[0].innerHTML = '';
    }
    if (emp_id == '') {
        toReturn = false;
        spans1[1].innerHTML = 'Enter valid id';
    }
    else {
        spans1[1].innerHTML = '';
    }
    if (emp_email == '') {
        toReturn = false;
        spans1[2].innerHTML = 'Enter valid email';
    }
    else {
        spans1[2].innerHTML = '';
    }
    if (emp_pemail == '') {
        toReturn = false;
        spans1[3].innerHTML = 'Enter valid personal email';
    }
    else {
        spans1[3].innerHTML = '';
    }
    if (emp_phone.length != 10 || isNumeric(emp_phone) != 'true') {
        toReturn = false;
        spans1[4].innerHTML = 'Enter valid phone number';
    }
    else {
        spans1[4].innerHTML = '';
    }
    if (emp_aadhar.length != 12 || isNumeric(emp_phone) != 'true') {
        toReturn = false;
        spans1[5].innerHTML = 'Enter valid aadhar card number';
    }
    else {
        spans1[5].innerHTML = '';
    }
    if (emp_birth < new Date()) {
        toReturn = false;
        spans1[6].innerHTML = 'Enter valid birth date';
    }
    else {
        spans1[6].innerHTML = '';
    }
    if (emp_adr == '') {
        toReturn = false;
        spans1[7].innerHTML = 'Enter valid address';
    }
    else {
        spans1[7].innerHTML = '';
    }

    // validate emergency contact
    let spans2 = document.querySelectorAll("#emergency-details span");
    let emergency_name = document.forms["travelProfileForm"]['emergency-name'].value;
    let emergency_phone = document.forms["travelProfileForm"]['emergency-phone'].value;

    msg1 = isSpaceAlphabetic(emergency_name);
    if (msg1 != 'true') {
        toReturn = false;
        spans2[0].innerHTML = msg1;
    }
    else {
        spans2[0].innerHTML = '';
    }
    if (emergency_phone.length != 10 || isNumeric(emp_phone) != 'true') {
        toReturn = false;
        spans2[1].innerHTML = 'Enter valid phone number';
    }
    else {
        spans2[1].innerHTML = '';
    }

    return toReturn;
}

function clearFormFields(){
    let spans = document.querySelectorAll("#passport-details span");
    let spans1 = document.querySelectorAll("#personal-details span");
    let spans2 = document.querySelectorAll("#emergency-details span");

    spans.forEach((span) => {
        span.innerHTML = '';
    })
    spans1.forEach((span) => {
        span.innerHTML = '';
    })
    spans2.forEach((span) => {
        span.innerHTML = '';
    })

    document.querySelector('#food-details span').innerHTML = '';
}

travelProfileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm()){
        alert("form submitted successfully");
        console.log("form submitted successfully");
        clearFormFields();
    }
})

cancel_btn = document.getElementById('cancel-btn');
cancel_btn.addEventListener('click', () => {
    clearFormFields();
    clearFFNFields();
    clearClubFields();
    clearVisaFields();
})


//----------- VALIDATION FUNCTIONS ------------
function isAlphaNumeric(str){
    if (str.length == 0) return "field cant be empty";
    let msg = 'true';
    for (let i=0; i<str.length; i++){
        let c = str.charAt(i);
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            continue;
        }
        else if (c >= '0' && c <= '9') {
            continue;
        }
        else {
            msg = "invalid input, cant enter special characters";
            break;
        }
    }
    return msg;
}

function isNumeric(str){
    if (str.length == 0) return "field cant be empty";
    let msg = 'true';
    for (let i=0; i<str.length; i++){
        let c = str.charAt(i);
        if (c >= '0' && c <= '9') {
            continue;
        }
        else if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            msg = "invalid input, cant enter alphabets";
            break;
        }
        else {
            msg = "invalid input, cant enter special characters";
            break;
        }
    }
    return msg;
}

function isAlphabetic(str){
    if (str.length == 0) return "field cant be empty";
    let msg = 'true';
    for (let i=0; i<str.length; i++){
        let c = str.charAt(i);
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            continue;
        }
        else if (c >= '0' && c <= '9') {
            msg = "invalid input, cant enter numbers";
            break;
        }
        else {
            msg = "invalid input, cant enter special characters";
            break;
        }
    }
    return msg;
}
//----------------
function isSpaceAlphabetic(str){
    if (str.length == 0) return "field cant be empty";
    let msg = 'true';
    for (let i=0; i<str.length; i++){
        let c = str.charAt(i);
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            continue;
        }
        else if (c == ' ') {
            continue;
        }
        else if (c >= '0' && c <= '9') {
            msg = "invalid input, cant enter numbers";
            break;
        }
        else {
            msg = "invalid input, cant enter special characters";
            break;
        }
    }
    return msg;
}
//----------------
