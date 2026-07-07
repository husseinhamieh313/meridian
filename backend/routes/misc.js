const router = require("express").Router();
const { authenticate } = require("../middleware/auth");
const ctrl = require("../controllers/miscController");

// Contact
router.post("/contact", ctrl.submitContact);

// Newsletter
router.post  ("/newsletter", ctrl.subscribe);
router.delete("/newsletter", ctrl.unsubscribe);

// Wishlist (authenticated)
router.get   ("/wishlist",          authenticate, ctrl.getWishlist);
router.post  ("/wishlist/:tourId",  authenticate, ctrl.addToWishlist);
router.delete("/wishlist/:tourId",  authenticate, ctrl.removeFromWishlist);

module.exports = router;
