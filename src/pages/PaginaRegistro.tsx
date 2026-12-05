import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { estilos } from "../components/estilos"
import { useApp } from "../context/useApp"

function PaginaRegistro() {
    const { register } = useApp()
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)

    function handleSubmit(e: FormEvent) {
        e.preventDefault()
        const resultado = register(username, email, password)
        setError(resultado)
        if (!resultado) navigate("/login")
    }

    return (
        <form onSubmit={handleSubmit} className={estilos.formAuth}>
            <h1 className="text-xl font-bold text-gray-900">Crear cuenta</h1>
            <input required minLength={3} maxLength={16} placeholder="Usuario (3 a 16 caracteres)" value={username} onChange={(e) => setUsername(e.target.value)} className={estilos.input} />
            <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={estilos.input} />
            <input type="password" required minLength={6} maxLength={20} placeholder="Contraseña (6 a 20 caracteres)" value={password} onChange={(e) => setPassword(e.target.value)} className={estilos.input} />
            {error && <p className={estilos.error}>{error}</p>}
            <button type="submit" className={estilos.boton}>Registrarme</button>
        </form>
    )
}

export default PaginaRegistro
