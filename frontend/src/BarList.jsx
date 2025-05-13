import { useState } from 'react';

function BarList({ bars, userBars, token, onPresenceChange }) {
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState('');

  const handlePresence = async (barId, present) => {
    setLoadingId(barId);
    setError('');
    try {
      const endpoint = present ? '/api/bar/remove' : '/api/bar/add';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ barId })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Erro ao atualizar presença');
      onPresenceChange(data.bars);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingId(null);
    }
  };

  if (!bars.length) return <p style={{ textAlign: 'center' }}>Nenhum bar encontrado.</p>;

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto' }}>
      <h2>Lista de Bares</h2>
      {bars.map(bar => (
        <div key={bar.id} style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, marginBottom: 12 }}>
          <h3>{bar.name}</h3>
          <p>{bar.location && bar.location.address1}</p>
          <p>{bar.display_phone}</p>
          <button
            onClick={() => handlePresence(bar.id, userBars.includes(bar.id))}
            disabled={loadingId === bar.id || !token}
            style={{ background: userBars.includes(bar.id) ? '#e57373' : '#81c784', color: '#fff', padding: '8px 16px', border: 'none', borderRadius: 4 }}
          >
            {userBars.includes(bar.id) ? 'Remover presença' : 'Marcar presença'}
          </button>
        </div>
      ))}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default BarList;