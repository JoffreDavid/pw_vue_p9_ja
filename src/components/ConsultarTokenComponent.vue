<template>
  <div class="consultar-container">
    
    <form @submit.prevent="consultarToken">
      <div class="form-group">
        <label for="usuario">Usuario</label>
        <input 
          id="usuario"
          v-model="formData.usuario" 
          type="text" 
          placeholder="Ingrese usuario"
          required
        >
      </div>
      
      <div class="form-group">
        <label for="password">Password</label>
        <input 
          id="password"
          v-model="formData.password" 
          type="password" 
          placeholder="Ingrese contraseña"
          required
        >
      </div>
      
      <div class="form-group">
        <label for="rol">Rol</label>
        <input 
          id="rol"
          v-model="formData.rol" 
          type="text" 
          readonly
        >
      </div>
      
      <div class="form-group">
        <label for="token">Token</label>
        <div class="token-wrapper">
          <input 
            id="token"
            v-model="formData.token" 
            type="text" 
            placeholder="12ewqeqdasdqwdqwdszcqwcqwxqweasdfavfbheg23423grgenebebe24123xvvnh12312n1312ntynt2342123123dsvsdvsdvadnymy123hrhbn"
            readonly
            class="token-input"
          >
          <button 
            v-if="formData.token" 
            type="button" 
            @click="copiarToken" 
            class="btn-copiar"
            title="Copiar token al portapapeles"
          >
            📋 Copiar
          </button>
        </div>
      </div>
      
      <button type="submit" :disabled="loading">{{ loading ? 'Consultando...' : 'Generar' }}</button>
      
      <div v-if="error" class="error-message">
        {{ error }}
      </div>
    </form>
  </div>
</template>

<script>
import UsuarioToken from '@/client/UsuarioToken'

export default {
  name: 'ConsultarTokenComponent',
  props: {
    onTokenObtenido: {
      type: Function,
      default: null
    }
  },
  data() {
    return {
      formData: {
        usuario: '',
        password: '',
        rol: '',
        token: ''
      },
      loading: false,
      error: null
    }
  },
  methods: {
    async consultarToken() {
      this.loading = true
      this.error = null
      
      try {
        const resultado = await UsuarioToken.obtenerToken(
          this.formData.usuario,
          this.formData.password
        )
        
        if (resultado) {
          this.formData.rol = resultado.role || ''
          this.formData.token = resultado.token || ''
          
          if (this.onTokenObtenido) {
            this.onTokenObtenido(resultado)
          }
        }
      } catch (error) {
        this.error = 'Error al obtener el token. Verifique usuario y contraseña.'
        console.error(error)
      } finally {
        this.loading = false
      }
    },
    copiarToken() {
      if (this.formData.token) {
        navigator.clipboard.writeText(this.formData.token)
        alert('Token copiado al portapapeles')
      }
    }
  }
}
</script>

<style scoped>


h2 {
  color: #333;
  margin-top: 0;
}

form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

label {
  font-weight: bold;
  color: #555;
  font-size: 13px;
}

input {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 14px;
}

input:focus:not([readonly]) {
  outline: none;
  
  box-shadow: 0 0 5px rgba(76, 175, 80, 0.3);
}

input[readonly] {
  background-color: #e8f5e9;
  color: #333;
}

.token-input {
  font-family: monospace;
  font-size: 12px;
  flex: 1;
  word-break: break-all;
}

.token-wrapper {
  display: flex;
  gap: 8px;
  align-items: center;
}

.btn-copiar {
  padding: 8px 12px;
  background-color: #2196F3;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  font-size: 12px;
  transition: background-color 0.3s;
  white-space: nowrap;
  flex-shrink: 0;
}

.btn-copiar:hover {
  background-color: #0b7dda;
}

button {
    background-color: sy;
}



button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.error-message {
  color: #d32f2f;
  background-color: #ffebee;
  padding: 10px;
  border-radius: 5px;
  font-size: 13px;
}
</style>