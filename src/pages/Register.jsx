import React, { useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const nav = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try{
      await api.post('/users', { name, email, password, role: 'employee' })
      nav('/login')
    }catch(err){
      setError('No se pudo crear el usuario')
    }finally{ setLoading(false) }
  }

  return (
    <div style={{maxWidth:420, margin:'40px auto'}}>
      <div className="card">
        <h3>Registro</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="small">Nombre</label>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="small">Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="small">Contraseña</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          {error && <div style={{color:'#ef4444'}}>{error}</div>}
          <div style={{display:'flex', justifyContent:'space-between', marginTop:12}}>
            <button className="button btn-primary" type="submit" disabled={loading}>{loading ? 'Creando...' : 'Crear cuenta'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
