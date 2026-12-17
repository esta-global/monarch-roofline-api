const homePageServices = require('../services/homePageServices')

module.exports.getHomePage = async (req, res) => {
    try {
        const homePage = await homePageServices.getHomePage()
        res.status(200).json({ message: "Home page fetched succesfully", homePage })

    } catch (error) {
        res.status(500).json({ message: "Home page fetch failed" })
    }
}

module.exports.updateSection = async (req, res) => {
    const { section } = req.params;

    if (!homePageServices.sections.includes(section)) {
        return res.status(404).json({ message: "Section not found" })
    }

    try {
        const homePage = await homePageServices.updateSection(section, req.body)
        res.status(200).json({ message: "Section updated succesfully", homePage })

    } catch (error) {
        res.status(500).json({ message: "Section update failed" })
    }
}
