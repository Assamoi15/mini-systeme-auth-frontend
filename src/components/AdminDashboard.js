import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { logout, getUsername, getAllUsers, deleteUser, getStats } from '../services/api';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ total: 0, admins: 0, users: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const username = getUsername();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [usersRes, statsRes] = await Promise.all([
        getAllUsers(),
        getStats()
      ]);
      setUsers(usersRes.data);
      setStats(statsRes.data);
    } catch (err) {
      toast.error('❌ Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, deleteUsername) => {
    if (window.confirm(`🗑️ Supprimer ${deleteUsername} ?`)) {
      try {
        await deleteUser(id);
        toast.success(`✅ ${deleteUsername} supprimé !`);
        loadData();
      } catch (err) {
        toast.error('❌ Erreur de suppression');
      }
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('👋 À bientôt !');
    setTimeout(() => navigate('/login'), 1000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-accent via-pink-500 to-red-500 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="text-8xl"
        >
          ⚡
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-pink-500 to-red-500 p-4 md:p-8">
      <Toaster position="top-right" />
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <div className="flex items-center gap-4">
          <span className="text-5xl">👨‍💼</span>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Dashboard Admin</h1>
            <p className="text-gray-600">Gestion complète du système</p>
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

      {/* Statistiques */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="stat-card bg-gradient-to-br from-blue-500 to-blue-600"
        >
          <div className="text-6xl mb-3">👥</div>
          <h3 className="text-xl font-semibold mb-2">Total Utilisateurs</h3>
          <motion.p
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-5xl font-bold"
          >
            {stats.total}
          </motion.p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="stat-card bg-gradient-to-br from-red-500 to-red-600"
        >
          <div className="text-6xl mb-3">👨‍💼</div>
          <h3 className="text-xl font-semibold mb-2">Administrateurs</h3>
          <motion.p
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-5xl font-bold"
          >
            {stats.admins}
          </motion.p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="stat-card bg-gradient-to-br from-green-500 to-green-600"
        >
          <div className="text-6xl mb-3">👤</div>
          <h3 className="text-xl font-semibold mb-2">Utilisateurs</h3>
          <motion.p
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-5xl font-bold"
          >
            {stats.users}
          </motion.p>
        </motion.div>
      </div>

      {/* Tableau des utilisateurs */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="card"
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="text-4xl">📋</span>
          <h2 className="text-2xl font-bold text-gray-800">Liste des utilisateurs</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-gray-100 to-gray-200 border-b-2 border-gray-300">
                <th className="px-6 py-4 text-left font-bold text-gray-700">ID</th>
                <th className="px-6 py-4 text-left font-bold text-gray-700">Username</th>
                <th className="px-6 py-4 text-left font-bold text-gray-700">Rôle</th>
                <th className="px-6 py-4 text-left font-bold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {users.map((user, index) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-gray-700">{user.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{user.role === 'ADMIN' ? '👨‍💼' : '👤'}</span>
                        <span className="font-semibold text-gray-800">{user.username}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <motion.span
                        whileHover={{ scale: 1.1 }}
                        className={`inline-block px-4 py-2 rounded-full text-white font-bold text-sm ${
                          user.role === 'ADMIN'
                            ? 'bg-gradient-to-r from-red-500 to-red-600'
                            : 'bg-gradient-to-r from-blue-500 to-blue-600'
                        }`}
                      >
                        {user.role}
                      </motion.span>
                    </td>
                    <td className="px-6 py-4">
                      {user.username !== username ? (
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleDelete(user.id, user.username)}
                          className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-lg 
                                   shadow-md hover:shadow-lg transition-all"
                        >
                          🗑️ Supprimer
                        </motion.button>
                      ) : (
                        <span className="text-gray-400 font-semibold">Vous</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

export default AdminDashboard;