import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import SearchServices from './pages/SearchServices'
import CreateProfile from './pages/CreateProfile'
import ViewProfile from './pages/ViewProfile'
import Proposals from './pages/Proposals'
import Chat from './pages/Chat'
import Navbar from './components/Navbar'

function App() {
  const [user, setUser] = useState(null)
  const [walletAddress, setWalletAddress] = useState(null)

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {user && <Navbar user={user} walletAddress={walletAddress} setUser={setUser} />}
        
        <Routes>
          <Route 
            path="/login" 
            element={
              user ? <Navigate to={user.type === 'client' ? '/search' : '/proposals'} /> : 
              <Login setUser={setUser} setWalletAddress={setWalletAddress} />
            } 
          />
          <Route 
            path="/register" 
            element={
              user ? <Navigate to={user.type === 'client' ? '/search' : '/proposals'} /> : 
              <Register setUser={setUser} setWalletAddress={setWalletAddress} />
            } 
          />
          
          {/* Client Routes */}
          <Route 
            path="/search" 
            element={user?.type === 'client' ? <SearchServices /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/profile/:id" 
            element={user?.type === 'client' ? <ViewProfile /> : <Navigate to="/login" />} 
          />
          
          {/* Provider Routes */}
          <Route 
            path="/create-profile" 
            element={user?.type === 'provider' ? <CreateProfile /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/proposals" 
            element={user?.type === 'provider' ? <Proposals /> : <Navigate to="/login" />} 
          />
          
          {/* Shared Routes */}
          <Route 
            path="/chat/:serviceId" 
            element={user ? <Chat userType={user.type} /> : <Navigate to="/login" />} 
          />
          
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

