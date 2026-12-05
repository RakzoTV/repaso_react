import { estilos } from "../../components/estilos"
import ListaPedidos from "../../components/ListaPedidos"
import { useApp } from "../../context/useApp"

function AdminPedidos() {
    const { pedidos } = useApp()

    return (
        <div className={estilos.pagina}>
            <h1 className={estilos.titulo}>Pedidos</h1>
            <ListaPedidos pedidos={pedidos} editable />
        </div>
    )
}

export default AdminPedidos
