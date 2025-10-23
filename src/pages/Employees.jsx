import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Employees(){
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    api.get('/users').then(res=>setUsers(res.data)).catch(()=>{}).finally(()=>setLoading(false))
  },[])

  return (
    <div>
      <h3>Empleados</h3>
      <div className="card">
        {loading ? <div>Loading...</div> :
          <table className="table">
            <thead><tr><th>Nombre</th><th>Email</th></tr></thead>
            <tbody>
              {users.map(u=>(
                <tr key={u.id}><td>{u.name}</td><td>{u.email}</td></tr>
              ))}
            </tbody>
          </table>
        }
      </div>
    </div>
  )
}
