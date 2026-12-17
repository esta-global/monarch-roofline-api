const mongoose = require("mongoose")

// Website ke "Get your free quote" form se aayi enquiry.
// Validation enquiryServices.js mein hoti hai, taake har galti ka saaf message wapas ja sake.
const enquirySchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    service: { type: String, required: true },
    message: { type: String, default: "" },
    privacy: { type: Boolean, required: true },
    marketing: { type: Boolean, default: false },
    // Kis page se aayi (jaise "/guttering")
    page: { type: String, default: "/" },
    // Admin mein: "new" ya "contacted" (customer se baat ho gayi)
    status: { type: String, enum: ["new", "contacted"], default: "new" },
}, { timestamps: true })

const Enquiries = mongoose.model("Enquiries", enquirySchema);

// Pehle email "unique" thi, to ek customer dobara enquiry nahi bhej sakta tha. Wo purana index hata do
Enquiries.syncIndexes().catch((error) => console.log("enquiry index sync failed", error.message))

module.exports = Enquiries;
