const express = require("express")
const path = require("path")
const multer = require("multer")
const adminController = require("../controller/adminController")
const auth = require("../middleware/auth")
const router = express.Router()

// Images api/uploads folder mein save hoti hain
const storage = multer.diskStorage({
    destination: path.join(__dirname, "../uploads"),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
})

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
})

router.post('/login', adminController.login)

router.post('/upload', auth, upload.single('image'), adminController.uploadImage)

module.exports = router
