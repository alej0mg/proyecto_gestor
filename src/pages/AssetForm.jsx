import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useNavigate, useParams } from 'react-router-dom'

export default function AssetForm(){
  const { id } = useParams()
  const editMode = !!id
  const [name, setName] = useState('')
  const [model, setModel] = useState('')
  const [status, setStatus] = useState('available')
  const [userId, setUserId] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  useEffect(()=>{
    api.get('/users').then(res=>setUsers(res.data)).catch(()=>{})
    if(editMode){
      setLoading(true)
      api.get(`/assets/${id}`).then(res=>{
        const a = res.data
        setName(a.name); setModel(a.model); setStatus(a.status); setUserId(a.userId)
      }).catch(()=>{}).finally(()=>setLoading(false))
    }
  },[id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = { name, model, status, userId: userId || null }
    try{
      if(editMode){
        await api.put(`/assets/${id}`, payload)
      } else {
        await api.post('/assets', payload)
      }
      nav('/assets')
    }catch(err){
      alert('Error al guardar')
    }
  }

  return (
    <div>
      <h3>{editMode ? 'Editar Activo' : 'Crear Activo'}</h3>
      <div className="card" style={{maxWidth:600}}>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="small">Nombre</label>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} required />
          </div>
          <div className="form-row">
            <label className="small">Modelo</label>
            <input className="input" value={model} onChange={e=>setModel(e.target.value)} required />
          </div>
          <div className="form-row">
            <label className="small">Estado</label>
            <select className="select" value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="assigned">assigned</option>
              <option value="available">available</option>
              <option value="maintenance">maintenance</option>
            </select>
          </div>
          <div className="form-row">
            <label className="small">Asignar a</label>
            <select className="select" value={userId || ''} onChange={e=>setUserId(e.target.value || null)}>
              <option value=''>- Ninguno -</option>
              {users.map(u=> <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
            </select>
          </div>
          <div style={{display:'flex', gap:8}}>
            <button className="button btn-primary" type="submit">Guardar</button>
            <button className="button" type="button" onClick={()=>nav('/assets')}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  )
}
