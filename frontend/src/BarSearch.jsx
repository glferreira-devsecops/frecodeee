import { useState } from 'react';

function BarSearch({ onResults }) {
  const [location, setLocation] = useState('');
  const [term, setTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/yelp/search?location=${encodeURIComponent(location)}&term=${encodeURIComponent(term)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Erro ao buscar bares');
      onResults(data.businesses || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '2rem auto' }}>
      <h2>Buscar Bares</h2>
      <input
        type="text"
        placeholder="Localização"
        value={location}
        onChange={e => setLocation(e.target.value)}
        required
        style={{ width: '100%', marginBottom: 8 }}
      />
      <input
        type="text"
        placeholder="Termo (opcional)"
        value={term}
        onChange={e => setTerm(e.target.value)}
        style={{ width: '100%', marginBottom: 8 }}
      />
      <button type="submit" style={{ width: '100%' }} disabled={loading}>
        {loading ? 'Buscando...' : 'Buscar'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default BarSearch;