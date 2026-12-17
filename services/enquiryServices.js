const Enquiries = require("../database/modals/enquiryModal");

// Website ke form wali services (frontend ki siteData.js "serviceOptions" jaisi)
const services = {
    gutters: "Guttering & Gutter Systems",
    residential: "Residential Roofing",
    maintenance: "Roof Maintenance & Repair",
    grp: "GRP Fibre Glass Roofing",
    rubber: "Rapid Rubber Roofing",
    fascias: "Fascias, Soffits & Cladding",
    other: "Something else",
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Sirf letters (kisi bhi language ke), space aur naam wale ' - . jaise "Mr. O'Neil-Smith"
const namePattern = /^\p{L}[\p{L} .'-]*$/u
// UK number: 0 + 10 digits (01135317516, 07700900123) ya +44 + 10 digits. Spaces pehle hata dete hain
const ukPhonePattern = /^(?:0|\+44)[1-9]\d{9}$/

// Har field check karta hai. Galti ho to { field: "message" } wapas, warna saaf kiya hua data
module.exports.validateEnquiry = (body = {}) => {
    const text = (value) => (typeof value === "string" ? value.trim() : "")
    // JSON se true aata hai, Postman form-data / urlencoded se "true" ya "on" (string)
    const checked = (value) => value === true || value === "true" || value === "on"
    const data = {
        name: text(body.name),
        phone: text(body.phone),
        email: text(body.email).toLowerCase(),
        service: text(body.service),
        message: text(body.message),
        privacy: checked(body.privacy),
        marketing: checked(body.marketing),
        page: text(body.page).slice(0, 200) || "/",
    }
    const errors = {}

    if (!data.name) errors.name = "Please enter your name."
    else if (!namePattern.test(data.name)) errors.name = "Your name can only contain letters and spaces."
    else if (data.name.replace(/[^\p{L}]/gu, "").length < 2) errors.name = "Your name looks too short."
    else if (data.name.length > 80) errors.name = "Please keep your name under 80 characters."

    // Save karne se pehle bhi spaces hata kar ek jaisa format: "01135317516" / "+447700900123"
    // "+44 (0)7700..." likhne wale ka 0 bhi hata do
    const phone = data.phone.replace(/\s/g, "").replace(/^\+440/, "+44")
    if (!data.phone) errors.phone = "Please enter your phone number."
    else if (!/^\+?\d+$/.test(phone)) errors.phone = "Your phone number can only contain numbers."
    else if (!ukPhonePattern.test(phone))
        errors.phone = "Please enter a valid UK phone number, like 0113 531 7516 or 07700 900123."
    else data.phone = phone

    if (!data.email) errors.email = "Please enter your email address."
    else if (data.email.length > 120 || !emailPattern.test(data.email))
        errors.email = "Please enter a valid email address, like name@example.com."

    if (!data.service) errors.service = "Please choose the service you need."
    else if (!services[data.service]) errors.service = "Please choose a service from the list."

    if (data.message.length > 2000) errors.message = "Please keep your enquiry under 2000 characters."

    if (!data.privacy) errors.privacy = "Please agree to the privacy policy so we can contact you."

    // Website par dono box tick hone tak button band hai, yahan bhi wahi rule
    if (!data.marketing) errors.marketing = "Please agree to the marketing policy to send your enquiry."

    return { data, errors }
}

module.exports.createEnquiry = async (data) => {
    return Enquiries.create({ ...data, service: services[data.service] })
}

// Nayi enquiry sabse upar
module.exports.getEnquiries = async () => {
    return Enquiries.find().sort({ createdAt: -1 })
}

// Admin sirf status badal sakta hai, customer ki di hui details nahi
module.exports.updateEnquiries = async (id, { status }) => {
    return Enquiries.findByIdAndUpdate(id, { status }, { new: true, runValidators: true })
}

module.exports.deleteEnquiry = async (id) => {
    return Enquiries.findByIdAndDelete(id)
}
