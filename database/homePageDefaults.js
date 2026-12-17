// Pehli baar jab database khali ho, home page isi content se ban jati hai.
// Ye wahi content hai jo pehle frontend ki siteData.js aur components mein tha.
const website = "https://monarchroofline.co.uk"

// Service pages ke customer reviews (purani website se)
const reviews = [
    { quote: "Monarch did a fantastic job replacing my guttering which was damaged in a number of areas. They were quick and tidy, happy with the price they charged.", name: "Mr. Page, Bradford" },
    { quote: "Patrick was great over the phone and on his site visit. He pointed out exactly what was wrong and when his quote came through, I thought it very reasonable. I got him to go ahead and now we're dry inside again!", name: "Mr. Smithson, Wakefield" },
    { quote: "We replaced a tired flat roof that was a bit leaky with a rubber roof membrane system. Patrick and his team came and sorted it all out and since then it has worked superbly.", name: "Mr. Tipping, Ilkley" },
]

module.exports = {
    settings: {
        phone: "0113 531 7516",
        address: "Hough Side Road, Pudsey",
        website: website,
    },
    hero: {
        badge: "Since 1979",
        tagline: "Committed To Roofing & Guttering Service Excellence",
        title: "Have you got Roofing or Guttering problems?",
        description: "If you choose Monarch Roofline to sort out your roofing or guttering problems, you will be ensured of the best value service. Competitive pricing, superb trade skills, punctual time keeping and a clean site means you will get your roofing or guttering problem solved, on time and on budget.",
        image: "/assets/pitched-roof.jpg",
        highlights: [
            { title: "Established 1979", detail: "Over four decades" },
            { title: "15 Year Guarantee", detail: "Maintenance free gutters" },
            { title: "Accredited fitters", detail: "On every job" },
            { title: "Hough Side Road, Pudsey", detail: "Covering Leeds, Bradford & beyond" },
        ],
    },
    about: {
        title: "Pudsey's roofing & guttering specialists since 1979",
        description: "Monarch Roofline has spent over four decades building a reputation you can rely on. From our base on Hough Side Road, Pudsey, we look after homes and businesses across Leeds, Bradford and West Yorkshire, covering everything from the roofline of your soffit up to the ridge of your roof.",
        image: "/assets/pitched-roof.jpg",
        detailImage: "/assets/aluminium-guttering.jpg",
        years: "40+",
        yearsText: "years of experience",
        benefits: [
            "Competitive, honest pricing",
            "Accredited fitters on every job",
            "Punctual, on time & on budget",
            "A clean, tidy site every time",
        ],
    },
    quote: {
        quote: "We've got you covered for everything from the roofline of your soffit up to the ridge of your roof.",
        name: "Patrick Broadbent",
        role: "Managing Director, Monarch Roofline",
        image: "/assets/monarch-roofline-van.jpg",
    },
    recentWork: {
        photos: [
            { image: "/assets/monarch-roofline-van.jpg", alt: "Monarch Roofline van parked outside a scaffolded stone terrace during a re-roof" },
            { image: "/assets/pitched-roof.jpg", alt: "Freshly tiled pitched roof with roof lights under a winter sky" },
            { image: "/assets/grp-flat-roof.jpg", alt: "A glass fibre flat roof on a brick building" },
        ],
    },
    services: {
        title: "Comprehensive Roofing Solutions and Services for Ultimate Protection",
        description: "Expert solutions for your residential and commercial roofing needs.",
    },
    gutterService: {
        label: "Guttering",
        title: "Gutter System Solutions",
        description: "All gutters are tailored in aluminium and made to measure on site. Available in Black, Silver, Brown or White as standard or custom colours to suit.",
        image: "/assets/aluminium-guttering.jpg",
        features: [
            "Aluminium Seamless Gutters",
            "Sectional Cast Gutters",
            "Valley Gutters",
            "UPVC & Wood Gutters",
            "Finlock Gutters",
            "Fascias/Soffits/Cladding",
        ],
        link: "/guttering",
    },
    roofService: {
        label: "Pitched & flat roofing",
        title: "Residential Roofing Installation",
        description: "Comprehensive residential roofing installations using high-quality materials tailored to each home's style and environmental needs for durability and aesthetic appeal.",
        image: "/assets/pitched-roof.jpg",
        features: [
            "Traditional Roofing",
            "Full Re-Roofs",
            "Slate & Tiled Roofs",
            "Built Up Felt Roofs",
            "GRP Fibre Glass Roofs",
            "Firestone Rubber Coatings",
            "Lead Work",
            "Velux Lights Fitted",
            "General Roof Repairs",
        ],
        link: "#about",
    },
    otherServices: {
        items: [
            {
                id: "maintenance",
                label: "Maintenance",
                title: "Roof Maintenance and Repair",
                description: "Regular maintenance to extend roof lifespan and address early signs of damage for cost-effective solutions in keeping your roof in optimal condition.",
                image: "/assets/monarch-roofline-van.jpg",
                alt: "Scaffolding up on a stone terrace with the Monarch Roofline van outside",
                link: "#about",
            },
            {
                id: "grp",
                label: "Flat roofing · GRP",
                title: "Glass Fibre Roofing Expertise",
                description: "Specialised GRP roofing for domestic & commercial properties, ensuring efficient installation with minimal operational disruption, tailored to the unique needs of each house or business.",
                image: "/assets/grp-flat-roof.jpg",
                alt: "A glass fibre flat roof on a brick building",
                link: "#about",
            },
            {
                id: "rubber",
                label: "Flat roofing · EPDM",
                title: "Rapid Rubber Roofing",
                description: "Rapid Rubber Roofing is the term used for the application of fast curing liquid water-proofing membranes or synthetic rubber (EPDM) kits.",
                image: "/assets/liquid-rubber-roof.jpg",
                alt: "A flat rooftop covered in a liquid rubber compound, with a roof light",
                link: "/rapid-rubber-roofing",
            },
        ],
    },
    // Har case study ka apna page bhi hai: monarchroofline.co.uk/<slug>. Story mein khali line = naya paragraph
    caseStudies: {
        title: "Recent projects across West Yorkshire",
        description: "A look at some of the roofing and guttering jobs our accredited fitters have completed.",
        items: [
            {
                category: "Heritage estate",
                title: "Bolton Abbey",
                description: "Roofing work carried out at Bolton Abbey by our accredited fitters, finished to the high standard the setting deserves.",
                image: "/assets/aluminium-guttering.jpg",
                alt: "Guttering on a house with a slate roof",
                slug: "bolton-abbey",
                heading: "Duke of Devonshire Estate at Bolton Abbey",
                problem: "Aging guttering that wasn't responding well to annual maintenance.",
                solution: "Replacement guttering and drainage that was faithfully copied from the originals.",
                story: "The Duke of Devonshire's Estate had a problem with one of their barns. Since the original guttering and downpipes had been installed they had gradually deteriorated and corroded over many decades.\n\nThe problem they faced was replacing everything with a solution that performed to modern standards yet maintained the period authenticity. Monarch leapt to the challenge and provided a complete stone roof to replace the leaky one, all new wood gutters, fully installed with rise and fall brackets as they were historically made.\n\nDown pipes, cast collars and cast shoes were specially made, closely matching historical construction but with modern protective surface treatment. Wooden spacers were used behind the collars for authenticity and everything was finished in the Duke of Devonshire Estate approved colours.",
                gallery: [
                    { image: "/assets/case-studies/bolton-abbey-1.webp", alt: "Bolton Abbey construction photo 1" },
                    { image: "/assets/case-studies/bolton-abbey-2.webp", alt: "Bolton Abbey construction photo 2" },
                    { image: "/assets/case-studies/bolton-abbey-3.webp", alt: "Bolton Abbey construction photo 3" },
                    { image: "/assets/case-studies/bolton-abbey-4.webp", alt: "Bolton Abbey construction photo 4" },
                    { image: "/assets/case-studies/bolton-abbey-5.webp", alt: "Bolton Abbey construction photo 5" },
                    { image: "/assets/case-studies/bolton-abbey-6.webp", alt: "Bolton Abbey construction photo 6" },
                ],
            },
            {
                category: "House re-roof",
                title: "Bradford Council",
                description: "A complete house re-roof delivered for Bradford Council by our accredited fitters, on time and on budget.",
                image: "/assets/monarch-roofline-van.jpg",
                alt: "Monarch Roofline van outside a scaffolded stone terrace during a re-roof",
                slug: "bradford-house-re-roof",
                heading: "Bradford Council House Re-Roof",
                problem: "Aging roofing on a 1970's Bradford Council house needed replacing.",
                solution: "Replacement roofing was provided at a competitive price.",
                story: "Many council houses built in the 1970's are now facing significant maintenance issues due to age. After consulting with Bradford Council we were selected to work on many houses due to the quality of our work and our competitive pricing.",
                gallery: [
                    { image: "/assets/case-studies/bradford-house-re-roof-1.webp", alt: "Bradford Council house re-roof construction photo 1" },
                    { image: "/assets/case-studies/bradford-house-re-roof-2.webp", alt: "Bradford Council house re-roof construction photo 2" },
                    { image: "/assets/case-studies/bradford-house-re-roof-3.webp", alt: "Bradford Council house re-roof construction photo 3" },
                    { image: "/assets/case-studies/bradford-house-re-roof-4.webp", alt: "Bradford Council house re-roof construction photo 4" },
                    { image: "/assets/case-studies/bradford-house-re-roof-5.webp", alt: "Bradford Council house re-roof construction photo 5" },
                ],
            },
            {
                category: "House re-roof",
                title: "Halifax House",
                description: "A full house re-roof in Halifax, completed with a clean, tidy finish and the site left as we found it.",
                image: "/assets/pitched-roof.jpg",
                alt: "Newly tiled pitched roof with roof lights",
                slug: "halifax-house-re-roof",
                heading: "Halifax House Re-Roof",
                problem: "Aging roofing on a 1930's Halifax house needed replacing.",
                solution: "Replacement roofing was provided.",
                story: "",
                gallery: [
                    { image: "/assets/case-studies/halifax-house-re-roof-1.webp", alt: "Halifax house re-roof construction photo 1" },
                    { image: "/assets/case-studies/halifax-house-re-roof-2.webp", alt: "Halifax house re-roof construction photo 2" },
                    { image: "/assets/case-studies/halifax-house-re-roof-3.webp", alt: "Halifax house re-roof construction photo 3" },
                    { image: "/assets/case-studies/halifax-house-re-roof-4.webp", alt: "Halifax house re-roof construction photo 4" },
                    { image: "/assets/case-studies/halifax-house-re-roof-5.webp", alt: "Halifax house re-roof construction photo 5" },
                ],
            },
            {
                category: "GRP re-roof",
                title: "Wakefield Flat Roof",
                description: "A flat roof in Wakefield re-roofed with a GRP fibre glass system for a durable, watertight finish.",
                image: "/assets/grp-flat-roof.jpg",
                alt: "A glass fibre flat roof on a brick building",
                slug: "wakefield-house-GRP-re-roof",
                heading: "Wakefield House GRP Re-Roof",
                problem: "Aging flat roofing on a 2000's Wakefield house extension needed replacing.",
                solution: "Replacement roofing was provided.",
                story: "",
                gallery: [
                    { image: "/assets/case-studies/wakefield-house-grp-re-roof-1.webp", alt: "Wakefield GRP flat roof construction photo 1" },
                    { image: "/assets/case-studies/wakefield-house-grp-re-roof-2.webp", alt: "Wakefield GRP flat roof construction photo 2" },
                    { image: "/assets/case-studies/wakefield-house-grp-re-roof-3.webp", alt: "Wakefield GRP flat roof construction photo 3" },
                    { image: "/assets/case-studies/wakefield-house-grp-re-roof-4.webp", alt: "Wakefield GRP flat roof construction photo 4" },
                    { image: "/assets/case-studies/wakefield-house-grp-re-roof-5.webp", alt: "Wakefield GRP flat roof construction photo 5" },
                    { image: "/assets/case-studies/wakefield-house-grp-re-roof-6.webp", alt: "Wakefield GRP flat roof construction photo 6" },
                    { image: "/assets/case-studies/wakefield-house-grp-re-roof-7.webp", alt: "Wakefield GRP flat roof construction photo 7" },
                ],
            },
        ],
    },
    areas: {
        title: "Working from Pudsey across West Yorkshire",
        description: "Our base is on Hough Side Road, Pudsey. Tap an area to find it on the map.",
    },
    contact: {
        title: "Do you require roofing services or roofing solutions? Please Contact Us.",
        description: "With over four decades of experience, Monarch Roofline has built a reputation you can rely on. From minor repairs to full installations, we bring competitive pricing, expert craftsmanship, punctual service and a clean, tidy finish to every job, getting your roofing or guttering sorted on time and on budget.",
    },

    // Guttering page (/guttering). Description mein khali line = naya paragraph
    gutteringHero: {
        title: "Guttering",
        subtitle: "New Gutters & Downpipes installed.",
        description: "Gutters and downpipes do a vital job: they collect rainwater from your roof and carry it safely away from your walls and foundations. Well-fitted, durable guttering keeps your home protected from water damage and gives it a neat, finished look.\n\nLeaking or ageing gutters can lead to expensive problems over time, from damp walls to damaged roofing and weakened foundations. Upgrading to modern Aluminium or uPVC guttering gives your home a fresh appearance and can save you money on repairs in the years ahead.",
        image: "/assets/aluminium-guttering.jpg",
    },
    gutteringContent: {
        items: [
            {
                title: "What is Guttering",
                subtitle: "",
                description: "Guttering is the network of channels and pipes that gathers rainwater from a roof and carries it safely into the drains. Fixed to the fascia boards along the eaves, the gutters catch water as it runs off the roof and feed it into downpipes, which take it down to ground-level drains.\n\nBy guiding rainwater away from your property, guttering protects walls and foundations from leaks, damp and erosion.",
                image: "/assets/aluminium-guttering.jpg",
                alt: "Grey aluminium guttering and downpipe on a white rendered house",
            },
            {
                title: "The benefits of new Guttering",
                subtitle: "",
                description: "Give your home a fresh, updated look with new uPVC guttering. Available in a choice of profiles and colours, it can be matched to your windows, doors and roofline to add an attractive finishing touch to the outside of your property. Whether you prefer a classic half-round style or a crisp, modern square or ogee profile, there's an option to suit every home.\n\nOlder guttering that has faded, cracked or sagged over time doesn't just look tired. It may also stop working as it should, allowing water to overflow or leak onto your walls. Replacing it restores reliable rainwater protection while instantly lifting the appearance of your home and boosting its kerb appeal.",
                image: "/assets/monarch-roofline-van.jpg",
                alt: "The Monarch Roofline van outside a scaffolded stone terrace",
            },
            {
                title: "Recycle Rain Water",
                subtitle: "",
                description: "Make the most of every rainfall by adding a water butt to your downpipes. It collects rainwater as it runs off your roof and stores it ready for use, giving you a free, sustainable supply that's perfect for watering plants, lawns and vegetable beds. As well as being kinder to the environment, it can help reduce your reliance on mains water and may even lower your water bills if you're on a meter.\n\nOur water butts hold up to 200 litres and connect directly to our uPVC downpipes, so they fit neatly into your new guttering system with no awkward adaptations. Once installed, they fill up naturally whenever it rains, keeping a handy store of water close to hand all year round.",
                image: "",
                alt: "",
            },
            {
                title: "Gutter Protection System",
                subtitle: "Gutter Guards and Leaf Protection",
                description: "Keep your new guttering clear and flowing freely with our gutter protection options. Blocked gutters caused by leaves, moss and debris are one of the most common reasons for overflowing water, leaks and damp walls, so a gutter guard is a simple way to protect your home and cut down on gutter cleaning.\n\nWe offer two types of gutter guard, depending on the style of guttering you choose. Our gutter mesh fits neatly over the top of the gutter, stopping leaves and debris from getting in while still letting rainwater through. Alternatively, our gutter brush, often called a \"hedgehog brush\", sits inside the gutter and traps leaves on its bristles so water can continue to drain away freely. Both options help prevent blockages, reduce maintenance and keep your uPVC guttering working efficiently all year round.",
                image: "",
                alt: "",
            },
        ],
    },
    gutteringTestimonials: {
        title: "What Our Clients Say",
        items: reviews,
    },

    // Rapid Rubber Roofing page (/rapid-rubber-roofing)
    rubberHero: {
        title: "Rapid Rubber Roofing",
        subtitle: "",
        description: "Rapid rubber roofing systems use advanced liquid-applied technology to create a strong, seamless waterproof barrier across your roof surface.",
        image: "/assets/liquid-rubber-roof.jpg",
    },
    rubberContent: {
        items: [
            {
                title: "Liquid Application",
                subtitle: "",
                description: "The system is supplied in two parts, a base resin and a catalyst, which are mixed immediately before use. Once combined, the material can be easily applied with a roller or brush directly onto the roof.",
                image: "/assets/liquid-rubber-roof.jpg",
                alt: "A flat roof coated with a seamless liquid rubber membrane",
            },
            {
                title: "Seamless Waterproof Protection",
                subtitle: "",
                description: "Unlike traditional roofing membranes or sheet systems that rely on joins and taped seams, liquid rubber roofing forms a completely seamless layer. The coating naturally moulds to the shape of the roof, sealing around pipes, edges, joints, and awkward details to create a continuous waterproof finish.",
                image: "",
                alt: "",
            },
            {
                title: "Rapid Curing Performance",
                subtitle: "",
                description: "Using advanced PMMA resin technology, the coating undergoes a fast chemical curing process once applied. This allows each layer to harden quickly, often within as little as 20 minutes, reducing downtime and making installations faster and less weather-dependent.",
                image: "",
                alt: "",
            },
            {
                title: "Flexible and Durable",
                subtitle: "",
                description: "Once fully cured, the membrane remains highly flexible, allowing it to expand and contract with changing temperatures and normal building movement. With elasticity often exceeding 200%, the system resists cracking, splitting, and long-term wear, helping to deliver reliable protection for years to come.",
                image: "",
                alt: "",
            },
        ],
    },
    rubberTestimonials: {
        title: "What Our Clients Say",
        items: reviews,
    },
}
