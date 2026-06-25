const contenedor = document.getElementById("contenedor");

fetch("https://rickandmortyapi.com/api/character")
.then(response => response.json())
.then(data => {
    data.results.forEach(personaje => {
        contenedor.innerHTML += `
        <div class="card">
        <img src="${personaje.image}" alt="${personaje.name}">
            <div class="info">
                <h2>${personaje.name}</h2>
                <p><strong>Status:</strong> ${personaje.status}</p>
                <p><strong>Species:</strong> ${personaje.species}</p>
                <p><strong>Gender:</strong> ${personaje.gender}</p>
                <p><strong>Origin:</strong> ${personaje.origin.name}</p>
            </div>
        </div>
        `;
    });
})
.catch(error => console.log(error));