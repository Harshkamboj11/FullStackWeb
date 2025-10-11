let input  = document.getElementById("movieInput")
let btn = document.getElementById("searchBtn")
let output = document.getElementById("result")
let loader = document.getElementById("loader")
async function getData(){
    let url = "https://www.omdbapi.com/?i=tt3896198&apikey=ddf1e704"
    let rawData = await fetch(url)
    let data = await rawData.json()

    return new Promise((resolve,reject) => {
        if(data !== ""){
            setTimeout(() => {
                resolve(data)
            },3000)
        }
        else{
            reject("Unable to fetch data")
        }
    })
    console.log(data)
}

function showData(){

    output.classList.add("show");
    loader.style.display = "block"

    getData()
    .then((response) => {
        if(input.value.trim() === response.Title){
            setTimeout(() => {
                loader.style.display = "block"
                output.innerHTML = `
                <h2>${response.Title} (${response.Year})</h2>
            <p>⭐ IMDB: ${response.imdbRating}</p>
            <p>📅 Released: ${response.Released}</p>
            <p>🎭 Genre: ${response.Genre}</p>
            <img src="${response.Poster}" style="width:200px; border-radius:10px;">
        `
            },2000)
        }
        else{
            output.innerHTML = "Movie not Found"
        }
    })
    .catch((error) => {
        output.innerText = error
    })

}
getData()