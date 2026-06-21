const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync');
const Listing = require('../models/listing');
const { isLoggedIn, isOwner, validateListing } = require('../middleware.js');
const listingController = require('../controllers/listings.js');

const multer = require('multer');   
const { storage } = require('../cloudConfig.js');
const upload = multer({storage});

router
    .route('/')
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single("listing[image]"),
         validateListing,
        wrapAsync(listingController.createListing)
    );
    
//new route to display form for creating a new listing
router.get('/new', isLoggedIn, listingController.renderNewForm);

router.get('/search',wrapAsync(listingController.search) );

router.get('/filter/:category',wrapAsync(listingController.categoryFilter));

router.get(
    '/favorites',
    isLoggedIn,
    wrapAsync(listingController.showFavorites)
);

router.post(
    '/:id/favorite',
    isLoggedIn,
    wrapAsync(listingController.toggleFavorite)
);

router
    .route('/:id')
    .get(wrapAsync(listingController.showListing))
    .put(
        isLoggedIn,
        isOwner,
        upload.single("listing[image]"),
        validateListing,
        wrapAsync(listingController.updateListing)
    )
    .delete(
        isLoggedIn,
        isOwner,
        wrapAsync(listingController.destroyListing)
    );

//Edit route
router.get('/:id/edit',
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditform)
);

module.exports = router;