const jwt = require("jsonwebtoken")

// Admin wale routes se pehle ye check hota hai ke request ke saath sahi token aaya hai
module.exports = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]

    try {
        jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch (error) {
        res.status(401).json({ message: "Please login again" })
    }
}
