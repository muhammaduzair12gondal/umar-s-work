import { useState, useEffect } from 'react'
import { supabase } from '../utils/supabase'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, Bot, Cpu, ArrowLeft, KeyRound } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setMode('recovery')
      }
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    if (!email || !password) { setError('Please fill in all fields'); return }
    setLoading(true)
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password })
      if (authError) throw authError
      if (data?.user) window.location.href = '/'
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    if (!email || !password) { setError('Please fill in all fields'); return }
    if (password !== confirmPassword) { setError('Passwords do not match'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    try {
      const { data, error: authError } = await supabase.auth.signUp({ email, password })
      if (authError) throw authError
      if (data?.user?.identities?.length === 0) {
        setError('An account with this email already exists')
      } else {
        setSuccess('Account created! Check your email for confirmation.')
        setMode('login')
      }
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleForgotPassword = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    if (!email) { setError('Please enter your email'); return }
    setLoading(true)
    try {
      const { error: authError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/login',
      })
      if (authError) throw authError
      setSuccess('Password reset link sent! Check your email.')
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleUpdatePassword = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    if (!password) { setError('Please enter a new password'); return }
    if (password !== confirmPassword) { setError('Passwords do not match'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    try {
      const { error: authError } = await supabase.auth.updateUser({ password })
      if (authError) throw authError
      setSuccess('Password updated successfully! Redirecting...')
      setTimeout(() => { window.location.href = '/' }, 1500)
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const switchMode = (newMode) => {
    setMode(newMode)
    setError(null)
    setSuccess(null)
    setPassword('')
    setConfirmPassword('')
  }

  const formTitle = {
    login: 'Welcome Back',
    signup: 'Create Account',
    forgot: 'Reset Password',
    recovery: 'Set New Password',
  }[mode]

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050816]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#9d4edd]/15 blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00f6ff]/15 blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-[#22d3ee]/10 blur-[120px] animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-10 w-full max-w-md px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 mb-4 shadow-lg">
            <Bot className="w-8 h-8 text-[#00f6ff]" />
          </div>
          <h1 className="text-2xl font-bold text-white">AI Agency</h1>
          <p className="text-gray-400 text-sm mt-1">Admin Dashboard</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] p-8"
        >
          <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#00f6ff] to-transparent opacity-50" />

          {/* Tabs — hide during forgot/recovery */}
          {mode !== 'forgot' && mode !== 'recovery' && (
            <div className="flex mb-6 bg-white/5 rounded-lg p-1">
              <button onClick={() => switchMode('login')} className={`flex-1 py-2 text-sm font-medium rounded-md transition-all duration-300 ${mode === 'login' ? 'bg-gradient-to-r from-[#00f6ff]/20 to-[#9d4edd]/20 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}>Login</button>
              <button onClick={() => switchMode('signup')} className={`flex-1 py-2 text-sm font-medium rounded-md transition-all duration-300 ${mode === 'signup' ? 'bg-gradient-to-r from-[#00f6ff]/20 to-[#9d4edd]/20 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}>Sign Up</button>
            </div>
          )}

          {/* Title */}
          <h2 className="text-xl font-semibold text-white mb-6">{formTitle}</h2>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</motion.div>
            )}
            {success && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm">{success}</motion.div>
            )}
          </AnimatePresence>

          {mode === 'forgot' && (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <p className="text-sm text-gray-400 mb-4">Enter your email and we'll send you a reset link.</p>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5 font-medium">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#00f6ff]/50 focus:ring-1 focus:ring-[#00f6ff]/20 transition-all duration-300" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 rounded-lg bg-gradient-to-r from-[#00f6ff] to-[#9d4edd] text-white font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(0,246,255,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Mail className="w-4 h-4" /> Send Reset Link</>}
              </button>
              <button type="button" onClick={() => switchMode('login')} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors mx-auto mt-2">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
              </button>
            </form>
          )}

          {mode === 'recovery' && (
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="flex items-center gap-3 mb-4 p-3 rounded-lg bg-[#00f6ff]/5 border border-[#00f6ff]/20">
                <KeyRound className="w-5 h-5 text-[#00f6ff] shrink-0" />
                <p className="text-sm text-gray-300">Choose a new password for your account.</p>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5 font-medium">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#00f6ff]/50 focus:ring-1 focus:ring-[#00f6ff]/20 transition-all duration-300" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5 font-medium">Confirm New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input type={showPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#00f6ff]/50 focus:ring-1 focus:ring-[#00f6ff]/20 transition-all duration-300" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 rounded-lg bg-gradient-to-r from-[#00f6ff] to-[#9d4edd] text-white font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(0,246,255,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Update Password <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></>}
              </button>
            </form>
          )}

          {(mode === 'login' || mode === 'signup') && (
            <form onSubmit={mode === 'login' ? handleLogin : handleSignUp} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5 font-medium">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#00f6ff]/50 focus:ring-1 focus:ring-[#00f6ff]/20 transition-all duration-300" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5 font-medium">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#00f6ff]/50 focus:ring-1 focus:ring-[#00f6ff]/20 transition-all duration-300" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <AnimatePresence>
                {mode === 'signup' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input type={showPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#00f6ff]/50 focus:ring-1 focus:ring-[#00f6ff]/20 transition-all duration-300" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {mode === 'login' && (
                <div className="text-right">
                  <button type="button" onClick={() => switchMode('forgot')} className="text-xs text-gray-500 hover:text-[#00f6ff] transition-colors">Forgot password?</button>
                </div>
              )}

              <button type="submit" disabled={loading} className="w-full py-3 rounded-lg bg-gradient-to-r from-[#00f6ff] to-[#9d4edd] text-white font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(0,246,255,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>{mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></>}
              </button>
            </form>
          )}

          {/* Footer Links */}
          {mode === 'login' && (
            <p className="mt-6 text-center text-xs text-gray-600">
              Don't have an account? <button onClick={() => switchMode('signup')} className="text-[#00f6ff] hover:underline font-medium">Sign up</button>
            </p>
          )}
          {mode === 'signup' && (
            <p className="mt-6 text-center text-xs text-gray-600">
              Already have an account? <button onClick={() => switchMode('login')} className="text-[#00f6ff] hover:underline font-medium">Sign in</button>
            </p>
          )}
        </motion.div>

        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="absolute -top-8 -right-8 w-14 h-14 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-lg hidden sm:flex">
          <Cpu className="w-6 h-6 text-[#9d4edd]/70" />
        </motion.div>
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }} className="absolute -bottom-6 -left-6 w-12 h-12 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-lg hidden sm:flex">
          <Sparkles className="w-5 h-5 text-[#00f6ff]/70" />
        </motion.div>
      </div>
    </div>
  )
}
