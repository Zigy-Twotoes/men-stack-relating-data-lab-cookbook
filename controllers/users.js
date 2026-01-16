const express = require('express');
const router = express.Router();
const User = require('../models/user.js');

router.get('/community', async (req, res) =>{
    const allUsers = await User.find ({});
    res.render('users/index.ejs', {allUsers});
});
router.get('/:userid/show', async (req, res) =>{
    const currentUser = await User.findById(req.params.userid)
    res.render('users/show.ejs', {currentUser});
});

module.exports = router;