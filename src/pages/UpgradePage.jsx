import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'

function UpgradePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [selectedPlan, setSelectedPlan] = useState('free')
  const [isUpgrading, setIsUpgrading] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const handleUpgrade = async (plan) => {
    setIsUpgrading(true)
    setSelectedPlan(plan)
    
    // Simulate upgrade process
    setTimeout(() => {
      console.log(`Upgrading to ${plan} plan`)
      setIsUpgrading(false)
      // Here you would typically handle the upgrade logic
    }, 2000)
  }

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      features: [
        'Access to basic features',
        'Limited usage (100 requests/month)',
        'Standard support',
        'Basic templates'
      ],
      isCurrent: true,
      buttonText: 'Current Plan',
      buttonStyle: 'bg-gray-600 hover:bg-gray-700 cursor-not-allowed',
      icon: '🆓',
      description: 'Perfect for getting started'
    },
    {
      id: 'plus',
      name: 'Plus',
      price: '$20',
      period: '/month',
      features: [
        'Access to all features',
        'Unlimited usage',
        'Priority support',
        'Advanced templates',
        'Custom integrations',
        'Analytics dashboard'
      ],
      isPopular: true,
      buttonText: 'Upgrade',
      buttonStyle: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200',
      icon: '⭐',
      description: 'Most popular choice'
    },
    {
      id: 'team',
      name: 'Team',
      price: '$30',
      period: '/month',
      features: [
        'Everything in Plus',
        'Team collaboration tools',
        'Admin dashboard',
        'Custom branding',
        'API access',
        'Dedicated support',
        'Team analytics'
      ],
      buttonText: 'Upgrade',
      buttonStyle: 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200',
      icon: '👥',
      description: 'For growing teams'
    }
  ]

  // Default conversation data for non-chat pages
  const defaultConversationData = {
    conversations: [],
    currentConversationId: null,
    loadConversation: () => {},
    loadConversations: () => {},
    clearChat: () => {}
  }

  return (
    <Layout conversationData={defaultConversationData}>
      {/* Main Content */}
      <main className="flex-1 p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Upgrade Your Plan
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Unlock powerful features and take your productivity to the next level
            </p>
          </div>
          
          {/* Account Section */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8 shadow-2xl border border-gray-600">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Account</h2>
                    <p className="text-lg text-gray-300">{user?.email || 'uzair@example.com'}</p>
                  </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  Log out
                </button>
              </div>
            </div>
          </div>

          {/* Upgrade Plan Section */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Choose Your Plan</h2>
              <p className="text-gray-300 text-lg">Select the perfect plan for your needs</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <div 
                  key={plan.id}
                  className={`relative group transition-all duration-300 transform hover:scale-105 ${
                    plan.isPopular ? 'lg:scale-110 z-10' : ''
                  }`}
                >
                  {plan.isPopular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                        ⭐ MOST POPULAR
                      </div>
                    </div>
                  )}
                  
                  <div 
                    className={`relative p-8 rounded-2xl shadow-2xl transition-all duration-300 ${
                      plan.isPopular 
                        ? 'bg-gradient-to-br from-blue-900 to-purple-900 border-2 border-blue-400 shadow-blue-500/25' 
                        : 'bg-gradient-to-br from-gray-800 to-gray-700 border border-gray-600'
                    }`}
                  >
                    {/* Plan Icon */}
                    <div className="text-center mb-6">
                      <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4 ${
                        plan.isPopular 
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-400' 
                          : 'bg-gradient-to-r from-gray-500 to-gray-600'
                      }`}>
                        {plan.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                      <p className="text-gray-300 text-sm">{plan.description}</p>
                    </div>
                    
                    {/* Price */}
                    <div className="text-center mb-8">
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-5xl font-bold text-white">{plan.price}</span>
                        <span className="text-gray-300 text-lg">{plan.period}</span>
                      </div>
                    </div>
                    
                    {/* Features */}
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-0.5">
                            <span className="material-symbols-outlined text-white text-sm">check</span>
                          </div>
                          <span className="text-gray-200 text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Button */}
                    <button
                      onClick={() => handleUpgrade(plan.id)}
                      disabled={plan.isCurrent || isUpgrading}
                      className={`w-full py-4 px-6 rounded-xl font-bold text-white transition-all duration-200 transform hover:scale-105 shadow-lg ${
                        plan.isCurrent 
                          ? 'bg-gray-600 cursor-not-allowed opacity-50' 
                          : plan.buttonStyle
                      }`}
                    >
                      {isUpgrading && selectedPlan === plan.id ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Upgrading...
                        </div>
                      ) : (
                        plan.buttonText
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8 border border-gray-600">
              <h3 className="text-2xl font-bold text-white mb-4">Why Upgrade?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-white text-2xl">speed</span>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Faster Performance</h4>
                  <p className="text-gray-300 text-sm">Get priority processing and faster response times</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-white text-2xl">support_agent</span>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">24/7 Support</h4>
                  <p className="text-gray-300 text-sm">Get help whenever you need it with priority support</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-white text-2xl">trending_up</span>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Advanced Analytics</h4>
                  <p className="text-gray-300 text-sm">Track your usage and optimize your workflow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  )
}

export default UpgradePage
