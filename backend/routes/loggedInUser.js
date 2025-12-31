const express = require('express');
const passport = require('passport');

const router = express.Router();


//Displays information tailored according to the logged in user
router.get('/profile', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    res.json({
        user: req.user,
        token: req.query.secret_token
    })
});

module.exports = router;