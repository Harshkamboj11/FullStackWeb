// Toggle dark mode

{
    let btn = document.getElementById("themeToggle")
    let body = document.body
    let card = document.getElementById("features")
    btn.addEventListener("click", () => {
        body.classList.toggle("dark-mode")
        body.style.transition = "ease 0.3s all"
        if(btn.classList.toggle("dark-mode")){
            btn.textContent = "☀️"
        }
        else{
            btn.textContent = "🌛"
        }
    })
}

{
    let cards = document.getElementsByClassName("card")
    async function getData() {
  let url = 'https://fakestoreapi.com/products?limit=3'
  let rawData = await fetch(url)
  let data = await rawData.json()

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(data)
    })
  })
}

getData().then((products) => {
  for (let i = 0; i < cards.length; i++) {
    cards[i].innerHTML = `
      <div class="loader"></div>
    `;
  }

  setTimeout(() => {
    for (let i = 0; i < cards.length; i++) {
      cards[i].innerHTML = `
        <h1>Id = ${products[i].id}</h1>
        <p>Title = ${products[i].title}</p>
        <h3 style="color:red">Price = ₹${products[i].price}</h3>
        <img src="${products[i].image}" style="height:200px; background-color:transparent" >
      `;
    }
  }, 2000); // because we added 2s delay in Promise
});
}


{
    let btn = document.getElementById("submit")
    let name = document.getElementById("name")
    let email = document.getElementById("email")
    let text = document.getElementById("text")
    btn.addEventListener("submit", (e) => {
        e.preventDefault()
        if(name.value !== "" && email.value !== ""&& text.value !== ""){
            alert("Your form is submitted")
        } 
        else{
            alert("Please check the form again")
        }
    })

}