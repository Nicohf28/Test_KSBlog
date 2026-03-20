const API = "http://localhost:3000";

async function cargarPosts() {
    const res = await fetch(`${API}/posts`);
    const data = await res.json();

    const lista = document.getElementById('posts');
    lista.innerHTML = '';

    data.forEach(p => {
        const li = document.createElement('li');
        li.innerText = p.title;
        lista.appendChild(li);
    });
}

async function crearPost() {
    const title = document.getElementById('title').value;

    await fetch(`${API}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
    });

    cargarPosts();
}

cargarPosts();