const express = require('express');
const router = express.Router();

const User = require('../models/user.js');

// Index
router.get ('/', async (req, res) => {
    const currentUser = await User.findById(req.session.user._id);
    res.render('foods/index.ejs', {currentUser});
})
router.get ('/new', async (req, res) => {
    const currentUser = await User.findById(req.session.user._id);
    res.render('foods/new.ejs', {currentUser});
});
router.get ('/:foodId/edit', async (req, res) => {
    const currentUser = await User.findById(req.session.user._id);
    const currentFood = currentUser.pantry.id(req.params.foodId);
    res.render('foods/edit.ejs', {currentFood, currentUser});
});

router.post ('/', async (req, res) => {
    try {
        const currentUser = await User.findById(req.session.user._id);
        currentUser.pantry.push(req.body);
        await currentUser.save();
        req.session.message = `${req.body.name} has been added to your foods collection.`;
        res.redirect(`/users/${currentUser._id}/foods`);
    } catch (error) {
        console.log(error);
        req.session.message = error.message;
        res.redirect('/');
    };
});
router.delete('/:foodId', async (req, res) => {
    try {
        const currentUser = await User.findById(req.session.user._id);        
        await currentUser.pantry.id(req.params.foodId).deleteOne();
        await currentUser.save();
        res.redirect(`/users/${currentUser._id}/foods`);
    } catch (error) {
        console.log(error);
        req.session.message = error.message;
        res.redirect(`/`);
    };    
});
router.put('/:foodId', async (req, res) => {
    try {
        const currentUser = await User.findById(req.session.user._id);
        const currentFood = currentUser.pantry.id(req.params.foodId);
        currentFood.set(req.body);
        await currentUser.save();
        res.redirect(`/users/${currentUser._id}/foods`)
    } catch (error) {
        console.log(error)
        req.session.message = error.message;
        res.redirect('/');
    };
});

module.exports = router;