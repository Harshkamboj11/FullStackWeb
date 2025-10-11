{
    let btn = document.getElementById("submit")
    let name = document.getElementById("name")
    let email = document.getElementById("email")
    let text = document.getElementById("text")
    btn.addEventListener("click", () => {
        if(name.value !== "" && email.value !== ""&& text.value !== ""){
            alert("Your form is submitted")
        } 
        else{
            alert("Please check the form again")
        }
    })

}