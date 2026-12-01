/* ------------------------------------------------------------------
   content.js — THE ONLY FILE TO EDIT for this website.
   Sources (1 Dec 2026): Google Maps listing, Instagram @dwarkesh_car_detailing_studio,
   and public Google reviews (quoted in short, not rewritten).
------------------------------------------------------------------- */
window.SITE = {
  business: {
    name: "Dwarkesh Car Detailing Studio",
    shortName: "Dwarkesh",
    category: "Car detailing studio",
    city: "Nikol, Ahmedabad",
    phone: "+91 91739 56488",
    phones: ["+91 91739 56488"],
    whatsapp: "919173956488",
    whatsappGreeting: "Hi Dwarkesh Car Detailing Studio, I'd like to know about your services.",
    email: "",
    hours: "Open every day, 8 AM – 8 PM",
    address: "Ground Floor, Shop No. 8, Shaligram Lakeview, near Kanba Hospital, PIP School Road, Nikol, Ahmedabad, Gujarat 380049",
    mapQuery: "Dwarkesh Car Detailing Studio, Nikol, Ahmedabad",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Dwarkesh+Car+Detailing+Studio+Nikol+Ahmedabad",
    logo: "assets/images/logo.jpg",
    rating: { value: "5.0", count: 137 },
    social: {
      facebook: "",
      instagram: "https://www.instagram.com/dwarkesh_car_detailing_studio/",
      whatsapp: "https://wa.me/919173956488",
      email: ""
    },
    seo: {
      title: "Dwarkesh Car Detailing Studio | Ceramic Coating, PPF & Car Spa in Nikol, Ahmedabad",
      description: "Ceramic and graphene coating, paint protection film (PPF), foam wash and interior cleaning for cars and bikes in Nikol, Ahmedabad. 5.0★ from 137 Google reviews."
    }
  },

  theme: {
    primary: "#2160C4"
  },

  nav: [
    { label: "Home", href: "#hero" },
    { label: "Why Us", href: "#why" },
    { label: "Our Services", href: "#services", dropdown: true },
    { label: "Our Work", href: "#results" },
    { label: "Reviews", href: "#testimonials" }
  ],

  hero: {
    badge: "5.0★ from 137 Google reviews",
    title: "Give Your Car a *Showroom* Shine That *Lasts*.",
    primaryCta: { label: "Book on WhatsApp", href: "#quote" },
    secondaryCta: { label: "View Services", href: "#services" },
    images: [
      { src: "assets/images/hero-1.jpg", alt: "Black Tata car with a fresh coating, parked outdoors", w: 1400, h: 940 },
      { src: "assets/images/hero-2.jpg", alt: "Machine polishing a red Mercedes inside the studio", w: 600, h: 450 },
      { src: "assets/images/hero-3.jpg", alt: "Protection film being applied to a red bike tank", w: 600, h: 450 },
      { src: "assets/images/hero-4.jpg", alt: "Freshly detailed Maruti car ready for delivery in the studio", w: 700, h: 930 },
      { src: "assets/images/hero-5.jpg", alt: "Royal Enfield with a glossy coated finish", w: 900, h: 450 }
    ]
  },

  services: {
    title: "Complete Care for Your *Car* and *Bike*",
    subtitle: "Foam wash, interior cleaning, ceramic and graphene coating, PPF and accessories, all under one roof in Nikol.",
    cta: { label: "Ask for a Price" },
    items: [
      { title: "Ceramic & Graphene Coating", icon: "sparkle", image: "assets/images/service-1.jpg", alt: "Coating being applied to a black car bonnet" },
      { title: "Paint Protection Film (PPF)", icon: "shield", image: "assets/images/service-2.jpg", alt: "Protection film being fitted on a car front" },
      { title: "Interior Cleaning & Accessories", icon: "car", image: "assets/images/service-3.jpg", alt: "Custom quilted floor mats with Dwarkesh branding" },
      { title: "Bike Coating & PPF", icon: "bike", image: "assets/images/service-4.jpg", alt: "Royal Enfield with a glossy protected red tank" }
    ]
  },

  why: {
    title: "Why Choose Dwarkesh?",
    text: "Customers keep coming back for the same reasons: premium products, a careful finish, fair prices, and Harsh bhai, the owner, who personally makes sure every car and bike leaves the studio looking its best.",
    image: { src: "assets/images/why-person.jpg", alt: "Dwarkesh team member working on a car", round: true },
    features: [
      { label: "Premium Products", icon: "sparkle" },
      { label: "Owner-checked Finish", icon: "users" },
      { label: "Cars & Bikes", icon: "shield" },
      { label: "Value for Money", icon: "cash" }
    ]
  },

  offer: {
    enabled: true,
    title: "Your car deserves the *Dwarkesh* shine.",
    cta: { label: "Book on WhatsApp", href: "#quote" },
    image: "assets/images/offer-bg.jpg"
  },

  results: {
    title: "Our Work",
    subtitle: "Real cars and bikes from our Nikol studio. See more every week on Instagram.",
    before: { src: "assets/images/before.jpg", alt: "Team wrapping a car with protection film in the studio", label: "In the studio" },
    after: { src: "assets/images/after.jpg", alt: "Black Hyundai Creta after detailing", label: "Ready to go" },
    gallery: [
      { src: "assets/images/result-1.jpg", alt: "Glossy black Tata car after coating" },
      { src: "assets/images/result-2.jpg", alt: "Royal Enfield finished in the studio at night" },
      { src: "assets/images/result-3.jpg", alt: "Dwarkesh studio front with a detailed car" }
    ],
    cta: { label: "See More on Instagram", href: "https://www.instagram.com/dwarkesh_car_detailing_studio/" }
  },

  testimonials: {
    title: "What Our *Customers* Say",
    source: "Google review",
    items: [
      { name: "Jaimin Patel", city: "Ahmedabad", text: "I recently got PPF installed on my Royal Enfield Standard Bullet and I'm extremely happy. Premium products are used and the finishing is absolutely amazing. Special thanks to Harsh Bhai for his friendly nature and professional guidance." },
      { name: "Hitesh Thakor", city: "Ahmedabad", text: "Recently got my car coating done by Harsh and I'm extremely happy with the results! The car looks absolutely stunning. He is very professional, knowledgeable, and pays great attention to detail." },
      { name: "Mayur Prajapati", city: "Ahmedabad", text: "Excellent work on my Ronin. I had matte ceramic PPF done and now it looks so glossy. Best service in best price." },
      { name: "Shailesh Patel", city: "Ahmedabad", text: "Great car washing, best graphene coating service in Ahmedabad, and PPF and interior deep cleaning also super work." },
      { name: "Chintan Panchal", city: "Ahmedabad", text: "The services and the work done were more than my expectations. Would highly recommend visiting the detailing centre and meeting Mr. Harsh for all vehicle related solutions." }
    ]
  },

  quote: {
    title: "Get a Free Quote Today!",
    subtitle: "Tell us your vehicle and the service you need. We'll reply on WhatsApp.",
    submitLabel: "Send on WhatsApp",
    messageTemplate: "Hi {business}, I'm {name}. I'd like a quote for {service}. My number: {phone}."
  },

  footer: {
    blurb: "Car and bike detailing in Nikol, Ahmedabad: foam wash, interior cleaning, ceramic and graphene coating, PPF and accessories.",
    quickLinks: [
      { label: "Home", href: "#hero" },
      { label: "Why Us", href: "#why" },
      { label: "Services", href: "#services" },
      { label: "Our Work", href: "#results" },
      { label: "Get a Quote", href: "#quote" }
    ],
    credit: "",
    developedBy: "Website by Website in Ahmedabad"
  }
};
