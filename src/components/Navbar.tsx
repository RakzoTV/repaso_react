import { Link, useNavigate } from "react-router-dom"
import { useApp } from "../context/useApp"

const enlace = "text-sm font-semibold uppercase tracking-wide text-white hover:text-sky-200"

function Navbar() {
    const { usuarioActual, logout } = useApp()
    const navigate = useNavigate()
    const esAdmin = usuarioActual?.roles.includes("ADMIN")

    function handleLogout() {
        logout()
        navigate("/")
    }

    return (
        <nav className="flex flex-wrap items-center gap-6 bg-sky-700 px-6 py-4 shadow-md print:hidden">
            <Link to="/" className={enlace}>Catálogo</Link>
            <Link to="/mis-reservas" className={enlace}>Mis Reservas</Link>
            {esAdmin && (
                <>
                    <span className="text-sky-300">|</span>
                    <Link to="/admin/habitaciones" className={enlace}>Habitaciones</Link>
                    <Link to="/admin/productos" className={enlace}>Productos</Link>
                    <Link to="/admin/pedidos" className={enlace}>Pedidos</Link>
                    <Link to="/admin/usuarios" className={enlace}>Usuarios</Link>
                    <Link to="/admin/reporte" className={enlace}>Reporte</Link>
                </>
            )}
            <div className="ml-auto flex items-center gap-4">
                {usuarioActual ? (
                    <>
                        <Link to="/cambiar-password" className={enlace} title="Cambiar contraseña">{usuarioActual.username}</Link>
                        <button onClick={handleLogout} className={enlace}>Salir</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className={enlace}>Ingresar</Link>
                        <Link to="/registro" className={enlace}>Registrarse</Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar
