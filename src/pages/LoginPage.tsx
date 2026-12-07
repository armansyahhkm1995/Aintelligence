import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Eye, EyeOff } from 'lucide-react'
import rriLogo from '../assets/rri-logo.svg'
import loginHero from '../assets/login-hero.png'
import cfBrand from '../assets/cloudflare-brand.svg'

export const LoginPage: React.FC = () => {
  const { login } = useApp()
  const [identifier, setIdentifier] = useState('admin@rri.co.id')
  const [password, setPassword] = useState('••••••••••••')
  const [showPassword, setShowPassword] = useState(false)
  const [isHumanVerified, setIsHumanVerified] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!identifier || !password) {
      setErrorMsg('Harap masukkan NIP/email dan kata sandi.')
      return
    }
    if (!isHumanVerified) {
      setErrorMsg('Harap centang verifikasi "Verify you are human".')
      return
    }
    setErrorMsg('')
    login(identifier, password)
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white select-none">
      {/* Left Hero Section (720px in Figma, exactly matches figma_login_screen.png) */}
      <div className="hidden lg:block w-[720px] shrink-0 h-full bg-[#1866EF] overflow-hidden">
        <img
          src={loginHero}
          alt="RRI Riset & Produksi Berita"
          className="w-full h-full object-cover object-left"
        />
      </div>

      {/* Right Form Section (560px in Figma) */}
      <div className="flex-1 flex items-center justify-center p-8 sm:p-12 overflow-y-auto bg-white">
        <div className="w-full max-w-[400px] space-y-6">
          {/* RRI Logo Mark */}
          <div>
            <img
              src={rriLogo}
              alt="Radio Republik Indonesia"
              className="h-8 w-auto object-contain object-left mb-4"
            />
          </div>

          {/* Login Form */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-[#1866EF] tracking-tight">
                  Selamat datang
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Silakan masuk menggunakan NIP atau Email Anda.
                </p>
              </div>

              {errorMsg && (
                <div className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-2.5 rounded-[6px]">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                {/* Identifier Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-900 block">
                    Masukkan NIP / email pengguna <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Masukkan NIP / email pengguna di sini ..."
                    className="w-full h-[40px] px-3.5 text-xs bg-white border border-[#DBEAFE] rounded-[6px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                  />
                </div>

                {/* Password Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-900 block">
                    Masukkan kata sandi pengguna <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan kata sandi di sini..."
                      className="w-full h-[40px] pl-3.5 pr-10 text-xs bg-white border border-[#DBEAFE] rounded-[6px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 text-slate-400" />
                      ) : (
                        <Eye className="w-4 h-4 text-slate-400" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Cloudflare Turnstile Box matching Figma */}
                <div className="flex items-center justify-between p-3.5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-[6px]">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isHumanVerified}
                      onChange={(e) => setIsHumanVerified(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <span className="text-xs text-slate-700 font-medium">
                      Verify you are human
                    </span>
                  </label>

                  <img
                    src={cfBrand}
                    alt="Cloudflare"
                    className="h-8 w-auto object-contain"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full h-[40px] bg-[#1866EF] hover:bg-blue-600 text-white text-xs font-semibold rounded-[6px] transition-colors shadow-xs"
                >
                  Masuk
                </button>
              </form>
            </div>
        </div>
      </div>
    </div>
  )
}
