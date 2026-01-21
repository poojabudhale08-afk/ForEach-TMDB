const cl = console.log;

let moviesCards = document.getElementById("moviesCards");

const setRating = (rating) => {
  if (rating >= 7) {
    return ` badge-success`;
  } else if (rating >= 5 && rating < 7) {
    return ` badge-warning`;
  } else {
    return ` badge-danger`;
  }
};

let result = "";
movies.forEach((movies) => {
  result += ` <div class="col-md-4 mb-4">
               <div class="card">
                   <figure class="cardMovie mb-0">
                       <img src="${movies.poster_url|| movies.backdrop_path}" alt="${movies.title}" title="${movies.title}"/>

                       <figcaption>
                           <div class="titleInfo">
                               <div class="row">
                                   <div class="col-10">
                                       <h2>
                                       ${movies.title}
                                       </h2>
                                   </div>
                                   <div class="col-2">
                                       <h3><span class="badge ${setRating(movies.vote_average)}">${movies.vote_average}</span></h3>
                                   </div>
                               </div>
                           </div>
                           <div class="overView">
                               <h5>${movies.title}</h5>
                               <p>
                                  ${movies.overview}
                               </p>
                           </div>
                       </figcaption>
                  </figure>
               </div>
         </div>`
});

moviesCards.innerHTML = result;
