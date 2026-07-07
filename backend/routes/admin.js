const router = require("express").Router();
const { authenticate, requireAdmin } = require("../middleware/auth");
const bookingCtrl = require("../controllers/bookingsController");
const reviewCtrl  = require("../controllers/reviewsController");
const blogCtrl    = require("../controllers/blogController");
const miscCtrl    = require("../controllers/miscController");

// All admin routes require authentication + admin role
router.use(authenticate, requireAdmin);

// Dashboard stats
router.get("/stats", miscCtrl.adminStats);

// Bookings management
router.get("/bookings",     bookingCtrl.adminGetAll);
router.put("/bookings/:id", bookingCtrl.adminUpdate);

// Reviews moderation
router.get   ("/reviews",     reviewCtrl.adminGetAll);
router.put   ("/reviews/:id", reviewCtrl.adminUpdate);
router.delete("/reviews/:id", reviewCtrl.adminDelete);

// Blog management
router.post  ("/blog",     blogCtrl.create);
router.put   ("/blog/:id", blogCtrl.update);
router.delete("/blog/:id", blogCtrl.remove);

// Contacts
router.get("/contacts",     miscCtrl.adminGetContacts);
router.put("/contacts/:id", miscCtrl.adminUpdateContact);

module.exports = router;
