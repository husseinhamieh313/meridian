const router  = require("express").Router();
const { authenticate, requireAdmin } = require("../middleware/auth");
const tourCtrl   = require("../controllers/toursController");
const reviewCtrl = require("../controllers/reviewsController");

// Tours CRUD
router.get   ("/",    tourCtrl.getAll);
router.get   ("/:id", tourCtrl.getOne);
router.post  ("/",    authenticate, requireAdmin, tourCtrl.create);
router.put   ("/:id", authenticate, requireAdmin, tourCtrl.update);
router.delete("/:id", authenticate, requireAdmin, tourCtrl.remove);

// Schedules
router.get ("/:id/schedules", tourCtrl.getSchedules);
router.post("/:id/schedules", authenticate, requireAdmin, tourCtrl.addSchedule);

// Reviews
router.get ("/:id/reviews", reviewCtrl.getForTour);
router.post("/:id/reviews", authenticate, reviewCtrl.create);

module.exports = router;
