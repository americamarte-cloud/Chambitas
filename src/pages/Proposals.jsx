import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  MessageSquare, Calendar, DollarSign, MapPin, Clock, 
  CheckCircle, XCircle, AlertCircle, Filter, Search 
} from 'lucide-react'

const Proposals = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Mock proposals data
  const proposals = [
    {
      id: 1,
      clientName: 'María González',
      clientAvatar: 'https://i.pravatar.cc/100?img=45',
      service: 'Plomería',
      description: 'Necesito reparar una fuga en el baño principal. Es urgente.',
      date: '2024-10-28',
      budget: 1500,
      location: 'Lima, Miraflores',
      status: 'pending',
      createdAt: '2024-10-26',
      urgent: true
    },
    {
      id: 2,
      clientName: 'Carlos Ramírez',
      clientAvatar: 'https://i.pravatar.cc/100?img=33',
      service: 'Plomería',
      description: 'Instalación de lavabo nuevo en cocina.',
      date: '2024-10-30',
      budget: 2000,
      location: 'Lima, San Isidro',
      status: 'accepted',
      createdAt: '2024-10-25',
      urgent: false
    },
    {
      id: 3,
      clientName: 'Ana Martínez',
      clientAvatar: 'https://i.pravatar.cc/100?img=47',
      service: 'Plomería',
      description: 'Mantenimiento preventivo de tuberías.',
      date: '2024-11-02',
      budget: 1000,
      location: 'Lima, San Borja',
      status: 'completed',
      createdAt: '2024-10-20',
      urgent: false
    },
    {
      id: 4,
      clientName: 'Roberto Silva',
      clientAvatar: 'https://i.pravatar.cc/100?img=51',
      service: 'Plomería',
      description: 'Cambio de calentador de agua.',
      date: '2024-10-27',
      budget: 3000,
      location: 'Lima, Surco',
      status: 'rejected',
      createdAt: '2024-10-24',
      urgent: false
    },
    {
      id: 5,
      clientName: 'Laura Torres',
      clientAvatar: 'https://i.pravatar.cc/100?img=44',
      service: 'Plomería',
      description: 'Reparación de fuga en jardín.',
      date: '2024-10-29',
      budget: 1200,
      location: 'Lima, Barranco',
      status: 'pending',
      createdAt: '2024-10-26',
      urgent: false
    }
  ]

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-700',
        border: 'border-yellow-200',
        icon: AlertCircle,
        label: 'Pendiente'
      },
      accepted: {
        bg: 'bg-blue-100',
        text: 'text-blue-700',
        border: 'border-blue-200',
        icon: CheckCircle,
        label: 'Aceptada'
      },
      completed: {
        bg: 'bg-green-100',
        text: 'text-green-700',
        border: 'border-green-200',
        icon: CheckCircle,
        label: 'Completada'
      },
      rejected: {
        bg: 'bg-red-100',
        text: 'text-red-700',
        border: 'border-red-200',
        icon: XCircle,
        label: 'Rechazada'
      }
    }

    const config = statusConfig[status]
    const Icon = config.icon

    return (
      <span className={`badge ${config.bg} ${config.text} border ${config.border} flex items-center space-x-1`}>
        <Icon className="w-4 h-4" />
        <span>{config.label}</span>
      </span>
    )
  }

  const handleAcceptProposal = (proposalId) => {
    console.log('Accepting proposal:', proposalId)
    // In real app, update status in backend
    alert('Propuesta aceptada! El cliente será notificado.')
  }

  const handleRejectProposal = (proposalId) => {
    console.log('Rejecting proposal:', proposalId)
    // In real app, update status in backend
    alert('Propuesta rechazada.')
  }

  const handleViewChat = (proposalId) => {
    navigate(`/chat/${proposalId}`)
  }

  const filteredProposals = proposals.filter(proposal => {
    const matchesTab = activeTab === 'all' || proposal.status === activeTab
    const matchesSearch = 
      proposal.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proposal.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proposal.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  const tabs = [
    { id: 'all', label: 'Todas', count: proposals.length },
    { id: 'pending', label: 'Pendientes', count: proposals.filter(p => p.status === 'pending').length },
    { id: 'accepted', label: 'Aceptadas', count: proposals.filter(p => p.status === 'accepted').length },
    { id: 'completed', label: 'Completadas', count: proposals.filter(p => p.status === 'completed').length }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Mis Propuestas</h1>
          <p className="text-xl text-primary-100">
            Gestiona tus solicitudes de servicio
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por cliente, descripción o ubicación..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-semibold transition-all duration-200 border-b-2 ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Proposals List */}
        <div className="space-y-6">
          {filteredProposals.length === 0 ? (
            <div className="text-center py-12 card">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-200 rounded-full mb-4">
                <MessageSquare className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No hay propuestas</h3>
              <p className="text-gray-600">
                {activeTab === 'all' 
                  ? 'Aún no has recibido solicitudes de servicio.'
                  : `No tienes propuestas ${tabs.find(t => t.id === activeTab)?.label.toLowerCase()}.`
                }
              </p>
            </div>
          ) : (
            filteredProposals.map((proposal) => (
              <div key={proposal.id} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  {/* Client Info */}
                  <div className="flex items-start space-x-4 flex-1">
                    <img
                      src={proposal.clientAvatar}
                      alt={proposal.clientName}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{proposal.clientName}</h3>
                        {proposal.urgent && (
                          <span className="badge bg-red-100 text-red-700 border border-red-200">
                            Urgente
                          </span>
                        )}
                      </div>
                      <p className="text-primary-600 font-semibold mb-2">{proposal.service}</p>
                      <p className="text-gray-700 mb-4">{proposal.description}</p>

                      {/* Details Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>Fecha: <span className="font-semibold text-gray-900">{proposal.date}</span></span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <DollarSign className="w-4 h-4" />
                          <span>Presupuesto: <span className="font-semibold text-gray-900">S/ {proposal.budget}</span></span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span className="font-semibold text-gray-900">{proposal.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>Recibida: <span className="font-semibold text-gray-900">{proposal.createdAt}</span></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div>
                    {getStatusBadge(proposal.status)}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
                  {proposal.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleAcceptProposal(proposal.id)}
                        className="btn-primary flex items-center space-x-2 flex-1 md:flex-initial"
                      >
                        <CheckCircle className="w-5 h-5" />
                        <span>Aceptar</span>
                      </button>
                      <button
                        onClick={() => handleRejectProposal(proposal.id)}
                        className="btn-secondary flex items-center space-x-2 flex-1 md:flex-initial border-red-300 text-red-600 hover:bg-red-50"
                      >
                        <XCircle className="w-5 h-5" />
                        <span>Rechazar</span>
                      </button>
                    </>
                  )}
                  
                  {(proposal.status === 'accepted' || proposal.status === 'completed') && (
                    <button
                      onClick={() => handleViewChat(proposal.id)}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <MessageSquare className="w-5 h-5" />
                      <span>Ver Chat</span>
                    </button>
                  )}

                  {proposal.status === 'rejected' && (
                    <button
                      disabled
                      className="btn-secondary flex items-center space-x-2 opacity-50 cursor-not-allowed"
                    >
                      <XCircle className="w-5 h-5" />
                      <span>Propuesta Rechazada</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Stats Summary */}
        {proposals.length > 0 && (
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {proposals.length}
              </div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-1">
                {proposals.filter(p => p.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-600">Pendientes</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {proposals.filter(p => p.status === 'accepted').length}
              </div>
              <div className="text-sm text-gray-600">Aceptadas</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {proposals.filter(p => p.status === 'completed').length}
              </div>
              <div className="text-sm text-gray-600">Completadas</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Proposals

