import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/api';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function handleRegister() {
    const data = await register(name, email, password);
    if (data?.token) {
      localStorage.setItem('token', data.token);
      nav('/chat');
    } else {
      alert(data.message || 'Register failed');
    }
  }

  return (
    <div className="relative h-screen flex items-center justify-center 
                    bg-linear-to-br from-teal-300 via-green-400 to-emerald-600">
      
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 p-8 shadow-2xl rounded-xl bg-white w-96 max-w-sm border border-gray-100 backdrop-blur-sm bg-opacity-80">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">Create Account</h2>
        
        <input 
          className="w-full border border-gray-300 p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500" 
          placeholder="Name" 
          onChange={(e)=>setName(e.target.value)} 
        />
        <input 
          className="w-full border border-gray-300 p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500" 
          placeholder="Email" 
          onChange={(e)=>setEmail(e.target.value)} 
        />
        <input 
          className="w-full border border-gray-300 p-3 mb-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500" 
          type="password" 
          placeholder="Password" 
          onChange={(e)=>setPassword(e.target.value)} 
        />
        <button 
          className="w-full bg-emerald-600 text-white p-3 rounded-lg font-semibold hover:bg-emerald-700 transition duration-150" 
          onClick={handleRegister}
        >
          Register
        </button>
        <p className="text-sm text-center mt-4 text-gray-600">
          Already have an account? <a href="/login" className="font-medium text-lime-600 hover:text-lime-700">Login</a>
        </p>
      </div>
    </div>
  );
}