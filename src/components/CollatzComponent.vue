<template>
  <div>
    <h1>Conjetura de Collatz</h1>

    <div class="form">
      <label for="numero">Introduce el número:</label>
      <input
        type="number"
        id="numero"
        v-model.number="numero"
        @input="calcularCollatz"
      />
    </div>

    <div class="list" v-if="sequence.length">
      <h2>Secuencia:</h2>
      <ul>
        <li v-for="(num, idx) in sequence" :key="idx"
        :style="{color: $filters.isPar(num) ? 'green' : 'red'}" 
        >{{ num }}</li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: "CollatzComponent",
  data() {
    return {
      numero: 0,
      sequence: [],
    };
  },
  methods: {
    calcularCollatz() {
      if (this.numero <= 0) {
        this.sequence = [];
        return;
      }

      let number = this.numero;
      const seq = [];

      while (number !== 1 && number > 0) {
        seq.push(number);
        number = number % 2 === 0 ? number / 2 : number * 3 + 1;
      }

      seq.push(1);
      this.sequence = seq;
    },
  },
};
</script>

<style scoped>
.form {
  margin-bottom: 1rem;
}

input {
  padding: 0.4rem;
  width: 150px;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  display: inline-block;
  margin-right: 8px;
}
</style>
