import { api } from "./cliente"
import { borranToken, guardarToken } from "./token"

interface RespuestaLogin {
    mensaje: string
    token: string
}

export async function login(email: string, password: string, turnsTileToken: string){
    borranToken()
    const { data } = await api.post<RespuestaLogin>(
        "/auth/login", 
        { email, password },
        { headers: { "cf-turnstile-response": turnsTileToken }}
    )
    guardarToken(data.token)
}