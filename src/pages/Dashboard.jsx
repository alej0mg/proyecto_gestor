import React from 'react'
import useFetch from '../hooks/useFetch'

export default function Dashboard(){
  const { data: assets, loading } = useFetch('/assets')

  const total = assets ? assets.length : 0
  const assigned = assets ? assets.filter(a=>a.status==='assigned').length : 0
  const available = assets ? assets.filter(a=>a.status==='available').length : 0

  return (
    <div>
      <h3>Dashboard</h3>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:12}}>
        <div className="card">
          <div className="small">Total de Activos</div>
          <h2>{loading ? '...' : total}</h2>
        </div>
        <div className="card">
          <div className="small">Asignados</div>
          <h2>{loading ? '...' : assigned}</h2>
        </div>
        <div className="card">
          <div className="small">Disponibles</div>
          <h2>{loading ? '...' : available}</h2>
        </div>
      </div>
    </div>
  )
}
