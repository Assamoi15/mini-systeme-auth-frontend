import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { logout, getUsername, changePassword } from '../services/api';

function UserDashboard() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const username = getUsername();

  const handleLogout = () => {
    logout();
    toast.success('👋 À bientôt !');
    setTimeout(() => navigate('/login'), 1000);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await changePassword(oldPassword, newPassword);
      toast.success('✅ Mot de passe modifié !');
      setOldPassword('');
      setNewPassword('');
    } catch (err) {
      toast.error(err.response?.data?.error || '❌ Erreur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg p-4 md:p-8">
      <Toaster position="top-right" />
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <div className="flex items-center gap-4">
          <span className="text-5xl">👤</span>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Dashboard Utilisateur</h1>
            <p className="text-gray-600">Bienvenue, <span className="font-semibold text-primary">{username}</span></p>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="btn-danger"
        >
          Déconnexion
        </motion.button>
      </motion.div>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Carte Profil */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">📋</span>
            <h2 className="text-2xl font-bold text-gray-800">Mon Profil</h2>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-l-4 border-primary">
              <p className="text-sm text-gray-600 font-semibold mb-1">Nom d'utilisateur</p>
              <p className="text-lg font-bold text-gray-800">{username}</p>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border-l-4 border-success">
              <p className="text-sm text-gray-600 font-semibold mb-1">Rôle</p>
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-full text-sm">
                👤 USER
              </span>
            </div>

            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-secondary">
              <p className="text-sm text-gray-600 font-semibold mb-1">Statut</p>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                <p className="text-lg font-bold text-gray-800">Actif</p>
              </div>
            </div>
          </div>

          {/* Barre de progression décorative */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="mt-6 h-2 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
          />
        </motion.div>

        {/* Carte Changement de mot de passe */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">🔐</span>
            <h2 className="text-2xl font-bold text-gray-800">Sécurité</h2>
          </div>
          
          <form onSubmit={handleChangePassword} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ancien mot de passe
              </label>
              <input
                type="password"
                placeholder="Entrez votre ancien mot de passe"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nouveau mot de passe
              </label>
              <input
                type="password"
                placeholder="Entrez votre nouveau mot de passe"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="input-field"
                required
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="btn-primary w-full"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Modification...
                </span>
              ) : (
                '✓ Modifier le mot de passe'
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default UserDashboard;