const HomePage = require("../database/modals/homePageModal");
const homePageDefaults = require("../database/homePageDefaults");

// Ye sections hi admin se update ho sakte hain
module.exports.sections = Object.keys(homePageDefaults)

module.exports.getHomePage = async () => {
    let homePage = await HomePage.findOne().lean()

    // Database khali hai to default content se home page bana do
    if (!homePage) {
        return HomePage.create(homePageDefaults)
    }

    // Naye sections (jaise guttering page) purane database mein nahi hote, unhe default content se bhar do
    const missing = Object.keys(homePageDefaults).filter((key) => homePage[key] === undefined)
    const updates = Object.fromEntries(missing.map((key) => [key, homePageDefaults[key]]))

    // Purane case studies mein page wale fields (slug, problem, gallery...) nahi hote
    const caseStudies = homePage.caseStudies?.items || []
    if (caseStudies.some((project) => project.slug === undefined)) {
        updates["caseStudies.items"] = caseStudies.map(addCaseStudyPage)
    }

    if (Object.keys(updates).length) {
        homePage = await HomePage.findOneAndUpdate({}, updates, { new: true })
    }
    return homePage
}

// Purane "link" (https://monarchroofline.co.uk/bolton-abbey) se slug nikal kar default page content jodo.
// Admin mein badla hua card ka text waisa hi rehta hai.
function addCaseStudyPage(project) {
    if (project.slug !== undefined) return project

    const slug = (project.link || "").split("/").pop()
    const page = homePageDefaults.caseStudies.items.find(
        (item) => item.slug.toLowerCase() === slug.toLowerCase()
    )
    return {
        heading: project.title,
        problem: "",
        solution: "",
        story: "",
        gallery: [],
        ...page,
        ...project,
        slug,
    }
}

module.exports.updateSection = async (section, data) => {
    await module.exports.getHomePage()

    const homePage = await HomePage.findOneAndUpdate({}, { [section]: data }, { new: true, runValidators: true })
    return homePage
}
