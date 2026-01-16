const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();

const methodOverride = require("method-override");
const morgan = require("morgan");
const port = process.env.PORT ? process.env.PORT : "3000";
const authController = require('./controllers/auth.js')
const session = require('express-session');
const MongoStore = require("connect-mongo");
const foodsController = require('./controllers/foods.js')
const userController = require('./controllers/users.js')
const isSignedIn = require('./middleware/is-signed-in.js');
const passUserToView = require('./middleware/pass-user-to-view.js');





// Middleware 
require('./db/connection')
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(morgan('dev'));
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: true,
        store: MongoStore.create({
            mongoUrl: process.env.MONGODB_URI,
        }),
    })
);
app.use((req, res, next) => {
    if (req.session.message) {
        res.locals.message = req.session.message;
        req.session.message = null;
    }
    next();
});





// Routes
app.get('/', (req, res) => {
    res.render('index.ejs', {
        user: req.session.user,
    });
});
app.use(passUserToView);
app.use('/users', userController);
app.use('/auth', authController);
app.use(isSignedIn);
app.use('/users/:userId/foods', foodsController);






app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});