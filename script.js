(() => {
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }
      form.classList.add('was-validated')
    }, false)
  })
})()

const searchForm = document.getElementById('searchForm');
const inputField = document.getElementById('title');

searchForm.addEventListener('submit',async function(event){
    event.preventDefault();
    await getMovie();
})

const apikey = "API_KEYS_HERE";

async function getMovie() {
  try{
    const title = inputField.value.trim();
    const movieCard = document.getElementById('movieCard');
      if(!title){
        alert('Title Incorrect');
        return;
      }
      const apiURL = `https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${apikey}`;
      const response = await fetch(apiURL);
      const finalData = await response.json();
      if (finalData.Response === "False") {
        alert('Movie not found');
        return;
      }
    movieCard.classList.remove('d-none');
    document.getElementById('moviePoster').src = finalData.Poster; 
    document.getElementById('movieTitle').textContent  = finalData.Title;
    document.getElementById('movieYear').textContent = finalData.Released;
    document.getElementById('moviePlot').textContent  = finalData.Plot;
    document.getElementById("movieRated").textContent = finalData.Rated;
    document.getElementById("movieReleased").textContent = finalData.Released;
    document.getElementById("movieRuntime").textContent = finalData.Runtime;
    document.getElementById("movieType").textContent = finalData.Type;
    document.getElementById("movieGenre").textContent = finalData.Genre;
    document.getElementById("movieDirector").textContent = finalData.Director;
    document.getElementById("movieWriter").textContent = finalData.Writer;
    document.getElementById("movieActors").textContent = finalData.Actors;
    document.getElementById("movieLanguage").textContent = finalData.Language;
    document.getElementById("movieCountry").textContent = finalData.Country;
    document.getElementById("movieAwards").textContent = finalData.Awards;
    document.getElementById("movieBoxOffice").textContent = finalData.BoxOffice;
    document.getElementById("movieRating").textContent = finalData.imdbRating;
  }catch(err){
    console.log('error in fetching data',err);
  }
}

document.getElementById('reset').addEventListener('click',function(){
  location.reload();
})