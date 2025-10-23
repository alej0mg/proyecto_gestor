import React, { useState, useContext } from 'react'
import api from '../api/axios'
import { AuthContext } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { login } = useContext(AuthContext)
  const nav = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try{
      const res = await api.get('/users', { params: { email, password } })
      if(res.data && res.data.length>0){
        const user = res.data[0]
        login(user)
        nav('/dashboard')
      } else {
        setError('Credenciales inválidas')
      }
    }catch(err){
      setError('Error al conectar con la API')
    }finally{ setLoading(false) }
  }

  return (
    <div style={{maxWidth:420, margin:'40px auto'}}>
      <div className="card">
        <h3>Iniciar Sesión</h3>
        <form onSubmit={handleSubmit}>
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
            <button className="button btn-primary" type="submit" disabled={loading}>{loading ? 'Cargando...' : 'Entrar'}</button>
            <Link to="/register" className="nav-link">Crear cuenta</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
