// Array para almacenar la lista de amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();
    
    // Validar que el nombre no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, escribe un nombre válido.');
        return;
    }
    
    // Validar que el nombre no esté duplicado
    if (amigos.includes(nombreAmigo)) {
        alert('Este nombre ya está en la lista.');
        inputAmigo.value = '';
        return;
    }
    
    // Agregar el amigo al array
    amigos.push(nombreAmigo);
    
    // Limpiar el input
    inputAmigo.value = '';
    
    // Actualizar la lista en el DOM
    actualizarListaAmigos();
}

// Función para actualizar la lista de amigos en el DOM
function actualizarListaAmigos() {
    // 1. Obtener el elemento de la lista usando document.getElementById()
    const listaAmigos = document.getElementById('listaAmigos');
    
    // 2. Limpiar la lista existente para evitar duplicados
    listaAmigos.innerHTML = "";
    
    // 3. Iterar sobre el arreglo usando un bucle for
    for (let i = 0; i < amigos.length; i++) {
        // 4. Crear un nuevo elemento <li> para cada amigo
        const li = document.createElement('li');
        li.textContent = amigos[i];
        
        // Agregar el elemento <li> a la lista
        listaAmigos.appendChild(li);
    }
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    // Validar que hay al menos un amigo en la lista
    if (amigos.length === 0) {
        alert('Agrega al menos un amigo para poder sortear.');
        return;
    }
    
    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar el resultado
    resultado.innerHTML = `<li>El amigo secreto sorteado es: <strong>${amigoSorteado}</strong></li>`;
}

// Agregar evento para presionar Enter en el input
document.addEventListener('DOMContentLoaded', function() {
    const inputAmigo = document.getElementById('amigo');
    inputAmigo.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            agregarAmigo();
        }
    });
});
