const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bars: [{ type: String }] // IDs Yelp dos bares que o usuário pretende ir
});

module.exports = mongoose.model('User', UserSchema);