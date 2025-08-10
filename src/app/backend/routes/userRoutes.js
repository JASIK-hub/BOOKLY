const express = require('express');
const authentication = require('../middleware/middleware');
const User = require('../mongoDB/dbUsers');

const router = express.Router();

router.get('/me', authentication, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
module.exports = router;
