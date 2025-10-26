import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wallet, Briefcase, AlertCircle, Loader, User, Wrench } from 'lucide-react'

const Register = ({ setUser, setWalletAddress }) => {
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState('')
  const [userType, setUserType] = useState(null)
  const [showTypeSelection, setShowTypeSelection] = useState(false)
  const navigate = useNavigate()

  const connectWallet = async () => {
    setIsConnecting(true)
    setError('')

    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Generate fake wallet address for demo
    const fakeAddress = '0x' + Math.random().toString(16).substring(2, 10).toUpperCase() + '...' + Math.random().toString(16).substring(2, 6).toUpperCase()
    setWalletAddress(fakeAddress)
    setShowTypeSelection(true)

    setIsConnecting(false)
  }

  const handleUserTypeSelection = (type) => {
    setUserType(type)
    setUser({ type })
    
    // Navigate based on user type
    if (type === 'client') {
      navigate('/search')
    } else {
      navigate('/create-profile')
    }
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
          <p className="text-gray-600">Únete a nuestra comunidad</p>
        </div>

        {/* Register Card */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Crear Cuenta
          </h2>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {!showTypeSelection ? (
            <>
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

              {/* Login Link */}
              <div className="text-center">
                <p className="text-gray-600">
                  ¿Ya tienes cuenta?{' '}
                  <Link 
                    to="/login" 
                    className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                  >
                    Inicia sesión
                  </Link>
                </p>
              </div>
            </>
          ) : (
            <>
              {/* User Type Selection */}
              <p className="text-gray-600 text-center mb-6">
                Selecciona cómo quieres usar Chambita$:
              </p>

              <div className="space-y-4">
                {/* Client Option */}
                <button
                  onClick={() => handleUserTypeSelection('client')}
                  className="w-full p-6 border-2 border-gray-300 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary-100 p-3 rounded-lg group-hover:bg-primary-200 transition-colors">
                      <User className="w-8 h-8 text-primary-600" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-gray-900">Soy Cliente</h3>
                      <p className="text-sm text-gray-600">Quiero contratar servicios</p>
                    </div>
                  </div>
                </button>

                {/* Provider Option */}
                <button
                  onClick={() => handleUserTypeSelection('provider')}
                  className="w-full p-6 border-2 border-gray-300 rounded-xl hover:border-secondary-500 hover:bg-secondary-50 transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-secondary-100 p-3 rounded-lg group-hover:bg-secondary-200 transition-colors">
                      <Wrench className="w-8 h-8 text-secondary-600" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-gray-900">Soy Proveedor</h3>
                      <p className="text-sm text-gray-600">Quiero ofrecer mis servicios</p>
                    </div>
                  </div>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800 text-center">
            <strong>Nota:</strong> Esta es una demostración visual. El registro simula la conexión con Web3.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register

