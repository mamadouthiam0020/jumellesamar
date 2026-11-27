import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiRefreshCw } from 'react-icons/fi';
import api from '../../utils/api';
import Loading from '../../components/Loading';
import { fadeIn, fadeInUp, staggerContainer, viewportOnce } from '../../utils/motion';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    collections: 0,
    news: 0,
    messages: 0,
    unread: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadCounts = async () => {
    setRefreshing(true);
    try {
      const { data } = await api.get('/dashboard/stats');
      setStats({
        collections: data.collections ?? 0,
        news: data.news ?? 0,
        messages: data.messages ?? 0,
        unread: data.unread ?? 0,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCounts();

    const refreshOnFocus = () => loadCounts();
    window.addEventListener('focus', refreshOnFocus);
    return () => window.removeEventListener('focus', refreshOnFocus);
  }, []);

  const cards = [
    { label: 'Collections', value: stats.collections },
    { label: 'Actualités', value: stats.news },
    { label: 'Messages', value: stats.messages },
    { label: 'Messages non lus', value: stats.unread },
  ];

  if (loading) return <Loading />;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 className="font-serifDisplay text-2xl text-ivory">Vue d'ensemble</h2>
        <button
          type="button"
          onClick={loadCounts}
          disabled={refreshing}
          className="btn-outline !py-2 flex items-center gap-2 disabled:opacity-50"
        >
          <FiRefreshCw className={refreshing ? 'animate-spin' : ''} />
          Actualiser
        </button>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {cards.map((card) => (
          <motion.div key={card.label} variants={fadeInUp} className="card-luxury rounded-none p-6">
            <p className="text-xs uppercase tracking-widest text-ivory/50 mb-2">{card.label}</p>
            <p className="font-serifDisplay text-3xl text-gradient-metal">{card.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={fadeIn} initial="hidden" animate="visible" className="mt-10 bg-noir-light p-6 border border-platine/20">
        <h3 className="text-sm uppercase tracking-widest text-platine mb-4">Conseils</h3>
        <ul className="space-y-2 text-sm text-ivory/60 leading-relaxed">
          <li>• Utilisez des images haute résolution (au moins 1200px) pour un rendu optimal.</li>
          <li>• Pensez à marquer vos collections comme "En vedette" pour l'accueil.</li>
          <li>• Vérifiez régulièrement vos messages pour répondre aux clients rapidement.</li>
        </ul>
      </motion.div>
    </div>
  );
}
