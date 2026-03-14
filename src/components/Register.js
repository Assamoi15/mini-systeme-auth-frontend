import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { register } from '../services/api';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(username, password);
      toast.success('🎉 Compte créé avec succès !', {
        duration: 2000,
        style: {
          background: '#10b981',
          color: '#fff',
          fontWeight: 'bold',
        },
      });
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      toast.error('❌ Erreur lors de la création', {
        duration: 3000,
        style: {
          background: '#ef4444',
          color: '#fff',
          fontWeight: 'bold',
        },
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-pink-500 to-red-500 flex items-center justify-center p-4">
      <Toaster position="top-right" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="card w-full max-w-md"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="text-center mb-6"
        >
          <span className="text-6xl">📝</span>
        </motion.div>

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Inscription
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nom d'utilisateur
            </label>
            <input
              type="text"
              placeholder="Choisissez un nom d'utilisateur"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="Choisissez un mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              required
            />
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-accent to-pink-500 text-white font-bold rounded-lg 
                     shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Création...
              </span>
            ) : (
              "S'inscrire"
            )}
          </motion.button>
        </form>
        
        <p className="text-center mt-6 text-gray-600">
          Déjà un compte ?{' '}
          <a href="/login" className="text-pink-500 font-bold hover:underline">
            Se connecter
          </a>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;