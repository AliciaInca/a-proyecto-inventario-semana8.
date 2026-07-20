let inventario = [{ nombre: "Gomitas", descripcion: "Suplemento", categoria: "Suplementos" }];
const spinner = document.getElementById('spinner');
const modal = new bootstrap.Modal(document.getElementById('modalConfirmacion'));
let indexAEliminar = null;

function renderizar() {
    const contenedor = document.getElementById('listaProductos');
    contenedor.innerHTML = '';
    inventario.forEach((prod, index) => {
        contenedor.innerHTML += `
            <div class="col-md-6 mb-3">
                <div class="card h-100">
                    <div class="card-body">
                        <h5 class="card-title">${prod.nombre}</h5>
                        <p class="card-text">${prod.descripcion}</p>
                        <button class="btn btn-outline-danger btn-sm" onclick="prepararEliminacion(${index})">Eliminar</button>
                    </div>
                </div>
            </div>`;
    });
}

function prepararEliminacion(index) {
    indexAEliminar = index;
    modal.show();
}

document.getElementById('confirmarEliminar').addEventListener('click', () => {
    inventario.splice(indexAEliminar, 1);
    modal.hide();
    renderizar();
});

document.getElementById('formularioRegistro').addEventListener('submit', (e) => {
    e.preventDefault();
    spinner.classList.remove('d-none'); // Mostrar spinner
    setTimeout(() => { // Simular proceso
        inventario.push({ nombre: document.getElementById('nombre').value, descripcion: document.getElementById('descripcion').value });
        renderizar();
        spinner.classList.add('d-none'); // Ocultar spinner
        document.getElementById('formularioRegistro').reset();
    }, 1000);
});

renderizar();