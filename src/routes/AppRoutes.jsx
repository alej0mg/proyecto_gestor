import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import Assets from '../pages/Assets'
import AssetForm from '../pages/AssetForm'
import Employees from '../pages/Employees'
import { AuthContext } from '../context/AuthContext'
import Layout from '../layout/Layout'
import NotFound from '../pages/NotFound'

function PrivateRoute({ children }){
  const { user, loading } = useContext(AuthContext)
  if(loading) return <div className="card">Loading...</div>
  return user ? children : <Navigate to="/login" replace />
}

export default function AppRoutes(){
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/" element={
        <PrivateRoute><Layout /></PrivateRoute>
      }>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="assets" >
          <Route index element={<Assets />} />
          <Route path="new" element={<AssetForm />} />
          <Route path="edit/:id" element={<AssetForm />} />
        </Route>
        <Route path="employees" element={<Employees />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
