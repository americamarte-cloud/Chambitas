import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wallet, User, LogOut, Menu, X, Briefcase, MessageSquare } from 'lucide-react'

const Navbar = ({ user, walletAddress, setUser }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    setUser(null)
    navigate('/login')
  }

  const formatAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to={user.type === 'client' ? '/search' : '/proposals'} className="flex items-center space-x-2">
            <Briefcase className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">Chambita$</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {user.type === 'client' ? (
              <>
                <Link 
                  to="/search" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  Buscar Servicios
                </Link>
              </>
            ) : (
              <>
                <Link 
                  to="/proposals" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  Mis Propuestas
                </Link>
                <Link 
                  to="/create-profile" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  Mi Perfil
                </Link>
              </>
            )}

            {/* Wallet Info */}
            <div className="flex items-center space-x-2 px-4 py-2 bg-primary-50 rounded-lg">
              <Wallet className="w-5 h-5 text-primary-600" />
              <span className="text-sm font-mono text-primary-700">{formatAddress(walletAddress)}</span>
            </div>

            {/* User Menu */}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Salir</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t animate-fade-in">
            <div className="flex flex-col space-y-4">
              {user.type === 'client' ? (
                <Link 
                  to="/search" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Buscar Servicios
                </Link>
              ) : (
                <>
                  <Link 
                    to="/proposals" 
                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Mis Propuestas
                  </Link>
                  <Link 
                    to="/create-profile" 
                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Mi Perfil
                  </Link>
                </>
              )}

              <div className="flex items-center space-x-2 px-4 py-2 bg-primary-50 rounded-lg w-fit">
                <Wallet className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-mono text-primary-700">{formatAddress(walletAddress)}</span>
              </div>

              <button
                onClick={() => {
                  handleLogout()
                  setIsMenuOpen(false)
                }}
                className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors w-fit"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Salir</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

