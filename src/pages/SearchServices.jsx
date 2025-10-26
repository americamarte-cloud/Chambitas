import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Star, DollarSign, Filter, X, ChevronDown } from 'lucide-react'

// Mock data for providers
const mockProviders = [
  {
    id: 1,
    name: 'Juan Pérez',
    service: 'Plomería',
    rating: 4.8,
    reviewCount: 127,
    priceRange: 'S/ 50-100/hora',
    location: 'Lima',
    image: 'https://i.pravatar.cc/150?img=12',
    verified: true,
    experience: '8 años'
  },
  {
    id: 2,
    name: 'María González',
    service: 'Electricista',
    rating: 4.9,
    reviewCount: 203,
    priceRange: 'S/ 60-120/hora',
    location: 'Arequipa',
    image: 'https://i.pravatar.cc/150?img=45',
    verified: true,
    experience: '12 años'
  },
  {
    id: 3,
    name: 'Carlos Ramírez',
    service: 'Carpintería',
    rating: 4.7,
    reviewCount: 89,
    priceRange: 'S/ 40-90/hora',
    location: 'Cusco',
    image: 'https://i.pravatar.cc/150?img=33',
    verified: true,
    experience: '6 años'
  },
  {
    id: 4,
    name: 'Ana Martínez',
    service: 'Pintura',
    rating: 4.9,
    reviewCount: 156,
    priceRange: 'S/ 35-80/hora',
    location: 'Lima',
    image: 'https://i.pravatar.cc/150?img=47',
    verified: true,
    experience: '10 años'
  },
  {
    id: 5,
    name: 'Roberto Silva',
    service: 'Jardinería',
    rating: 4.6,
    reviewCount: 74,
    priceRange: 'S/ 30-70/hora',
    location: 'Trujillo',
    image: 'https://i.pravatar.cc/150?img=51',
    verified: false,
    experience: '5 años'
  },
  {
    id: 6,
    name: 'Laura Torres',
    service: 'Limpieza',
    rating: 4.8,
    reviewCount: 198,
    priceRange: 'S/ 25-60/hora',
    location: 'Arequipa',
    image: 'https://i.pravatar.cc/150?img=44',
    verified: true,
    experience: '7 años'
  }
]

const categories = [
  'Todos', 'Plomería', 'Electricista', 'Carpintería', 'Pintura', 
  'Jardinería', 'Limpieza', 'Albañilería', 'Cerrajería'
]

const SearchServices = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    location: '',
    minRating: 0,
    maxPrice: '',
    verified: false
  })
  const navigate = useNavigate()

  const handleProviderClick = (providerId) => {
    navigate(`/profile/${providerId}`)
  }

  const filteredProviders = mockProviders.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         provider.service.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'Todos' || provider.service === selectedCategory
    const matchesLocation = !filters.location || provider.location.toLowerCase().includes(filters.location.toLowerCase())
    const matchesRating = provider.rating >= filters.minRating
    const matchesVerified = !filters.verified || provider.verified

    return matchesSearch && matchesCategory && matchesLocation && matchesRating && matchesVerified
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Search */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Encuentra el profesional perfecto
          </h1>
          <p className="text-xl text-primary-100 mb-8 text-center">
            Miles de expertos verificados listos para ayudarte
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 py-3 bg-gray-50 rounded-xl">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="¿Qué servicio necesitas?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-500"
              />
            </div>
            <button className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors">
              Buscar
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Categories */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Categorías</h2>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              <Filter className="w-5 h-5" />
              <span>Filtros</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mb-8 card animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Filtros Avanzados</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ubicación
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Ciudad o estado"
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Calificación mínima
                </label>
                <select
                  value={filters.minRating}
                  onChange={(e) => setFilters({ ...filters, minRating: parseFloat(e.target.value) })}
                  className="input-field"
                >
                  <option value={0}>Todas</option>
                  <option value={4}>4+ estrellas</option>
                  <option value={4.5}>4.5+ estrellas</option>
                  <option value={4.8}>4.8+ estrellas</option>
                </select>
              </div>

              <div className="flex items-end">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.verified}
                    onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                    className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Solo verificados</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Mostrando <span className="font-semibold text-gray-900">{filteredProviders.length}</span> resultados
          </p>
        </div>

        {/* Providers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.map((provider) => (
            <div
              key={provider.id}
              onClick={() => handleProviderClick(provider.id)}
              className="card cursor-pointer group hover:scale-105 transition-transform duration-200"
            >
              {/* Provider Image */}
              <div className="relative mb-4">
                <img
                  src={provider.image}
                  alt={provider.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
                {provider.verified && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Verificado</span>
                  </div>
                )}
              </div>

              {/* Provider Info */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                  {provider.name}
                </h3>
                <p className="text-primary-600 font-semibold mb-3">{provider.service}</p>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="font-bold text-gray-900">{provider.rating}</span>
                  </div>
                  <span className="text-gray-500 text-sm">({provider.reviewCount} reseñas)</span>
                </div>

                {/* Location and Experience */}
                <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{provider.location}</span>
                  </div>
                  <span>•</span>
                  <span>{provider.experience}</span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div className="flex items-center space-x-1 text-gray-900 font-semibold">
                    <DollarSign className="w-5 h-5" />
                    <span>{provider.priceRange}</span>
                  </div>
                  <button className="text-primary-600 hover:text-primary-700 font-semibold text-sm">
                    Ver perfil →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProviders.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-200 rounded-full mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No se encontraron resultados</h3>
            <p className="text-gray-600">Intenta ajustar tus filtros o búsqueda</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchServices

