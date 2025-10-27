<template>
  <div>
    <h1>Tabla de multiplicar</h1>
    <label for=""> Introduce la tabla de multiplicar </label>
    <input type="number" v-model.number="numero" name="" id="" />
    <button v-on:click="generarTabla">Generar Tabla</button>
    <div class="table">
      <table>
        <thead>
          <tr>
            <th>Operacion</th>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody v-html="tbody"></tbody>
      </table>
    </div>
    <div class="table">
      <table>
        <thead>
          <tr>
            <th>Operacion</th>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody>
            <tr v-for="i in 10" :key="i">
                <td>{{ numero }} x {{ i }} </td>
                <td>{{ numero*i }}</td>
            </tr>
        </tbody>
      </table>
    </div>
      <div class="table">
      <table>
        <thead>
          <tr>
            <th>Operacion</th>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody>
            <tr v-for="i in 10" :key="i">
              <td v-html="$filters.getOperacion(numero, i)"></td>
              <td>
                {{ $filters.getResultado(numero, i) }}
              </td>
            </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: "TablaMultiplicar",
  data() {
    return {
      numero: 1,
      tbody: "",
    };
  },
  methods: {
    generarTabla() {
      let aux = ''
      for (let i = 1; i <= 10; i++) {
        aux+= "<tr>";
        aux+= "<td>" + this.numero + "x" + i + "</td>";
        aux += "<td>" + this.numero * i + "</td>";
        aux += "</tr>";
      }
      this.tbody = aux
    },
  },
};
</script>

<style></style>
