import type { TipoRol } from "../types/types"

const CLAVE_TOKEN = "token"

export interface UsuarioSesion {
    idUsuario: number
    usuario: string
    email: string
    roles: TipoRol[]
    debeCambiarPassword: boolean
}

export function guardarToken(token: string){
    localStorage.setItem(CLAVE_TOKEN, token)
}

export function borranToken(){
    localStorage.removeItem(CLAVE_TOKEN)
}

export function obtenerToken(){
    return localStorage.getItem(CLAVE_TOKEN)
}

export function leerToken(): UsuarioSesion | null {
    const token = obtenerToken()
    if(!token){
        return null
    }

    try {
        const token_separado = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
        const token_decodificado = Uint8Array.from(atob(token_separado), (c) => c.charCodeAt(0))
        const payload = JSON.parse(new TextDecoder().decode(token_decodificado))

        if(payload.exp * 1000 < Date.now()){
            borranToken()
            return null
        }

        return {
            idUsuario: payload.idUsuario,
            usuario: payload.usuario,
            email: payload.email,
            roles: payload.roles,
            debeCambiarPassword: payload.debeCambiarPassword
        }

    }catch(error){
        borranToken()
        return null
    }
}