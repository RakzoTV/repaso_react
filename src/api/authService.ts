import { api } from "./cliente"
import { borranToken, guardarToken } from "./token"

interface RespuestaLogin {
    mensaje: string
    token: string
}

export async function login(email: string, password: string){
    borranToken()
    const { data } = await api.post<RespuestaLogin>("/auth/login", { email, password })
    guardarToken(data.token)
}