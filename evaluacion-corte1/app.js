"use strict";

let productos = [];

const form = document.getElementById("formulario");
const inputNombre = document.getElementById("nombre");
const selectCategoria = document.getElementById("categoria");
const inputPrecio = document.getElementById("precio");
const inputDescripcion = document.getElementById("descripcion");

const galeria = document.getElementById("galeria");
const inputBuscar = document.getElementById("buscar");
const contadorSpan = document.getElementById("contador-productos");

form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const nombre = inputNombre.value.trim();
    const categoria = selectCategoria.value;
    const precio = parseFloat(inputPrecio.value);
    const descripcion = inputDescripcion.value.trim();

    if (nombre === "" || categoria === "" || isNaN(precio) || precio < 0) {
        alert("Por favor, ingresa datos válidos.");
        return;
    }

    const nuevoProducto = {
        id: Date.now(), 
        nombre: nombre,
        categoria: categoria,
        precio: precio,
        descripcion: descripcion
    };

    productos.push(nuevoProducto);
    
    actualizarInterfaz();
    form.reset();
});

inputBuscar.addEventListener("input", (e) => {
    const textoBusqueda = e.target.value.toLowerCase();
    
    const productosFiltrados = productos.filter(producto => 
        producto.nombre.toLowerCase().includes(textoBusqueda)
    );
    
    renderizarGaleria(productosFiltrados);
});


const actualizarInterfaz = () => {
    renderizarGaleria(productos);
    
    contadorSpan.textContent = productos.length.toString(); 
};

const eliminarProducto = (idAEliminar) => {
    productos = productos.filter(producto => producto.id !== idAEliminar);
    actualizarInterfaz();
};

const renderizarGaleria = (arregloAMostrar) => {
    galeria.textContent = ""; 

    arregloAMostrar.forEach(producto => {
        const tarjeta = crearTarjeta(producto);
        galeria.appendChild(tarjeta);
    });
};

const crearTarjeta = (producto) => {
    const article = document.createElement("article");
    article.classList.add("tarjeta-producto");

    const titulo = document.createElement("h3");
    titulo.textContent = producto.nombre;

    const cat = document.createElement("p");
    cat.textContent = `Categoría: ${producto.categoria}`;

    const prec = document.createElement("p");
    prec.textContent = `Precio: $${producto.precio.toFixed(2)}`;

    const desc = document.createElement("p");
    desc.textContent = producto.descripcion;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar"; 
    btnEliminar.classList.add("btn-eliminar");

    btnEliminar.addEventListener("click", () => {
        eliminarProducto(producto.id);
    });

    article.appendChild(titulo);
    article.appendChild(cat);
    article.appendChild(prec);
    if (producto.descripcion !== "") {
        article.appendChild(desc);
    }
    article.appendChild(btnEliminar);

    return article;
};