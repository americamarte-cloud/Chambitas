import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Star, MapPin, Briefcase, Calendar, DollarSign, MessageSquare, 
  CheckCircle, Award, Clock, ChevronLeft, ChevronRight, X 
} from 'lucide-react'

const ViewProfile = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(null)
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [requestDetails, setRequestDetails] = useState({
    description: '',
    date: '',
    budget: ''
  })

  // Mock provider data
  const provider = {
    id: 1,
    name: 'Juan Pérez',
    service: 'Plomería',
    rating: 4.8,
    reviewCount: 127,
    priceRange: 'S/ 50-100/hora',
    location: 'Lima',
    image: 'https://i.pravatar.cc/300?img=12',
    verified: true,
    experience: '8 años',
    description: 'Plomero profesional con más de 8 años de experiencia. Especializado en instalaciones residenciales y comerciales, reparaciones de emergencia, y mantenimiento preventivo. Trabajo con garantía y materiales de primera calidad.',
    skills: ['Instalaciones', 'Reparaciones', 'Mantenimiento', 'Emergencias 24/7'],
    availability: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
    responseTime: '2 horas',
    completedJobs: 156,
    portfolio: [
      'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400',
      'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400',
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400',
      'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400',
      'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400',
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400'
    ],
    reviews: [
      {
        id: 1,
        author: 'María González',
        rating: 5,
        date: '2024-10-15',
        comment: 'Excelente trabajo! Muy profesional y puntual. Resolvió el problema rápidamente.',
        avatar: 'https://i.pravatar.cc/100?img=45'
      },
      {
        id: 2,
        author: 'Carlos Ramírez',
        rating: 5,
        date: '2024-10-10',
        comment: 'Muy recomendado. Llegó a tiempo y dejó todo impecable.',
        avatar: 'https://i.pravatar.cc/100?img=33'
      },
      {
        id: 3,
        author: 'Ana Martínez',
        rating: 4,
        date: '2024-10-05',
        comment: 'Buen servicio, aunque tardó un poco más de lo esperado.',
        avatar: 'https://i.pravatar.cc/100?img=47'
      }
    ]
  }

  const handleRequestService = () => {
    setShowRequestModal(true)
  }

  const handleSubmitRequest = () => {
    console.log('Service request:', requestDetails)
    setShowRequestModal(false)
    // Navigate to chat
    navigate(`/chat/${id}`)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => navigate('/search')}
            className="flex items-center space-x-2 text-white hover:text-primary-100 mb-6 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Volver a búsqueda</span>
          </button>

          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            {/* Profile Image */}
            <div className="relative">
              <img
                src={provider.image}
                alt={provider.name}
                className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-xl"
              />
              {provider.verified && (
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-full shadow-lg">
                  <CheckCircle className="w-6 h-6" />
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{provider.name}</h1>
              <p className="text-xl text-primary-100 mb-4">{provider.service}</p>

              <div className="flex flex-wrap items-center gap-4 mb-4">
                {/* Rating */}
                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg">
                  <div className="flex items-center space-x-1">
                    {renderStars(provider.rating)}
                  </div>
                  <span className="font-bold">{provider.rating}</span>
                  <span className="text-primary-100">({provider.reviewCount} reseñas)</span>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg">
                  <MapPin className="w-5 h-5" />
                  <span>{provider.location}</span>
                </div>

                {/* Experience */}
                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg">
                  <Briefcase className="w-5 h-5" />
                  <span>{provider.experience}</span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-2 text-2xl font-bold">
                <DollarSign className="w-6 h-6" />
                <span>{provider.priceRange}</span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleRequestService}
              className="btn-primary bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 text-lg shadow-xl w-full md:w-auto"
            >
              Solicitar Servicio
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Acerca de</h2>
              <p className="text-gray-700 leading-relaxed">{provider.description}</p>
            </div>

            {/* Skills */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Especialidades</h2>
              <div className="flex flex-wrap gap-3">
                {provider.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="badge bg-primary-100 text-primary-700 border border-primary-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Portfolio */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Portafolio</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {provider.portfolio.map((image, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square"
                  >
                    <img
                      src={image}
                      alt={`Work ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Reseñas</h2>
              <div className="space-y-6">
                {provider.reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                    <div className="flex items-start space-x-4">
                      <img
                        src={review.avatar}
                        alt={review.author}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-bold text-gray-900">{review.author}</h3>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        <div className="flex items-center space-x-1 mb-2">
                          {renderStars(review.rating)}
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Estadísticas</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Award className="w-5 h-5" />
                    <span>Trabajos completados</span>
                  </div>
                  <span className="font-bold text-gray-900">{provider.completedJobs}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="w-5 h-5" />
                    <span>Tiempo de respuesta</span>
                  </div>
                  <span className="font-bold text-gray-900">{provider.responseTime}</span>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Disponibilidad</h3>
              <div className="space-y-2">
                {provider.availability.map((day, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 text-gray-700"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Card */}
            <div className="card bg-gradient-to-br from-primary-50 to-secondary-50 border-2 border-primary-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">¿Listo para empezar?</h3>
              <p className="text-gray-700 mb-4">
                Solicita un servicio y recibe una respuesta en menos de {provider.responseTime}
              </p>
              <button
                onClick={handleRequestService}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Solicitar Servicio</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Portfolio"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}

      {/* Request Service Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Solicitar Servicio</h2>
              <button
                onClick={() => setShowRequestModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Describe el servicio que necesitas *
                </label>
                <textarea
                  value={requestDetails.description}
                  onChange={(e) => setRequestDetails({ ...requestDetails, description: e.target.value })}
                  placeholder="Ej: Necesito reparar una fuga en el baño..."
                  rows={4}
                  className="input-field resize-none"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha preferida *
                </label>
                <input
                  type="date"
                  value={requestDetails.date}
                  onChange={(e) => setRequestDetails({ ...requestDetails, date: e.target.value })}
                  className="input-field"
                />
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Presupuesto estimado (S/)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">S/</span>
                  <input
                    type="number"
                    value={requestDetails.budget}
                    onChange={(e) => setRequestDetails({ ...requestDetails, budget: e.target.value })}
                    placeholder="1000"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowRequestModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSubmitRequest}
                  disabled={!requestDetails.description || !requestDetails.date}
                  className="btn-primary flex-1"
                >
                  Enviar Solicitud
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ViewProfile

