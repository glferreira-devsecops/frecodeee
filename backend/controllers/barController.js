const User = require('../models/User');

// Adicionar presença em um bar
exports.addPresence = async (req, res) => {
  const userId = req.userId;
  const { barId } = req.body;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado.' });
    if (user.bars.includes(barId)) {
      return res.status(400).json({ message: 'Usuário já marcou presença neste bar.' });
    }
    user.bars.push(barId);
    await user.save();
    res.json({ bars: user.bars });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao adicionar presença.', error: err.message });
  }
};

// Remover presença em um bar
exports.removePresence = async (req, res) => {
  const userId = req.userId;
  const { barId } = req.body;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado.' });
    user.bars = user.bars.filter(id => id !== barId);
    await user.save();
    res.json({ bars: user.bars });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao remover presença.', error: err.message });
  }
};