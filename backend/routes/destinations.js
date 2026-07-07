const router = require("express").Router();
const { authenticate, requireAdmin } = require("../middleware/auth");
const ctrl = require("../controllers/destinationsController");

router.get   ("/",    ctrl.getAll);
router.get   ("/:id", ctrl.getOne);
router.post  ("/",    authenticate, requireAdmin, ctrl.create);
router.put   ("/:id", authenticate, requireAdmin, ctrl.update);
router.delete("/:id", authenticate, requireAdmin, ctrl.remove);

module.exports = router;
