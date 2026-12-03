import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CheckCircle2, Layers, ShieldCheck, ArrowRight } from "lucide-react";
import BreadcrumbBanner from "@/components/BreadcrumbBanner";
import ProductSidebar from "@/components/ProductSidebar";
import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import ProductFaqAccordion from "@/components/ProductFaqAccordion";
import { getProductBySlug } from "@/data/products";
import { PRODUCTS_SEO, generateProductSchema } from "@/data/seoData";

const seo = PRODUCTS_SEO["frosted-acrylic-sheet"];

export const metadata: Metadata = {
  title: {
    absolute: seo.title,
  },
  description: seo.description,
  keywords: [
    seo.focusKeyword,
    ...seo.supportiveKeywords.highVolume,
    ...seo.supportiveKeywords.mediumVolume,
    ...seo.supportiveKeywords.longTail,
  ],
  alternates: {
    canonical: seo.canonicalUrl,
  },
  openGraph: {
    title: seo.openGraph.title,
    description: seo.openGraph.description,
    url: seo.openGraph.url,
    siteName: "Mahadev Plastic",
    images: [
      {
        url: seo.openGraph.image,
        width: 1200,
        height: 630,
        alt: "Frosted Acrylic Sheet Manufacturer in India - Mahadev Plastic",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.openGraph.title,
    description: seo.openGraph.description,
    images: [seo.openGraph.image],
  },
};

export default function FrostedAcrylicSheetPage() {
  const product = getProductBySlug("frosted-acrylic-sheet")!;
  const schema = generateProductSchema("frosted-acrylic-sheet");

  return (
    <>
      {schema && <JsonLd schema={schema} />}
      <BreadcrumbBanner
        title={product.title}
        items={[
          { label: "Products", href: "/acrylic-sheets" },
          { label: product.title },
        ]}
      />

      <section className="section-padding">
        <div className="container">
          <div className="product-details-grid">
            <ProductSidebar currentSlug={product.slug} />

            <div className="product-main-content">
              <div>
                <span className="section-subtitle">Silky Matte Satin Finish &amp; Uniform Light Scattering</span>
                <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "var(--primary)", marginBottom: "20px" }}>
                  Frosted Acrylic Sheet Manufacturer in India
                </h1>

                <div style={{ marginBottom: "30px" }}>
                  <img
                    src={product.image}
                    alt="Frosted Acrylic Sheet Manufacturer in India - Matte Satin PMMA by Mahadev Plastic"
                    width={900}
                    height={500}
                    fetchPriority="high"
                    className="product-featured-img"
                  />
                </div>

                <div className="product-content-block">
                  <h2>Satin Matte PMMA Engineered for Glare-Free LED Diffusion &amp; Architectural Privacy</h2>
                  <p>
                    Mahadev Plastic is an established <strong>Frosted Acrylic Sheet Manufacturer in India</strong>, producing single-sided and double-sided matte satin acrylic sheets. Our proprietary in-mold surface texturing provides 50% to 75% light transmission while completely diffusing harsh LED diode hot-spots, eliminating glare and casting soft ambient illumination.
                  </p>
                  <p>
                    Unlike sandblasted or acid-etched glass which is heavy, brittle, and prone to oily fingerprint staining, our frosted sheets are 10 times more impact-resistant, lightweight, and naturally resist fingerprint smudges. For crystal-clear showcase displays, compare our{" "}
                    <Link href="/acrylic-transparent-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      clear transparent acrylic sheets
                    </Link>
                    , or explore our{" "}
                    <Link href="/fluorescent-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      fluorescent acrylic sheets
                    </Link>{" "}
                    for high-impact illuminated accents.
                  </p>
                </div>
              </div>

              {/* Single-Sided vs Double-Sided Matte Comparison */}
              <div className="product-content-block">
                <h2>Single-Sided Matte vs. Double-Sided Satin Frosted Acrylic</h2>
                <p>
                  We cast both single-sided and double-sided frosted PMMA to address different signage, printing, and architectural privacy requirements:
                </p>
                <div className="table-responsive" style={{ marginTop: "16px" }}>
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Feature / Metric</th>
                        <th>Single-Sided Matte (Frosted / Glossy)</th>
                        <th>Double-Sided Satin (Matte / Matte)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Surface Configuration</td>
                        <td>One side textured satin matte; reverse side high-gloss</td>
                        <td>Both front and back surfaces textured satin matte</td>
                      </tr>
                      <tr>
                        <td>Direct UV / Vinyl Printing</td>
                        <td>Excellent; glossy side provides smooth adhesion for vinyl</td>
                        <td>Best for direct UV flatbed printing on textured grain</td>
                      </tr>
                      <tr>
                        <td>Fingerprint &amp; Scratch Concealment</td>
                        <td>Matte face hides smudges; glossy face needs cleaning</td>
                        <td>Superior; 360° fingerprint and minor scratch resistance</td>
                      </tr>
                      <tr>
                        <td>Primary Applications</td>
                        <td>Illuminated lightboxes, signage facings, menu boards</td>
                        <td>Freestanding desk partitions, cubicle dividers, lamp shades</td>
                      </tr>
                      <tr>
                        <td>Visual Privacy Level</td>
                        <td>Translucent; obscures direct shape visibility</td>
                        <td>High privacy; completely diffuses silhouettes under light</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="product-content-block">
                <h2>Performance Advantages Over Traditional Etched Glass</h2>
                <p>
                  Designed as an elegant modern alternative to heavy architectural glass, our Frosted Acrylic Sheets combine velvety satin texture with structural durability. They reduce glare in corporate workspaces, provide acoustic dampening, and maintain consistent optical diffusion even after heat bending or line forming.
                </p>
                <p>
                  We manufacture both single-sided matte (one side glossy, one side satin) and double-sided frosted variants. Single-sided sheets are favored for illuminated signage and lightbox facings where the glossy reverse facilitates smooth vinyl or UV-printed graphic application. Double-sided satin sheets are specified for freestanding office dividers, privacy screens, and dual-direction light fixtures. The non-porous surface resists finger oils and chemical sanitizers, ensuring easy maintenance in commercial offices, hospitals, and hospitality environments. Available in 8ft × 4ft (2440 × 1220 mm) formats in thicknesses from 2.0 mm to 15.0 mm.
                </p>
              </div>

              {/* LED Lighting & Luminaire Engineering Section */}
              <div className="product-content-block">
                <h2>LED Diffuser Engineering &amp; Luminaire Design Guidelines</h2>
                <p>
                  For lighting manufacturers, architectural fixture designers, and illuminated channel letter fabricators, frosted acrylic solves critical optical challenges:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px", marginTop: "16px" }}>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>LED Diode Hot-Spot Elimination</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Micro-textured surface scatters directional LED beam angles evenly, transforming harsh pinpoint diodes into a continuous, soothing surface glow.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Optimal Distance-to-Pitch Ratio</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Maintain a minimum distance of 30 mm to 50 mm between the LED module and the diffuser sheet to ensure 100% uniform light dispersion across the panel.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Thermoforming Textured Panels</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Cell-cast frosted acrylic retains its satin texture even during curve bending and vacuum thermoforming, making it ideal for curved architectural lighting troughs.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Cleaning &amp; Maintenance Care</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Clean with mild soapy water or antistatic plastic cleaner using a clean microfiber cloth. Never use abrasive scouring pads which could polish out the matte texture.
                    </p>
                  </div>
                </div>
              </div>

              <div className="product-content-block">
                <h2>Key Features &amp; Performance Strengths</h2>
                <div className="about-features-list" style={{ marginTop: "16px" }}>
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="about-feature-item">
                      <span className="about-feature-icon">
                        <CheckCircle2 size={16} />
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="product-content-block">
                <h2>Specifications &amp; Availability Standards</h2>
                <div className="table-responsive">
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Property Specification</th>
                        <th>Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.specifications.map((spec, idx) => (
                        <tr key={idx}>
                          <td>{spec.label}</td>
                          <td>{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="product-content-block">
                <h2>Commercial &amp; Interior Design Applications</h2>
                <p>
                  Our frosted acrylic sheets are installed nationwide across executive corporate offices, hospital partition dividers, luxury retail cosmetics counters, and modern residential doors. Inspect real installations in our{" "}
                  <Link href="/our-work" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    project portfolio
                  </Link>
                  , explore our{" "}
                  <Link href="/our-clients" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    commercial client sectors
                  </Link>
                  , or read our guide on{" "}
                  <Link href="/blogs/acrylic-sheets-in-interior-design-creating-modern-spaces-with-lightweight-decorative-materials" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    acrylic sheets in modern interior design
                  </Link>
                  .
                </p>
                <div className="app-cards-grid" style={{ marginTop: "16px" }}>
                  {product.applications.map((app, idx) => (
                    <div key={idx} className="app-card">
                      <Layers size={18} style={{ color: "var(--primary)", flexShrink: 0 }} />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 Dedicated B2B FAQs Accordion */}
              <ProductFaqAccordion
                faqs={seo.faqs}
                productTitle="Frosted Acrylic Sheets"
                categorySlug="frosted-acrylic-sheet"
              />

              <div style={{ marginTop: "36px" }}>
                <InquiryForm initialProduct={product.title} theme="light" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
