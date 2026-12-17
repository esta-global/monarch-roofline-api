const jwt = require("jsonwebtoken")

// Sirf ek admin hai, uska email aur password .env file mein hai
module.exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
        return res.status(401).json({ message: "Wrong email or password" })
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "7d" })
    res.status(200).json({ message: "Login succesfully", token })
}

module.exports.uploadImage = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Please choose an image" })
    }

    const url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
    res.status(200).json({ message: "Image uploaded succesfully", url })
}
