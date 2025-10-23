import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Link } from 'react-router-dom'

export default function Assets(){
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAssets = async () => {
    setLoading(true)
    try{
      const res = await api.get('/assets?_expand=user')
      setAssets(res.data)
    }catch(err){
      setError('Error al cargar activos')
    }finally{ setLoading(false) }
  }

  useEffect(()=>{ fetchAssets() },[])

  const handleDelete = async (id) =>{
    const confirmed = window.confirm('¿Eliminar activo?')
    if(!confirmed) return
    try{
      await api.delete(`/assets/${id}`)
      setAssets(prev => prev.filter(a=>a.id!==id))
    }catch(err){
      alert('Error al eliminar')
    }
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3>Activos</h3>
        <Link to="/assets/new" className="button btn-primary">Agregar Nuevo Activo</Link>
      </div>

      <div className="card">
        {loading ? <div>Loading...</div> : error ? <div style={{color:'#ef4444'}}>{error}</div> :
          <>
            <table className="table">
              <thead>
                <tr><th>Nombre</th><th>Modelo</th><th>Estado</th><th>Asignado a</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                {assets.map(a=>(
                  <tr key={a.id}>
                    <td>{a.name}</td>
                    <td>{a.model}</td>
                    <td>{a.status}</td>
                    <td>{a.user ? a.user.name : '-'}</td>
                    <td>
                      <Link to={`/assets/edit/${a.id}`} className="button">Editar</Link>
                      <button className="button btn-danger" style={{marginLeft:8}} onClick={()=>handleDelete(a.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        }
      </div>
    </div>
  )
}
