'use client'
import { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      // 1. Kirim data ke Backend port 5000 (Syarat UTS No. 15)
      const res = await axios.post('http://localhost:5000/api/login', { 
        username, 
        password 
      })
      
      // 2. Simpan token JWT ke localStorage (Syarat UTS No. 17)
      localStorage.setItem('token', res.data.token) 
      
      alert('Login Berhasil! Selamat datang di Glow & Grace.')
      
      // 3. PINDAH KE HALAMAN UTAMA (Ini sudah ada di kode kamu)
      router.push('/') 
      
    } catch (err: any) {
      // Memberikan pesan error yang lebih spesifik jika login gagal
      const errorMessage = err.response?.data?.message || 'Pastikan server backend menyala atau kamu sudah daftar ulang.';
      alert(`Login Gagal: ${errorMessage}`)
      console.error(err)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#fff5f6] text-black">
      <div className="p-10 bg-white shadow-2xl rounded-[40px] border border-pink-100 w-96 text-center">
        <h1 className="text-3xl font-serif italic font-bold text-[#d4418e] mb-8">Login Glow & Grace</h1>
        
        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <input 
            required
            className="border-2 border-pink-100 p-3 rounded-xl focus:outline-none focus:border-pink-400" 
            placeholder="Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
          />
          <input 
            required
            className="border-2 border-pink-100 p-3 rounded-xl focus:outline-none focus:border-pink-400" 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
          />
          <button 
            type="submit" 
            className="bg-[#f24191] text-white py-4 rounded-xl font-bold shadow-lg hover:bg-pink-600 transition-all uppercase tracking-widest text-xs"
          >
            Masuk Sekarang
          </button>
        </form>
        
        <p className="mt-6 text-sm">
          Belum punya akun? <a href="/register" className="text-pink-500 font-bold hover:underline">Daftar di sini</a>
        </p>
      </div>
      
      {/* Footer identitas untuk laporan (Opsional) */}
      <p className="mt-4 text-[10px] text-gray-400 uppercase tracking-widest">Alifia Indah Balkis | Informatics</p>
    </div>
  )
}