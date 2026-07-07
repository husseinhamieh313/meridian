const router = require("express").Router();
const ctrl = require("../controllers/blogController");

// Public
router.get("/:slug", ctrl.getOne);
router.get("/",      ctrl.getAll);

module.exports = router;
