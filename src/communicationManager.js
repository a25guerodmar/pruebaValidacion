const BASE_URL = 'https://pokeapi.co/api/v2';

export async function findByName(nombre) {
    const url = `${BASE_URL}/pokemon/${nombre.trim().toLowerCase()}`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        throw new Error('No se ha encontrado ningún resultado');
    }

    return await respuesta.json();
}