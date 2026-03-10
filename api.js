const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Con Promises tradicionales
export function obtenerUsuariosPromise() {
  return fetch(`${BASE_URL}/users`)
    .then(respuesta => {
      if (!respuesta.ok) {
        throw new Error(`HTTP ${respuesta.status}`);
      }
      return respuesta.json();
    });
}

// Con async/await
export async function obtenerUsuarios() {
  const respuesta = await fetch(`${BASE_URL}/users`);

  if (!respuesta.ok) {
    throw new Error(`HTTP ${respuesta.status}`);
  }

  return await respuesta.json();
}

// Obtener publicaciones de un usuario
export async function obtenerPostsDeUsuario(userId) {
  const respuesta = await fetch(`${BASE_URL}/posts?userId=${userId}`);

  if (!respuesta.ok) {
    throw new Error(`HTTP ${respuesta.status}`);
  }

  return await respuesta.json();
}