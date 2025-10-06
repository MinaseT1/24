"use client"

import { useEffect } from 'react'
import { X, Phone, MessageCircle, Clock, Users } from 'lucide-react'

interface RegistrationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Start Your Coding Journey</h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <p className="text-blue-100 text-sm mt-1">
            Contact us to register for our coding programs
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Contact Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
              <div className="bg-blue-100 p-2 rounded-full">
                <Phone className="text-blue-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Call Us</h3>
                <p className="text-blue-600 font-medium">+251 934751293</p>
                <p className="text-blue-600 font-medium">+251 926431008</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
              <div className="bg-green-100 p-2 rounded-full">
                <MessageCircle className="text-green-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">WhatsApp</h3>
                <p className="text-green-600 font-medium">+251 934751293</p>
              </div>
            </div>
          </div>

          {/* Program Info */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <h3 className="font-semibold text-gray-800 flex items-center">
              <Users className="mr-2 text-purple-600" size={18} />
              Program Information
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center">
                <Clock className="mr-2 text-gray-400" size={16} />
                <span>Ages: Grade 2-8 and High School</span>
              </div>
              <div className="flex items-center">
                <Clock className="mr-2 text-gray-400" size={16} />
                <span>Duration: Flexible scheduling available</span>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="text-center space-y-3">
            <p className="text-gray-600 text-sm">
              Call or message us to discuss your child&apos;s coding education journey. 
              Our team will help you choose the right program and schedule.
            </p>
            
            <div className="flex space-x-2">
              <a
                href="tel:+251911123456"
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/251911123456"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors text-center"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}