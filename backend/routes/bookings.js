const router = require("express").Router();
const { authenticate } = require("../middleware/auth");
const ctrl = require("../controllers/bookingsController");

router.post("/:id/cancel", authenticate, ctrl.cancel);
router.post("/",           authenticate, ctrl.create);
router.get ("/",           authenticate, ctrl.getMine);
router.get ("/:id",        authenticate, ctrl.getOne);

module.exports = router;
