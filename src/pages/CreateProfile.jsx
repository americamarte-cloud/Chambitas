import React, { useState } from 'react'
import { Camera, Plus, X, Check, ChevronRight, ChevronLeft } from 'lucide-react'

const CreateProfile = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [profileData, setProfileData] = useState({
    name: '',
    phone: '',
    email: '',
    services: [],
    experience: '',
    description: '',
    portfolio: [],
    hourlyRate: '',
    availability: {
      monday: false,
      tuesday: false,
      wednesday: false,
      thursday: false,
      friday: false,
      saturday: false,
      sunday: false
    },
    location: ''
  })

  const [newService, setNewService] = useState('')
  const [profileImage, setProfileImage] = useState(null)

  const services = [
    'Plomería', 'Electricista', 'Carpintería', 'Pintura', 'Jardinería',
    'Limpieza', 'Albañilería', 'Cerrajería', 'Herrería', 'Vidriería'
  ]

  const handleServiceToggle = (service) => {
    if (profileData.services.includes(service)) {
      setProfileData({
        ...profileData,
        services: profileData.services.filter(s => s !== service)
      })
    } else {
      setProfileData({
        ...profileData,
        services: [...profileData.services, service]
      })
    }
  }

  const handleAvailabilityToggle = (day) => {
    setProfileData({
      ...profileData,
      availability: {
        ...profileData.availability,
        [day]: !profileData.availability[day]
      }
    })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePortfolioAdd = (e) => {
    const files = Array.from(e.target.files)
    const newImages = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.readAsDataURL(file)
      })
    })

    Promise.all(newImages).then(images => {
      setProfileData({
        ...profileData,
        portfolio: [...profileData.portfolio, ...images]
      })
    })
  }

  const removePortfolioImage = (index) => {
    setProfileData({
      ...profileData,
      portfolio: profileData.portfolio.filter((_, i) => i !== index)
    })
  }

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleSubmit = () => {
    console.log('Profile data:', profileData)
    alert('¡Perfil creado exitosamente!')
  }

  const steps = [
    { number: 1, title: 'Información Básica' },
    { number: 2, title: 'Servicios y Experiencia' },
    { number: 3, title: 'Portafolio' },
    { number: 4, title: 'Tarifas y Disponibilidad' }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Crea tu Perfil Profesional
          </h1>
          <p className="text-gray-600">
            Completa tu información para empezar a recibir solicitudes
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                      currentStep >= step.number
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      step.number
                    )}
                  </div>
                  <p className={`text-xs mt-2 text-center hidden md:block ${
                    currentStep >= step.number ? 'text-primary-600 font-semibold' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 transition-all duration-300 ${
                    currentStep > step.number ? 'bg-primary-600' : 'bg-gray-300'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="card">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Información Básica</h2>

              {/* Profile Image */}
              <div className="flex flex-col items-center mb-6">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    {profileImage ? (
                      <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-primary-600 text-white p-2 rounded-full cursor-pointer hover:bg-primary-700 transition-colors">
                    <Camera className="w-5 h-5" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <p className="text-sm text-gray-600 mt-2">Foto de perfil</p>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  placeholder="Juan Pérez"
                  className="input-field"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  placeholder="+52 123 456 7890"
                  className="input-field"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  placeholder="juan@ejemplo.com"
                  className="input-field"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ubicación *
                </label>
                <input
                  type="text"
                  value={profileData.location}
                  onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                  placeholder="Lima"
                  className="input-field"
                />
              </div>
            </div>
          )}

          {/* Step 2: Services and Experience */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Servicios y Experiencia</h2>

              {/* Services */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Servicios que ofreces *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {services.map((service) => (
                    <button
                      key={service}
                      onClick={() => handleServiceToggle(service)}
                      className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                        profileData.services.includes(service)
                          ? 'border-primary-600 bg-primary-50 text-primary-700 font-semibold'
                          : 'border-gray-300 hover:border-gray-400 text-gray-700'
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Años de experiencia *
                </label>
                <select
                  value={profileData.experience}
                  onChange={(e) => setProfileData({ ...profileData, experience: e.target.value })}
                  className="input-field"
                >
                  <option value="">Selecciona...</option>
                  <option value="1-2">1-2 años</option>
                  <option value="3-5">3-5 años</option>
                  <option value="6-10">6-10 años</option>
                  <option value="10+">Más de 10 años</option>
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción de tus servicios *
                </label>
                <textarea
                  value={profileData.description}
                  onChange={(e) => setProfileData({ ...profileData, description: e.target.value })}
                  placeholder="Cuéntanos sobre tu experiencia, especialidades y lo que te hace único..."
                  rows={5}
                  className="input-field resize-none"
                />
                <p className="text-sm text-gray-500 mt-1">
                  {profileData.description.length}/500 caracteres
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Portfolio */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Portafolio</h2>

              <p className="text-gray-600">
                Agrega fotos de tus trabajos anteriores para que los clientes vean tu calidad
              </p>

              {/* Portfolio Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {profileData.portfolio.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Portfolio ${index + 1}`}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removePortfolioImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {/* Add Button */}
                <label className="w-full h-40 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-all duration-200">
                  <Plus className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">Agregar foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePortfolioAdd}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Step 4: Rates and Availability */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Tarifas y Disponibilidad</h2>

              {/* Hourly Rate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tarifa por hora (S/) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">S/</span>
                  <input
                    type="number"
                    value={profileData.hourlyRate}
                    onChange={(e) => setProfileData({ ...profileData, hourlyRate: e.target.value })}
                    placeholder="100"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Availability */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Disponibilidad *
                </label>
                <div className="space-y-3">
                  {Object.keys(profileData.availability).map((day) => (
                    <label
                      key={day}
                      className="flex items-center justify-between p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-gray-700 capitalize">
                        {day === 'monday' && 'Lunes'}
                        {day === 'tuesday' && 'Martes'}
                        {day === 'wednesday' && 'Miércoles'}
                        {day === 'thursday' && 'Jueves'}
                        {day === 'friday' && 'Viernes'}
                        {day === 'saturday' && 'Sábado'}
                        {day === 'sunday' && 'Domingo'}
                      </span>
                      <input
                        type="checkbox"
                        checked={profileData.availability[day]}
                        onChange={() => handleAvailabilityToggle(day)}
                        className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Preview Card */}
              <div className="mt-8 p-6 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Vista Previa del Perfil</h3>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center space-x-4 mb-4">
                    {profileImage && (
                      <img src={profileImage} alt="Profile" className="w-16 h-16 rounded-full object-cover" />
                    )}
                    <div>
                      <h4 className="font-bold text-gray-900">{profileData.name || 'Tu nombre'}</h4>
                      <p className="text-sm text-primary-600">
                        {profileData.services.join(', ') || 'Tus servicios'}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {profileData.description || 'Tu descripción aparecerá aquí...'}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{profileData.location || 'Tu ubicación'}</span>
                    <span className="font-bold text-gray-900">
                      S/ {profileData.hourlyRate || '0'}/hora
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Anterior</span>
            </button>

            {currentStep < 4 ? (
              <button
                onClick={nextStep}
                className="btn-primary flex items-center space-x-2"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="btn-primary flex items-center space-x-2"
              >
                <Check className="w-5 h-5" />
                <span>Crear Perfil</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateProfile

