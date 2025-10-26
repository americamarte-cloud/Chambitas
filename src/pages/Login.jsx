import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wallet, Briefcase, AlertCircle, Loader } from 'lucide-react'

const Login = ({ setUser, setWalletAddress }) => {
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const connectWallet = async () => {
    setIsConnecting(true)
    setError('')

    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Generate fake wallet address for demo
    const fakeAddress = '0x' + Math.random().toString(16).substring(2, 10).toUpperCase() + '...' + Math.random().toString(16).substring(2, 6).toUpperCase()
    setWalletAddress(fakeAddress)
    
    // Simulate user login (visual only)
    setUser({ address: fakeAddress, type: 'client' }) // Default to client
    navigate('/search')

    setIsConnecting(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="max-w-md w-full animate-slide-up">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-primary-600 p-4 rounded-2xl shadow-lg">
              <Briefcase className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Chambita$</h1>
          <p className="text-gray-600">Conecta con profesionales de confianza</p>
        </div>

        {/* Login Card */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Iniciar Sesión
          </h2>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* MetaMask Connect Button */}
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            className="btn-primary w-full flex items-center justify-center space-x-3 mb-4"
          >
            {isConnecting ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                <span>Conectando...</span>
              </>
            ) : (
              <>
                <Wallet className="w-5 h-5" />
                <span>Conectar con MetaMask</span>
              </>
            )}
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">o</span>
            </div>
          </div>

          {/* Register Link */}
          <div className="text-center">
            <p className="text-gray-600">
              ¿No tienes cuenta?{' '}
              <Link 
                to="/register" 
                className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
              >
                Regístrate aquí
              </Link>
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800 text-center">
            <strong>Nota:</strong> Esta es una demostración visual. El login simula la conexión con Web3.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login

