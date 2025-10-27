<template>
  <header>
    <h1>Menu</h1>
    <nav>
        <ul>
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/collatz">Collatz</router-link></li>
            <li><router-link to="/multiplicar">Tabla multiplicar</router-link></li>
        </ul>
    </nav>
  </header>
</template>

<script>
export default {
    name:'MenuComponent'

}
</script>

<style>

</style>