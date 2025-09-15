let pagina = 1;
function inicial(pagina){
      const url = `https://rickandmortyapi.com/api/character/?page=${pagina}`;
      fetch(url)
            .then(res => res.json())
            .then(data => mostrar(data))
}


function mostrar(data){
  const cartas = document.querySelector("#scroll");
  cartas.innerHTML = "";
  data.results.forEach((personaje) => {
    const carta = document.createRange().createContextualFragment(`
      <div class="interfaz_1_0">
        <div class="interfaz_1_0_0">
          <img src="${personaje.image}" alt="${personaje.name}">
        </div>
        <div class="interfaz_1_0_1">
          <p class="p1"><span>Name : </span>${personaje.name} <span>ID :</span>${personaje.id}</p>
          <button class="infoButton" onclick="info()">Info</button>
        </div>
      </div>
    `);
    cartas.appendChild(carta);
  });
}


inicial(pagina);


const button_izquierda = document.querySelector("#button_izquierda");
const button_derecha = document.querySelector("#button_derecha");
button_izquierda.addEventListener("click", () => {
      if(pagina === 1){
            inicial(pagina);
      }else{
            pagina += 1;
            inicial(pagina);
      }
})
button_derecha.addEventListener("click", () => {
      if(pagina === 40){
            inicial(pagina);
      }else{
            pagina += 1;
            inicial(pagina);
      }
})
