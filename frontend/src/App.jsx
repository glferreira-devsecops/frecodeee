import { useState } from 'react';
import AuthForm from './AuthForm';
import BarSearch from './BarSearch';
import BarList from './BarList';
import './App.css';

function App() {
  const [user, setUser] = useState(null); // { token, username, bars }
  const [bars, setBars] = useState([]);
  const [searchParams, setSearchParams] = useState(null); // { location, term }

  // Persistência da busca após login
  const handleAuth = (data) => {
    setUser(data);
    if (searchParams) {
      fetch(`/api/yelp/search?location=${encodeURIComponent(searchParams.location)}&term=${encodeURIComponent(searchParams.term || '')}`)
        .then(res => res.json())
        .then(data => setBars(data.businesses || []));
    }
  };

  const handleSearch = (results, params) => {
    setBars(results);
    setSearchParams(params);
  };

  const handleBarSearch = async (params) => {
    setSearchParams(params);
    const res = await fetch(`/api/yelp/search?location=${encodeURIComponent(params.location)}&term=${encodeURIComponent(params.term || '')}`);
    const data = await res.json();
    setBars(data.businesses || []);
  };

  const handlePresenceChange = (userBars) => {
    setUser((u) => ({ ...u, bars: userBars }));
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Nightlife Coordination App</h1>
      {!user ? (
        <AuthForm onAuth={handleAuth} />
      ) : (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <p style={{ textAlign: 'right' }}>
            Olá, {user.username}! <button onClick={() => { setUser(null); setBars([]); setSearchParams(null); }}>Sair</button>
          </p>
          <BarSearch onResults={(results) => handleSearch(results, searchParams)} />
          <BarList bars={bars} userBars={user.bars || []} token={user.token} onPresenceChange={handlePresenceChange} />
        </div>
      )}
    </div>
  );
}

export default App;
