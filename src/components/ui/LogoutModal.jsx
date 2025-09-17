import React from 'react'
import { Modal } from './index'

const LogoutModal = ({ isOpen, onClose, onConfirm }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Logout Confirmation"
      confirmText="Logout"
      cancelText="Cancel"
      onConfirm={onConfirm}
    >
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <p className="text-gray-700">
            Are you sure you want to logout? You will need to sign in again to access your account.
          </p>
        </div>
      </div>
    </Modal>
  )
}

export default LogoutModal
