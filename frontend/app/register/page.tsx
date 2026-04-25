'use client'
import { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      // Mengirim data pendaftaran ke Backend port 5000
      await axios.post('http://localhost:5000/api/register', { username, password })
      alert('Registrasi Berhasil! Sekarang silakan login.')
      router.push('/login')
    } catch (err) {
      alert('Registrasi Gagal! Pastikan terminal backend menyala.')
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50 text-black">
      <div className="p-8 bg-white shadow-xl rounded-2xl border border-pink-200 w-96">
        <h1 className="text-3xl font-bold text-pink-600 mb-6 text-center">Daftar Akun Baru</h1>
        <form onSubmit={handleRegister} className="flex flex-col">
          <input className="border-2 p-3 rounded-lg mb-4" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
          <input className="border-2 p-3 rounded-lg mb-6" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="bg-pink-500 text-white py-3 rounded-lg font-bold hover:bg-pink-600 transition">
            Daftar Sekarang
          </button>
        </form>
      </div>
    </div>
  )
}