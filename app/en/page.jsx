import Home from "../Home";

const en = {
  skip: "Skip to content",
  backToTop: "Back to top",
  footer: {
    company: "Security Systems",
    description: "Security camera installation and support for homes and businesses.",
    links: "Quick links",
    contact: "Contact",
  },
  nav: {
    home: "Home",
    services: "Our Services",
    about: "About Us",
    faq: "FAQs",
    contact: "Contact Us",
    tagline: "security systems",
    menu: "Menu",
    main: "Main menu",
    language: "Language",
  },
  hero: {
    label: "Security Camera Systems",
    quote: "Get a Quote",
    previous: "Previous solution",
    next: "Next solution",
    slides: [
      {
        image: "dis-mekan",
        alt: "Outdoor security camera mounted on a wall",
        title: ["Every angle", "covered"],
        description: "We install security cameras for homes and businesses and provide ongoing technical support.",
      },
      {
        image: "kubbe",
        alt: "Ceiling-mounted dome camera",
        title: ["Your business", "in view"],
        description: "We install cameras to cover entrances and shared spaces in offices, shops and warehouses.",
      },
      {
        image: "ev",
        alt: "Smart home camera on a white shelf",
        title: ["Home at", "a glance"],
        description: "Watch live video from your indoor cameras on your phone and review recordings whenever you like.",
      },
    ],
  },
  services: [
    { icon: "map-pin-line", title: "Site Survey", description: "We visit your property and map out camera positions." },
    { icon: "security-camera", title: "Installation", description: "We mount the cameras and test every connection." },
    { icon: "devices", title: "Remote Viewing", description: "We set up live camera feeds on your phone." },
    { icon: "headset", title: "Technical Support", description: "We provide maintenance and repairs after installation." },
  ],
  about: {
    alt: "Technician adjusting the angle of an outdoor camera",
    title: ["A plan for", "your space"],
    intro: "At Maftech, we install security cameras in homes, apartment buildings and businesses. We start by walking through your property with you to identify the areas you want to see.",
    details: "We choose the equipment based on viewing angles, lighting and how long you want to keep recordings. After installation, we show you how to watch live video and find past recordings.",
    contact: "Get in touch",
  },
  faq: {
    title: ["Frequently asked", "questions"],
    questions: [
      {
        question: "How much does installation cost?",
        answer: "The price depends on the number and type of cameras, cable lengths, mounting conditions and recording capacity. After the site survey, we send you an itemized quote for equipment and labor.",
      },
      {
        question: "How many cameras do I need?",
        answer: "It depends on the size and layout of your property and which areas you want to cover. We check the viewing angles during the site survey and work out the number of cameras with you.",
      },
      {
        question: "Can cameras record without an internet connection?",
        answer: "Yes. Systems with a local recorder can keep recording offline. You need an internet connection to watch the footage remotely.",
      },
      {
        question: "How long are recordings kept?",
        answer: "Storage capacity, camera count, resolution and recording mode all affect how long footage is available. We calculate how much storage you need for your preferred retention period.",
      },
      {
        question: "Can I upgrade my existing camera system?",
        answer: "We inspect your cameras, recorder and wiring first. Then we recommend what to replace and which parts you can reuse with the new system.",
      },
    ],
  },
  contact: {
    title: "Let’s talk about your project",
    intro: "Email us about a site survey, installation or technical support.",
    quote: "Request a quote",
  },
  form: {
    location: "Installation site",
    locations: ["Home", "Apartment building or complex", "Office or shop", "Warehouse or factory", "Other"],
    details: "Project details (optional)",
    placeholder: "Your location, number of cameras or specific requirements",
    hint: "Your request opens in your email app. You can edit it before sending.",
    submit: "Draft Email",
    subject: "Security camera system quote request",
    intro: "Hello,\n\nI’d like a quote for a security camera system.",
  },
};

export default function EnglishPage() {
  return <Home lang="en" copy={en} />;
}
