let peliculas = JSON.parse(localStorage.getItem("peliculas")) || [];
// esta parte es para traer la informacion guarda en el CRUD y ponerla en la zona de 
// peliculas mediante el uso del JSON parse para buscar peliculas en el localStorage

document.addEventListener("DOMContentLoaded", function(){
    // aca se hace la parte del filtro despues de usar el DomContentloaded 
    mostrarPeliculas();
    document.getElementById("filtroCategoria").addEventListener("change", function(){
        //aca en pocas palabras usa el getElemntById que es un selector y luego al usar el addEventeListener
        //para poder usar el change
        let categoriaSeleccionada = this.value;
        let peliculasFiltradas;

        //aca usa un if para que segun la categoria que se escoja retorne las peliculas con la categoria seleccionada
        if(categoriaSeleccionada === "todas"){
            peliculasFiltradas = peliculas;
        } else {
            peliculasFiltradas = peliculas.filter(function(pelicula){
                return pelicula.categoria === categoriaSeleccionada;
            });
        }

        mostrarPeliculas(peliculasFiltradas);
    });
});

function mostrarPeliculas(lista){
    if(!lista) lista = peliculas;

    let contenedor = document.getElementById("contenedorPelis");
    contenedor.innerHTML = "";
    // aca lo que hace es hacer como un print en el contenedorPelis y añade en dado caso la pelicula con su informacion 
    // completa en dado caso que no responde que no hay peliculas
    if(lista.length === 0){
        contenedor.innerHTML = "<p>No hay películas en esta categoría.</p>";
    } else {
        lista.forEach(function(pelicula){
            contenedor.innerHTML += `
                <div class="card">
                    <h2>${pelicula.titulo}</h2>
                    <p>Año: ${pelicula.anio}</p>
                    <p>Categoria: ${pelicula.categoria}</p>
                    <p>Director: ${pelicula.director}</p>
                    <img src="${pelicula.imagenP}" width="50">
                </div>
            `;
        });
    }
}
