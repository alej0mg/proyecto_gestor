import React, { useContext } from 'react'
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Layout(){
  const { user, logout } = useContext(AuthContext)
  const nav = useNavigate()

  const handleLogout = ()=>{
    logout()
    nav('/login')
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h3>Gestor Activos</h3>
        <nav>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/assets" className="nav-link">Activos</Link>
          <Link to="/employees" className="nav-link">Empleados</Link>
        </nav>
        <div style={{marginTop:20}}>
          <div className="small">Conectado como</div>
          <div className="small"><strong>{user?.name}</strong></div>
          <button className="button" style={{marginTop:8}} onClick={handleLogout}>Cerrar Sesión</button>
        </div>
      </aside>
      <main className="content">
        <div className="header">
          <h2>Bienvenido, {user?.name}</h2>
        </div>
        <Outlet />
      </main>
    </div>
  )
}
