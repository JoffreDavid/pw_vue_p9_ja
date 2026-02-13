<template>
  <div class="consultar-token-view">
    <h1>Consulta de Token</h1>
    <ConsultarTokenComponent :onTokenObtenido="tokenObtenido" />
  </div>
</template>

<script>
import ConsultarTokenComponent from '@/components/ConsultarTokenComponent.vue'

export default {
  name: 'ConsultarTokenView',
  components: {
    ConsultarTokenComponent
  },
  methods: {
    tokenObtenido(datos) {
      console.log('Token obtenido:', datos)
    }
  }
}
</script>

<style scoped>
.consultar-token-view {
  padding: 30px;
  max-width: 600px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}
</style>