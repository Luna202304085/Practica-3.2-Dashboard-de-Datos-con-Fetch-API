import { obtenerUsuarios, obtenerPostsDeUsuario } from './api.js';

const contenedor = document.getElementById('contenedor-usuarios');
const spinner = document.getElementById('spinner');
const estado = document.getElementById('estado');
const btnCargar = document.getElementById('btnCargar');
const btnLimpiar = document.getElementById('btnLimpiar');
const busqueda = document.getElementById('busqueda');

function mostrarEstado(mensaje, tipo = 'info') {
  estado.textContent = mensaje;
  estado.className = `estado-${tipo}`;
}

function renderizarTarjeta(usuario) {
  const card = document.createElement('article');
  card.className = 'tarjeta-usuario';

  card.innerHTML = `
    <h3>${usuario.name}</h3>
    <p><strong>📧 Correo:</strong> ${usuario.email}</p>
    <p><strong>🌐 Sitio web:</strong> ${usuario.website}</p>
    <p><strong>🏢 Empresa:</strong> ${usuario.company.name}</p>
    <button class="btn-posts" data-id="${usuario.id}">Ver publicaciones</button>
    <div class="posts-container" hidden></div>
  `;

  const btnPosts = card.querySelector('.btn-posts');
  const postsDiv = card.querySelector('.posts-container');

  btnPosts.addEventListener('click', async () => {
    if (!postsDiv.hidden) {
      postsDiv.hidden = true;
      postsDiv.innerHTML = '';
      btnPosts.textContent = 'Ver publicaciones';
      return;
    }

    postsDiv.hidden = false;
    postsDiv.innerHTML = '<em>Cargando publicaciones...</em>';
    btnPosts.textContent = 'Ocultar publicaciones';

    try {
      const posts = await obtenerPostsDeUsuario(usuario.id);

      postsDiv.innerHTML = posts
        .slice(0, 3)
        .map(post => `<p><strong>${post.title}</strong></p>`)
        .join('');
    } catch (error) {
      postsDiv.innerHTML = `<p style="color:red;">Error al cargar publicaciones: ${error.message}</p>`;
    }
  });

  return card;
}

btnCargar.addEventListener('click', async () => {
  spinner.hidden = false;
  contenedor.innerHTML = '';
  mostrarEstado('Solicitando datos...', 'info');

  try {
    const usuarios = await obtenerUsuarios();

    usuarios.forEach(usuario => {
      contenedor.appendChild(renderizarTarjeta(usuario));
    });

    mostrarEstado(`${usuarios.length} usuarios cargados correctamente`, 'ok');
  } catch (error) {
    mostrarEstado(`Error: ${error.message}`, 'error');
  } finally {
    spinner.hidden = true;
  }
});

btnLimpiar.addEventListener('click', () => {
  contenedor.innerHTML = '';
  busqueda.value = '';
  mostrarEstado('Panel limpiado correctamente', 'info');
});

busqueda.addEventListener('input', (e) => {
  const texto = e.target.value.toLowerCase();
  const tarjetas = document.querySelectorAll('.tarjeta-usuario');

  tarjetas.forEach(card => {
    const nombre = card.querySelector('h3').textContent.toLowerCase();
    card.hidden = !nombre.includes(texto);
  });
});