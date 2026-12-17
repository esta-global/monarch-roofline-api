const express = require("express")
const enquiryFormController = require("../controller/enquiryFormController")
const auth = require("../middleware/auth")
const router = express.Router()

// Website ka form (koi login nahi chahiye)
router.post('/', enquiryFormController.createEnquiry)

// Customers ki details hain, isliye sirf admin (login zaroori hai)
router.get('/', auth, enquiryFormController.getEnquiries)

router.put('/:id', auth, enquiryFormController.updateEnquiries)

router.delete('/:id', auth, enquiryFormController.deleteEnquiry)

module.exports = router
