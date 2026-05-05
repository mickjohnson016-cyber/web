/**
 * SAGIE VENTURES — SEO & METADATA MANAGER
 * Production-grade dynamic SEO implementation.
 */

const SEO_CONFIG = {
    siteName: "Sagie Ventures Limited",
    baseUrl: "https://sagieventures.com",
    defaultImage: "https://sagieventures.com/images/og-main.jpg",
    twitterHandle: "@SagieVentures",
    organization: {
        name: "Sagie Ventures Limited",
        logo: "https://sagieventures.com/images/logo.png",
        contact: "+44 7563 767116",
        email: "info@sagieventures.com",
        address: "Apartment 107 Brook Point 1, Bloomery Place, Sheffield, England, S1 4UH"
    },
    pages: {
        "index.html": {
            title: "Sagie Ventures | Strategic Compliance & Business Solutions",
            description: "Expert consulting for NIPEX registration, NUPRC compliance, and strategic real estate investments in Nigeria and the UK. Navigating results for global firms.",
            keywords: "NIPEX registration, Nigeria business compliance, real estate Nigeria, NUPRC registration, Sagie Ventures",
            schemaType: "Organization"
        },
        "about.html": {
            title: "About Us | Sagie Ventures - Premier Compliance Experts",
            description: "Learn about Sagie Ventures' mission to bridge the gap between regulatory requirements and business success in Nigeria's oil, gas, and real estate sectors.",
            keywords: "Sagie Ventures team, business consulting Nigeria, compliance experts",
            schemaType: "AboutPage"
        },
        "services.html": {
            title: "Our Services | NIPEX, Compliance & Real Estate Advisory",
            description: "Comprehensive business solutions including NIPEX registration, regulatory consulting, IT advisory, and strategic real estate management.",
            keywords: "NIPEX services, business advisory Nigeria, real estate management",
            schemaType: "Service"
        },
        "real-estate.html": {
            title: "Real Estate Advisory | Premium Property Management Nigeria",
            description: "Strategic real estate consulting and property management services. We connect investors with high-yield opportunities in Nigeria and the UK.",
            keywords: "Nigeria real estate, Lagos property investment, UK property advisory",
            schemaType: "RealEstateAgent"
        },
        "nipex.html": {
            title: "NIPEX Registration Guide | Oil & Gas Compliance Nigeria",
            description: "Step-by-step guidance for NIPEX registration and pre-qualification. Ensure your business is ready for major oil and gas contracts in Nigeria.",
            keywords: "NIPEX registration guide, oil and gas Nigeria, compliance",
            schemaType: "Guide"
        },
        "contact.html": {
            title: "Contact Sagie Ventures | Get Started with Expert Consulting",
            description: "Connect with our experts today. Offices in Lagos and Sheffield. specialized support for NIPEX registration and property investments.",
            keywords: "contact sagie ventures, business inquiry, Lagos office, Sheffield office",
            schemaType: "ContactPage"
        },
        "nipex-registration-guide.html": {
            title: "NIPEX Registration in Nigeria: Complete 2026 Guide",
            description: "Step-by-step guide to NIPEX registration in Nigeria. Learn requirements, costs, timelines, and how to get pre-qualified for oil and gas contracts.",
            keywords: "NIPEX registration guide, NIPEX Nigeria 2026, oil gas compliance, NJQS registration",
            schemaType: "Article"
        }
    }
};

class SEOManager {
    constructor() {
        // Handle nested paths (e.g., blog/post.html)
        const pathParts = window.location.pathname.split('/');
        const fileName = pathParts.pop() || "index.html";
        const dirName = pathParts.pop();
        
        this.currentPath = dirName && dirName !== "web" ? `${dirName}/${fileName}` : fileName;
        this.pageConfig = SEO_CONFIG.pages[this.currentPath] || SEO_CONFIG.pages["index.html"];
    }

    init() {
        this.setMetaTags();
        this.injectSchema();
        this.setCanonical();
    }

    setMetaTags() {
        // Title
        document.title = this.pageConfig.title;

        // Description
        this.updateOrCreateMeta("description", this.pageConfig.description);
        
        // Keywords
        if (this.pageConfig.keywords) {
            this.updateOrCreateMeta("keywords", this.pageConfig.keywords);
        }

        // Open Graph
        this.updateOrCreateMeta("og:title", this.pageConfig.title, "property");
        this.updateOrCreateMeta("og:description", this.pageConfig.description, "property");
        this.updateOrCreateMeta("og:url", window.location.href, "property");
        this.updateOrCreateMeta("og:type", "website", "property");
        this.updateOrCreateMeta("og:image", this.pageConfig.image || SEO_CONFIG.defaultImage, "property");
        this.updateOrCreateMeta("og:site_name", SEO_CONFIG.siteName, "property");

        // Twitter
        this.updateOrCreateMeta("twitter:card", "summary_large_image");
        this.updateOrCreateMeta("twitter:site", SEO_CONFIG.twitterHandle);
        this.updateOrCreateMeta("twitter:title", this.pageConfig.title);
        this.updateOrCreateMeta("twitter:description", this.pageConfig.description);
        this.updateOrCreateMeta("twitter:image", this.pageConfig.image || SEO_CONFIG.defaultImage);
    }

    updateOrCreateMeta(name, content, attr = "name") {
        let el = document.querySelector(`meta[${attr}="${name}"]`);
        if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attr, name);
            document.head.appendChild(el);
        }
        el.setAttribute('content', content);
    }

    setCanonical() {
        let link = document.querySelector('link[rel="canonical"]');
        if (!link) {
            link = document.createElement('link');
            link.setAttribute('rel', 'canonical');
            document.head.appendChild(link);
        }
        link.setAttribute('href', window.location.href);
    }

    injectSchema() {
        const schema = {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": SEO_CONFIG.organization.name,
            "url": SEO_CONFIG.baseUrl,
            "logo": SEO_CONFIG.organization.logo,
            "contactPoint": {
                "@type": "ContactPoint",
                "telephone": SEO_CONFIG.organization.contact,
                "contactType": "customer service"
            },
            "sameAs": [
                "https://twitter.com/SagieVentures",
                "https://linkedin.com/company/sagieventures"
            ]
        };

        // Page specific schema
        if (this.pageConfig.schemaType === "RealEstateAgent") {
            schema["@type"] = "RealEstateAgent";
            schema["address"] = {
                "@type": "PostalAddress",
                "streetAddress": "Bloomery Place",
                "addressLocality": "Sheffield",
                "postalCode": "S1 4UH",
                "addressCountry": "UK"
            };
        }

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.text = JSON.stringify(schema);
        document.head.appendChild(script);
    }
}

// Auto-init on load
document.addEventListener('DOMContentLoaded', () => {
    window.sagieSEO = new SEOManager();
    window.sagieSEO.init();
});
