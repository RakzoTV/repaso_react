import './App.css'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import Navbar from './components/Navbar'
import RutaProtegida from './components/RutaProtegida'
import AppProvider from './context/AppProvider'
import { useApp } from './context/useApp'
import PaginaCatalogo from './pages/PaginaCatalogo'
import PaginaDetalleHabitacion from './pages/PaginaDetalleHabitacion'
import PaginaMisReservas from './pages/PaginaMisReservas'
import PaginaPedido from './pages/PaginaPedido'
import PaginaLogin from './pages/PaginaLogin'
import PaginaRegistro from './pages/PaginaRegistro'
import PaginaRecuperarPassword from './pages/PaginaRecuperarPassword'
import PaginaCambiarPassword from './pages/PaginaCambiarPassword'
import AdminHabitaciones from './pages/admin/AdminHabitaciones'
import AdminProductos from './pages/admin/AdminProductos'
import AdminPedidos from './pages/admin/AdminPedidos'
import AdminUsuarios from './pages/admin/AdminUsuarios'
import ReporteHabitaciones from './pages/admin/ReporteHabitaciones'

// Con contraseña temporal solo se permite cambiarla (igual que el AuthGuard del backend)
function ExigirCambioPassword({ children }: { children: ReactNode }) {
  const { usuarioActual } = useApp()
  const { pathname } = useLocation()

  if (usuarioActual?.debeCambiarPassword && pathname !== '/cambiar-password') {
    return <Navigate to="/cambiar-password" replace />
  }
  return children
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <ExigirCambioPassword>
          <Routes>
            <Route path='/' element={<PaginaCatalogo />} />
            <Route path='/habitacion/:id' element={<PaginaDetalleHabitacion />} />
            <Route path='/mis-reservas' element={<PaginaMisReservas />} />
            <Route path='/mis-reservas/:idReserva/pedido' element={<PaginaPedido />} />

            <Route path='/login' element={<PaginaLogin />} />
            <Route path='/registro' element={<PaginaRegistro />} />
            <Route path='/recuperar-password' element={<PaginaRecuperarPassword />} />
            <Route path='/cambiar-password' element={<RutaProtegida><PaginaCambiarPassword /></RutaProtegida>} />

            <Route path='/admin/habitaciones' element={<RutaProtegida rol="ADMIN"><AdminHabitaciones /></RutaProtegida>} />
            <Route path='/admin/productos' element={<RutaProtegida rol="ADMIN"><AdminProductos /></RutaProtegida>} />
            <Route path='/admin/pedidos' element={<RutaProtegida rol="ADMIN"><AdminPedidos /></RutaProtegida>} />
            <Route path='/admin/usuarios' element={<RutaProtegida rol="ADMIN"><AdminUsuarios /></RutaProtegida>} />
            <Route path='/admin/reporte' element={<RutaProtegida rol="ADMIN"><ReporteHabitaciones /></RutaProtegida>} />
          </Routes>
        </ExigirCambioPassword>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
