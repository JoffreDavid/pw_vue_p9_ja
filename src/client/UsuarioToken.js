import axios from "axios"

const baseUrl = "http://localhost:8082/auth/api/v1.0/usuarios/token"

class UsuarioToken {
    constructor() {
        this.usuario = null
        this.password = null
        this.role = null
        this.token = null
    }

    async obtenerToken(usuario, password) {
        try {
            const url = `${baseUrl}?user=${usuario}&password=${password}`
            const response = await axios.get(url)
            
            if (response.data) {
                this.usuario = response.data.usuario || usuario
                this.password = password
                this.role = response.data.role || response.data.rol
                this.token = response.data.token
                
                return {
                    usuario: this.usuario,
                    password: this.password,
                    role: this.role,
                    token: this.token
                }
            }
            return null
        } catch (error) {
            console.error("Error al obtener el token:", error)
            throw error
        }
    }

    getToken() {
        return this.token
    }

    getUsuario() {
        return this.usuario
    }

    getRole() {
        return this.role
    }

    isAuthenticated() {
        return this.token !== null && this.token !== undefined
    }
}

export default new UsuarioToken()

