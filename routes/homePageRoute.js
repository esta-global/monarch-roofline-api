const express = require("express")
const homePageController = require("../controller/homePageController")
const auth = require("../middleware/auth")
const router = express.Router()

// Website ke liye (koi login nahi chahiye)
router.get('/', homePageController.getHomePage)

// Admin ke liye (login zaroori hai)
router.put('/:section', auth, homePageController.updateSection)

module.exports = router
