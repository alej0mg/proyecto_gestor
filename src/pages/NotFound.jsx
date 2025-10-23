import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div style={{maxWidth:700, margin:'60px auto', textAlign:'center'}}>
      <h2>Página no encontrada</h2>
      <p>La ruta solicitada no existe.</p>
      <Link to="/">Ir al inicio</Link>
    </div>
  )
}
