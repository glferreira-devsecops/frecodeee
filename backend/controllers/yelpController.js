const axios = require('axios');

exports.searchBars = async (req, res) => {
  const { location, term } = req.query;
  try {
    const response = await axios.get('https://api.yelp.com/v3/businesses/search', {
      headers: {
        Authorization: `Bearer ${process.env.YELP_API_KEY}`
      },
      params: {
        term: term || 'bars',
        location: location || 'Sao Paulo',
        categories: 'bars',
        limit: 20
      }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao buscar bares no Yelp.', error: err.message });
  }
};