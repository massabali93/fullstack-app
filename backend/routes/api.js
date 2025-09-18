const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/hello', auth, (req, res) => {
  res.json({ message: `Hello user ${req.user.id}` });
});

module.exports = router;
