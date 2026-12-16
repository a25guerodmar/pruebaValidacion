<script setup>
    import { ref } from 'vue';
    import { findByName } from '@/communicationManager';

    const pantalla = ref('formulario');
    const textoBusqueda = ref('');
    const error = ref('');
    const cargando = ref(false);
    const resultado = ref(null);

    async function buscar() {
        if(textoBusqueda.value.trim() === '') return;
        
        error.value = '';
        cargando.value = true;
        pantalla.value = 'cargando';
        
        try {
            resultado.value = await findByName(textoBusqueda.value); 
            pantalla.value = 'resultado';
        } catch (e) {
            error.value = e.message;
            pantalla.value = 'formulario';
        } finally {
            cargando.value = false;
        }
    }

    function nuevaBusqueda() {
        pantalla.value = 'formulario';
        textoBusqueda.value = '';
        resultado.value = null;
        error.value = '';
    }
</script>

<template>
    <h1>Buscador de Pokémon</h1>

    <div v-if="pantalla === 'formulario'">
        <p v-if="error" style="color: red">{{ error }}</p>
        <form @submit.prevent="buscar">
            <input 
                type="text"
                v-model="textoBusqueda"
                placeholder="Escribe un nombre, p.ej. pikachu"
            >

            <button type="submit">Buscar</button>
        </form>
    </div>    

    <div v-else-if="pantalla === 'cargando'">
        <img src="/espera.gif" alt="Cargando...">
        <p>Buscando "{{ textoBusqueda }}"...</p>
    </div>

    <div v-else-if="pantalla === 'resultado'">
        <h2>{{ resultado.name }}</h2>

        <img :src="resultado.sprites.front_default" :alt="resultado.name">

        <p>Altura: {{ resultado.height }}</p>
        <p>Peso: {{ resultado.weight }}</p>

        <button @click="nuevaBusqueda">Nueva búsqueda</button>
    </div>
</template>