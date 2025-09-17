function SocialLogin() {
  return (
    <>
      {/* Divider */}
      <div className="my-6 flex items-center">
        <div className="flex-1 border-t border-dark-input"></div>
        <span className="px-3 text-sm text-secondary">Or continue with</span>
        <div className="flex-1 border-t border-dark-input"></div>
      </div>

      {/* Social Login Buttons */}
      <div className="space-y-3">
        <button
          type="button"
          className="btn-secondary w-full"
        >
          <div className="flex items-center justify-center space-x-2">
            <span className="material-symbols-outlined text-lg">account_circle</span>
            <span>Continue with Google</span>
          </div>
        </button>
        <button
          type="button"
          className="btn-secondary w-full"
        >
          <div className="flex items-center justify-center space-x-2">
            <span className="material-symbols-outlined text-lg">account_circle</span>
            <span>Continue with GitHub</span>
          </div>
        </button>
      </div>
    </>
  )
}

export default SocialLogin
