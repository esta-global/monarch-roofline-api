const mongoose = require("mongoose")

// Har service page (guttering, rubber roofing) ke sections ek jaise hote hain
const serviceHero = () => ({
    title: String,
    subtitle: String,
    description: String,
    image: String,
})
const serviceContent = () => ({
    items: [{
        title: String,
        subtitle: String,
        description: String,
        image: String,
        alt: String,
    }],
})
const serviceTestimonials = () => ({
    title: String,
    items: [{ quote: String, name: String }],
})

// Puri home page (aur service pages) ek hi document mein save hoti hai.
// Har section (hero, about, ...) is document ka ek object hai.
const homePageSchema = new mongoose.Schema({
    settings: {
        phone: String,
        address: String,
        website: String,
    },
    hero: {
        badge: String,
        tagline: String,
        title: String,
        description: String,
        image: String,
        highlights: [{ title: String, detail: String }],
    },
    about: {
        title: String,
        description: String,
        image: String,
        detailImage: String,
        years: String,
        yearsText: String,
        benefits: [String],
    },
    quote: {
        quote: String,
        name: String,
        role: String,
        image: String,
    },
    recentWork: {
        photos: [{ image: String, alt: String }],
    },
    services: {
        title: String,
        description: String,
    },
    gutterService: {
        label: String,
        title: String,
        description: String,
        image: String,
        features: [String],
        link: String,
    },
    roofService: {
        label: String,
        title: String,
        description: String,
        image: String,
        features: [String],
        link: String,
    },
    otherServices: {
        items: [{
            id: String,
            label: String,
            title: String,
            description: String,
            image: String,
            alt: String,
            link: String,
        }],
    },
    // Har project home page par card hai aur apna page bhi (monarchroofline.co.uk/<slug>)
    caseStudies: {
        title: String,
        description: String,
        items: [{
            category: String,
            title: String,
            description: String,
            image: String,
            alt: String,
            link: String,
            slug: String,
            heading: String,
            problem: String,
            solution: String,
            story: String,
            gallery: [{ image: String, alt: String }],
        }],
    },
    areas: {
        title: String,
        description: String,
    },
    contact: {
        title: String,
        description: String,
    },

    // Service pages: /guttering aur /rapid-rubber-roofing
    gutteringHero: serviceHero(),
    gutteringContent: serviceContent(),
    gutteringTestimonials: serviceTestimonials(),
    rubberHero: serviceHero(),
    rubberContent: serviceContent(),
    rubberTestimonials: serviceTestimonials(),
})

const HomePage = mongoose.model("HomePage", homePageSchema);

module.exports = HomePage;
