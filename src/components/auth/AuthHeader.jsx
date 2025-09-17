function AuthHeader() {
  return (
    <header className="flex h-16 w-full items-center justify-between px-6 py-4">
      <div className="flex items-center space-x-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600" style={{ boxShadow: '0 0 20px rgba(13, 128, 242, 0.3)' }}>
          <span className="text-sm font-bold text-white">FG</span>
        </div>
        <span className="text-lg font-semibold text-primary">FreeGpt</span>
      </div>
    </header>
  )
}

export default AuthHeader
