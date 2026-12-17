const enquiryServices = require('../services/enquiryServices')

module.exports.createEnquiry = async (req, res) => {
    const { data, errors } = enquiryServices.validateEnquiry(req.body)

    // Galti ho to har field ka message, website usi field ke neeche dikhati hai
    if (Object.keys(errors).length) {
        return res.status(400).json({ message: "Please check the highlighted fields and try again.", errors })
    }

    try {
        const enquiry = await enquiryServices.createEnquiry(data)
        res.status(201).json({ message: "Thank you! Your enquiry has been sent. We'll call you back shortly.", enquiry })

    } catch (error) {
        console.log("enquiry submit failed", error.message)
        res.status(500).json({ message: "Sorry, we couldn't send your enquiry. Please try again or give us a call." })
    }
}

module.exports.getEnquiries = async (req, res) => {
    try {
        const enquiries = await enquiryServices.getEnquiries()
        res.status(200).json({ message: "Enquiries fetched succesfully", enquiries })

    } catch (error) {
        res.status(500).json({ message: "Enquiries fetch failed" })
    }
}

module.exports.updateEnquiries = async (req, res) => {
    const { id } = req.params;
    if (!["new", "contacted"].includes(req.body?.status)) {
        return res.status(400).json({ message: "Status must be new or contacted" })
    }
    try {
        const enquiry = await enquiryServices.updateEnquiries(id, req.body)
        if (!enquiry) {
            return res.status(404).json({ message: "Enquiry not found" })
        }
        res.status(200).json({ message: "Enquiry updated succesfully", enquiry })

    } catch (error) {
        res.status(500).json({ message: "Enquiry update failed" })
    }
}

module.exports.deleteEnquiry = async (req, res) => {
    try {
        const enquiry = await enquiryServices.deleteEnquiry(req.params.id)
        if (!enquiry) {
            return res.status(404).json({ message: "Enquiry not found" })
        }
        res.status(200).json({ message: "Enquiry deleted succesfully" })

    } catch (error) {
        res.status(500).json({ message: "Enquiry delete failed" })
    }
}
