import axios, { AxiosError } from "axios"
import { borranToken, obtenerToken } from "./token"

export const API_URL = import.meta.env.VITE_API_URL

export const api = axios.create({
    baseURL: `${API_URL}/api`, //localhost:3001/api
})

api.interceptors.request.use((config) => {
    const token = obtenerToken()
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

api.interceptors.response.use(
    
    (respuesta) => respuesta,

    (error: AxiosError<{message: string | string[]}>) => {
        if(error.response?.status === 401 && error?.config?.headers.Authorization){
            borranToken()
            window.location.href = "/login"
        }

        const mensaje = error.response?.data?.message ?? "Error al conectar al servidor"
        return Promise.reject(new Error(Array.isArray(mensaje) ? mensaje.join(", "): mensaje))
    }
)