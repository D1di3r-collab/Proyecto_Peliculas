let peliculas = JSON.parse(localStorage.getItem("peliculas")) || [];
let indiceEditar = null;
let formulario = document.getElementById("foring");

//aca tuve bastantes faltas debido a que primero use la conversion de una imagen a URL para que la pagina lo mostrara
//despues al hacer el crud me quedo fallando y me toco cambiar esa funcion 

function reducirImagen(file, callback){
    let reader = new FileReader();
    reader.onload = function(e){
        let img = new Image();
        img.onload = function(){
            let canvas = document.createElement("canvas");
            canvas.width = 200;
            canvas.height = 200;
            let ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, 200, 200);
            let imagenReducida = canvas.toDataURL("image/jpeg", 0.6);
            callback(imagenReducida);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

formulario.addEventListener("submit", function(event){
    //Aca se crea el formulario donde se ingresaran todos los datos
    event.preventDefault();
    let titulo = document.getElementById("titulo").value;
    let anio = document.getElementById("anio").value;
    let categoria = document.getElementById("categoria").value;
    let director = document.getElementById("director").value;
    let imagenInput = document.getElementById("imagenP");
    let imagenArchivo = imagenInput.files[0];

    // este if lo que hace es que en dado caso que no quiera cambiar la imagen deje de ser un requisito 
    // y se pueda actualizar los datos sin problemas
    if(imagenArchivo){
        reducirImagen(imagenArchivo, function(imagenURL){
            let pelicula = { titulo, anio, categoria, director, imagenP: imagenURL };

            if(indiceEditar === null){
                peliculas.push(pelicula);
            } else {
                peliculas[indiceEditar] = pelicula;
                indiceEditar = null;
            }

            document.getElementById("imagenP").setAttribute("required", "true");
            guardarEnStorage();
            mostrarPeliculas();
            formulario.reset();
        });

    } else if(indiceEditar !== null){
        let imagenURL = peliculas[indiceEditar].imagenP;
        let pelicula = { titulo, anio, categoria, director, imagenP: imagenURL };
        peliculas[indiceEditar] = pelicula;
        indiceEditar = null;

        document.getElementById("imagenP").setAttribute("required", "true");
        guardarEnStorage();
        mostrarPeliculas();
        formulario.reset();
    }

    let titulo = document.getElementById("titulo").value.trim();

    if(titulo.length < 2){
        mostrarError("errorTitulo", "El título debe tener al menos 2 caracteres");
        valido = false;
    }

    if(titulo.length > 50){
        mostrarError("errorTitulo", "El título no puede tener más de 50 caracteres");
        valido = false;
    }

    let director = document.getElementById("director").value.trim();

    if(director.length < 3){
        mostrarError("errorTitulo", "El título debe tener al menos 3 caracteres");
        valido = false;
    }

    if(director.length > 50){
        mostrarError("errorTitulo", "El título no puede tener más de 50 caracteres");
        valido = false;
    }

    let anio = document.getElementById("anio").value;

    if(anio === ""){
        mostrarError("errorAnio", "El año es obligatorio");
        valido = false;
    } else if(anio < 1900 || anio > 2030){
        mostrarError("errorAnio", "El año debe estar entre 1900 y 2030");
        valido = false;
    }

});

//Esta parte es para mostrar lo que son las peliculas generadas pero aca es solo para la parte de crud.html

function mostrarPeliculas(){
    let contenedor = document.getElementById("contenedorPeliculas");
    contenedor.innerHTML = "";
    peliculas.forEach(function(pelicula, index){
        contenedor.innerHTML += `
            <div class="card">
                <h2>${pelicula.titulo}</h2>
                <p>Año: ${pelicula.anio}</p>
                <p>Categoria: ${pelicula.categoria}</p>
                <p>Director: ${pelicula.director}</p>
                <img src="${pelicula.imagenP}" width="50">
                <button onclick="editarPelicula(${index})">Editar</button>
                <button onclick="eliminarPelicula(${index})">Eliminar</button>
            </div>
        `;
    });
}

function editarPelicula(index){
    let pelicula = peliculas[index];
    document.getElementById("titulo").value = pelicula.titulo;
    document.getElementById("anio").value = pelicula.anio;
    document.getElementById("categoria").value = pelicula.categoria;
    document.getElementById("director").value = pelicula.director;
    document.getElementById("imagenP").removeAttribute("required");
    indiceEditar = index;
}

function eliminarPelicula(index){
    if(confirm("¿Seguro que quieres eliminar esta película?")){
        peliculas.splice(index, 1);
        guardarEnStorage();
        mostrarPeliculas();
    }
}
// funcion para guardar lo que se crea en el apartado de crud en el localStorage 
// tuve problemas pq cuando lo hice solo soportaba 5mb y se rompia al hacer un segundo insert
function guardarEnStorage(){
    localStorage.setItem("peliculas", JSON.stringify(peliculas));
}

document.addEventListener("DOMContentLoaded", function(){
    mostrarPeliculas();
});