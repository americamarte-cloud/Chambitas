import React, { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Send, Paperclip, ChevronLeft, Calendar, DollarSign, MapPin, 
  CheckCircle, Star, Wallet, Loader, AlertCircle, Image as ImageIcon
} from 'lucide-react'

const Chat = ({ userType }) => {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const messagesEndRef = useRef(null)
  const fileInputRef = useRef(null)

  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'client',
      text: 'Hola, necesito reparar una fuga en el baño principal.',
      timestamp: '10:30 AM',
      date: '2024-10-26'
    },
    {
      id: 2,
      sender: 'provider',
      text: 'Hola! Con gusto puedo ayudarte. ¿Podrías enviarme una foto de la fuga?',
      timestamp: '10:32 AM',
      date: '2024-10-26'
    },
    {
      id: 3,
      sender: 'client',
      text: 'Claro, aquí te envío la foto.',
      timestamp: '10:35 AM',
      date: '2024-10-26'
    },
    {
      id: 4,
      sender: 'provider',
      text: 'Perfecto. Puedo ir mañana a las 2 PM. El costo estimado sería de S/ 1,500 incluyendo materiales.',
      timestamp: '10:40 AM',
      date: '2024-10-26'
    },
    {
      id: 5,
      sender: 'client',
      text: 'Excelente, nos vemos mañana entonces.',
      timestamp: '10:42 AM',
      date: '2024-10-26'
    }
  ])

  const [serviceDetails, setServiceDetails] = useState({
    id: serviceId,
    clientName: 'María González',
    providerName: 'Juan Pérez',
    service: 'Plomería',
    date: '2024-10-28',
    budget: 1500,
    location: 'Lima, Miraflores',
    status: 'in_progress', // pending, in_progress, completed, paid
    description: 'Reparación de fuga en baño principal'
  })

  const [isProcessingPayment, setIsProcessingPayment] = useState(false)
  const [showRatingModal, setShowRatingModal] = useState(false)
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState('')

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: userType,
        text: message,
        timestamp: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split('T')[0]
      }
      setMessages([...messages, newMessage])
      setMessage('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleFileUpload = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // In real app, upload file and send message with file URL
      const newMessage = {
        id: messages.length + 1,
        sender: userType,
        text: `📎 ${file.name}`,
        timestamp: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split('T')[0],
        isFile: true
      }
      setMessages([...messages, newMessage])
    }
  }

  const handleApproveAndPay = async () => {
    setIsProcessingPayment(true)

    // Simulate payment processing (visual only)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Update service status
    setServiceDetails({ ...serviceDetails, status: 'paid' })
    
    // Show rating modal
    setShowRatingModal(true)

    // Add system message
    const paymentMessage = {
      id: messages.length + 1,
      sender: 'system',
      text: `💰 Pago de S/ ${serviceDetails.budget} realizado exitosamente`,
      timestamp: new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0]
    }
    setMessages([...messages, paymentMessage])

    setIsProcessingPayment(false)
  }

  const handleConfirmPayment = () => {
    // Provider confirms payment received
    setServiceDetails({ ...serviceDetails, status: 'completed' })
    
    const confirmMessage = {
      id: messages.length + 1,
      sender: 'system',
      text: '✅ El proveedor ha confirmado la recepción del pago',
      timestamp: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0]
    }
    setMessages([...messages, confirmMessage])
  }

  const handleSubmitRating = () => {
    if (rating === 0) {
      alert('Por favor selecciona una calificación')
      return
    }

    console.log('Rating submitted:', { rating, review })
    setShowRatingModal(false)
    
    const ratingMessage = {
      id: messages.length + 1,
      sender: 'system',
      text: `⭐ Servicio calificado con ${rating} estrellas`,
      timestamp: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0]
    }
    setMessages([...messages, ratingMessage])

    // Update service status to completed
    setServiceDetails({ ...serviceDetails, status: 'completed' })
  }

  const getStatusBadge = () => {
    const statusConfig = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Pendiente' },
      in_progress: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'En Progreso' },
      paid: { bg: 'bg-green-100', text: 'text-green-700', label: 'Pagado' },
      completed: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Completado' }
    }

    const config = statusConfig[serviceDetails.status]
    return (
      <span className={`badge ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    )
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col lg:flex-row bg-gray-50">
      {/* Chat Section */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-3">
              <img
                src={userType === 'client' 
                  ? 'https://i.pravatar.cc/100?img=12' 
                  : 'https://i.pravatar.cc/100?img=45'
                }
                alt="Avatar"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h2 className="font-bold text-gray-900">
                  {userType === 'client' ? serviceDetails.providerName : serviceDetails.clientName}
                </h2>
                <p className="text-sm text-gray-600">{serviceDetails.service}</p>
              </div>
            </div>
          </div>
          {getStatusBadge()}
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === 'system' 
                  ? 'justify-center' 
                  : msg.sender === userType 
                    ? 'justify-end' 
                    : 'justify-start'
              } animate-fade-in`}
            >
              {msg.sender === 'system' ? (
                <div className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm max-w-md text-center">
                  {msg.text}
                </div>
              ) : (
                <div
                  className={`max-w-md px-4 py-3 rounded-2xl ${
                    msg.sender === userType
                      ? 'bg-primary-600 text-white rounded-br-none'
                      : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  <p className="break-words">{msg.text}</p>
                  <p className={`text-xs mt-1 ${
                    msg.sender === userType ? 'text-primary-100' : 'text-gray-500'
                  }`}>
                    {msg.timestamp}
                  </p>
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex items-end space-x-2">
            <button
              onClick={handleFileUpload}
              className="p-3 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Paperclip className="w-6 h-6 text-gray-600" />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex-1 relative">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe un mensaje..."
                rows={1}
                className="input-field resize-none pr-12"
                style={{ minHeight: '48px', maxHeight: '120px' }}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="btn-primary p-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Service Details Sidebar */}
      <div className="lg:w-96 bg-white border-l border-gray-200 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Service Info */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Detalles del Servicio</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Fecha</p>
                  <p className="font-semibold text-gray-900">{serviceDetails.date}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <DollarSign className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Presupuesto</p>
                  <p className="font-semibold text-gray-900">S/ {serviceDetails.budget}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Ubicación</p>
                  <p className="font-semibold text-gray-900">{serviceDetails.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h4 className="font-semibold text-gray-900 mb-2">Descripción</h4>
            <p className="text-gray-700">{serviceDetails.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="border-t border-gray-200 pt-6 space-y-3">
            {userType === 'client' && serviceDetails.status === 'in_progress' && (
              <button
                onClick={handleApproveAndPay}
                disabled={isProcessingPayment}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                {isProcessingPayment ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>Procesando...</span>
                  </>
                ) : (
                  <>
                    <Wallet className="w-5 h-5" />
                    <span>Aprobar y Pagar con MetaMask</span>
                  </>
                )}
              </button>
            )}

            {userType === 'provider' && serviceDetails.status === 'paid' && (
              <button
                onClick={handleConfirmPayment}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Confirmar Pago Recibido</span>
              </button>
            )}

            {serviceDetails.status === 'completed' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900">Servicio Completado</p>
                  <p className="text-sm text-green-700">
                    El servicio ha sido completado y pagado exitosamente.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Payment Info */}
          {(serviceDetails.status === 'paid' || serviceDetails.status === 'completed') && (
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Wallet className="w-5 h-5 text-primary-600" />
                <h4 className="font-semibold text-primary-900">Información de Pago</h4>
              </div>
              <p className="text-sm text-primary-700">
                Pago procesado a través de MetaMask
              </p>
              <p className="text-sm text-primary-700 mt-1">
                Monto: <span className="font-bold">S/ {serviceDetails.budget}</span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-slide-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Califica el Servicio</h2>
            
            <p className="text-gray-600 mb-6">
              ¿Cómo fue tu experiencia con {serviceDetails.providerName}?
            </p>

            {/* Star Rating */}
            <div className="flex justify-center space-x-2 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-10 h-10 ${
                      star <= rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Review Text */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comentario (opcional)
              </label>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Cuéntanos sobre tu experiencia..."
                rows={4}
                className="input-field resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={() => setShowRatingModal(false)}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                onClick={handleSubmitRating}
                disabled={rating === 0}
                className="btn-primary flex-1"
              >
                Enviar Calificación
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Chat

