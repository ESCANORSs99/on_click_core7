let botonIniciarSesion = document.querySelector(".login-btn");
botonIniciarSesion.addEventListener("click",function(){
    if (botonIniciarSesion.textContent === "Iniciar sesión"){
        botonIniciarSesion.textContent = "Cerrar sesión";
    }else {
        botonIniciarSesion.textContent = "Iniciar sesión";
    }
});


let botonEliminar = document.querySelector(".add-btn");
    botonEliminar.addEventListener("click", function(){
        botonEliminar.style.display= "none";
    });


let botonGato = document.querySelector(".gato").parentElement.querySelector(".like-btn");
botonGato.addEventListener("click", function() {
alert("Gato Atigrado was liked");
});

let botonPerro = document.querySelector(".perro").parentElement.querySelector(".like-btn");
botonPerro.addEventListener("click", function() {
alert("Golden Retriever was liked");
});


let botonesLike = document.querySelectorAll(".like-btn");
for (let i = 0; i < botonesLike.length; i++) {
    botonesLike[i].addEventListener("click", function() {
    let texto = this.textContent;
    let numero = parseInt(texto); 
    numero++;
    this.textContent = numero + " me gusta";
});
}
