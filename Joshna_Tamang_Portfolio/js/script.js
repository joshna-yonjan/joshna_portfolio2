// script.js for Joshna Portfolio
function submitForm(){
    let name=document.getElementById("name").value;
    let phone=document.getElementById("phone").value;
    let email=document.getElementById("email").value;

    if(name && phone && email){
        alert("Thank you, " + name + "! Your form has been submitted.");
    } else {
        alert("Please fill all fields.");
    }
}
