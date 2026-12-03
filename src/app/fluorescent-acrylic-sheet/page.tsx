import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CheckCircle2, Layers, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import BreadcrumbBanner from "@/components/BreadcrumbBanner";
import ProductSidebar from "@/components/ProductSidebar";
import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import ProductFaqAccordion from "@/components/ProductFaqAccordion";
import { getProductBySlug } from "@/data/products";
import { PRODUCTS_SEO, generateProductSchema } from "@/data/seoData";

const seo = PRODUCTS_SEO["fluorescent-acrylic-sheet"];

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
        alt: "Fluorescent Acrylic Sheet Manufacturer in India - Mahadev Plastic",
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

export default function FluorescentAcrylicSheetPage() {
  const product = getProductBySlug("fluorescent-acrylic-sheet")!;
  const schema = generateProductSchema("fluorescent-acrylic-sheet");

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
                <span className="section-subtitle">Light-Gathering Ambient Edge-Glow Technology</span>
                <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "var(--primary)", marginBottom: "20px" }}>
                  Fluorescent Acrylic Sheet Manufacturer in India
                </h1>

                <div style={{ marginBottom: "30px" }}>
                  <img
                    src={product.image}
                    alt="Fluorescent Acrylic Sheet Manufacturer in India - Edge Glow Neon PMMA by Mahadev Plastic"
                    width={900}
                    height={500}
                    fetchPriority="high"
                    className="product-featured-img"
                  />
                </div>

                <div className="product-content-block">
                  <h2>Radiant Edge-Glow PMMA Sheets for High-Impact Retail &amp; Signage Displays</h2>
                  <p>
                    Mahadev Plastic is an established <strong>Fluorescent Acrylic Sheet Manufacturer in India</strong>, casting luminous colored acrylic sheets compounded with advanced light-gathering fluorophore chemistry. The transparent sheet body captures ambient room daylight across its wide planar faces and channels it outward through total internal reflection, releasing an intense, electric perimeter glow without requiring internal electrical wiring or embedded LEDs.
                  </p>
                  <p>
                    Under 365nm–395nm UV blacklight or blue light lamps, our fluorescent sheets exhibit intense luminescence. They are widely used for illuminated brand logos, futuristic bar shelves, and high-end cosmetic counters. For crystal-clear display pedestals, pair with our{" "}
                    <Link href="/acrylic-transparent-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      clear transparent acrylic sheets
                    </Link>
                    , or explore our{" "}
                    <Link href="/frosted-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      frosted acrylic sheets
                    </Link>{" "}
                    for soft backlighting balance.
                  </p>
                </div>
              </div>

              {/* Edge Glow Physics & Color Wavelength Table */}
              <div className="product-content-block">
                <h2>The Science of Edge-Glow: Light Transmission &amp; Color Spectrum</h2>
                <p>
                  Unlike standard tinted plastic, fluorescent acrylic acts as a passive solar concentrator. Special organic fluorophores absorb UV and high-frequency visible light (300–450 nm) and re-emit it at longer, visible wavelengths (500–650 nm) along the polished edges:
                </p>
                <div className="table-responsive" style={{ marginTop: "16px" }}>
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Neon Color Grade</th>
                        <th>Dominant Emission Wavelength</th>
                        <th>Visual Characteristic</th>
                        <th>Best Workshop Applications</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Neon Electric Green</td>
                        <td>~520 nm – 535 nm</td>
                        <td>Intense lime-green glow; highest ambient visibility</td>
                        <td>Safety indicators, retail POP risers, modern gaming logos</td>
                      </tr>
                      <tr>
                        <td>Solar Amber Orange</td>
                        <td>~585 nm – 600 nm</td>
                        <td>Fiery edge glow; warm neon radiance under sunlight</td>
                        <td>Restaurant signage, directional arrows, point-of-sale stands</td>
                      </tr>
                      <tr>
                        <td>Hot Fluorescent Pink</td>
                        <td>~610 nm – 625 nm</td>
                        <td>Deep magenta/fuchsia perimeter radiance</td>
                        <td>Cosmetics counters, fashion boutique branding, awards</td>
                      </tr>
                      <tr>
                        <td>Radiant Laser Red</td>
                        <td>~630 nm – 645 nm</td>
                        <td>Ruby glow; high contrast against dark or white backdrops</td>
                        <td>Warning placards, luxury perfume vitrines, bar accents</td>
                      </tr>
                      <tr>
                        <td>Vivid Sky Cyan Blue</td>
                        <td>~470 nm – 490 nm</td>
                        <td>Aquamarine glow; striking response under blacklight</td>
                        <td>Nightclub architecture, tech exhibition booths, liquor displays</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="product-content-block">
                <h2>Laser Engraving &amp; Fabrication Characteristics</h2>
                <p>
                  When fluorescent acrylic is laser engraved or CNC routed, the surface disruption redirects internal light upward through the etched contours. This causes vector brand lettering and logos to radiate with the same brilliant luminescence as the sheet edges.
                </p>
                <p>
                  During CO2 laser cutting, the material cuts cleanly with flame-polished perimeter edges that preserve internal light transmission without edge crazing. For retail display fabricators, these sheets can be thermoformed or line-bent at 150°C to 165°C into self-illuminating POP brochure holders, cosmetic display risers, and curved lighting fixtures. Our fluorescent grades are manufactured in standard 8ft × 4ft (2440 × 1220 mm) dimensions across vibrant shades including Neon Green, Electric Orange, Radiant Red, Luminous Yellow, Vivid Blue, and Hot Pink in 2.0 mm to 6.0 mm thicknesses.
                </p>
              </div>

              {/* Edge Polishing & Engraving Best Practices */}
              <div className="product-content-block">
                <h2>Maximizing Edge Luminescence: Workshop Tooling Guidelines</h2>
                <p>
                  The brightness of the fluorescent edge glow depends directly on the optical quality of the perimeter edge:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px", marginTop: "16px" }}>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Laser Cutting Edge Quality</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      CO2 laser cutting instantly flame-polishes the cut edge, allowing total internal light to escape with zero diffusion loss. Always ensure correct focus to prevent diagonal striations.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Engraving Depth for Logos</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Shallow raster engraving of 0.3 mm to 0.6 mm captures internal light effectively. Deeper engraving is unnecessary and can reduce mechanical flexural strength.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Diamond Edge Buffing for Saw Cuts</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      If sheets are cut on table saws or CNC routers, edge-scrape and polish with a cotton buffing wheel and aluminum oxide compound to restore full light emission.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Solvent Cementing Precautions</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      When assembling 3D letter boxes or display boxes, apply thin solvent cement with capillary action. Avoid excess run-off which can cloud the fluorescent dye along the seam.
                    </p>
                  </div>
                </div>
              </div>

              <div className="product-content-block">
                <h2>Wholesale Bulk Supply, Custom Sizes &amp; UV Blacklight Performance</h2>
                <p>
                  As a direct fluorescent acrylic sheet manufacturer in India, Mahadev Plastic maintains ready wholesale inventory across Neon Green, Electric Orange, Hot Pink, Radiant Red, Luminous Yellow, and Vivid Blue in standard 8ft × 4ft (2440 × 1220 mm) and 6ft × 4ft formats. Custom cut-to-size panels and bulk project dispatches are packed with scratch-resistant protective masking for safe pan-India transit from our Talasari, Maharashtra facility.
                </p>
                <p>
                  Because our UV-reactive fluorescent cast acrylic sheets are compounded with light-fast organic fluorophores, they maintain brilliant edge luminescence under retail spotlights, natural daylight, and 365nm–395nm blacklight fixtures without premature color fading. Learn more design strategies in our guide on{" "}
                  <Link href="/blogs/edge-glow-acrylic-sheet-led-signage-designs" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    edge-glow fluorescent acrylic sheets for modern LED signage
                  </Link>
                  .
                </p>
              </div>

              <div className="product-content-block">
                <h2>Features and Performance Strengths</h2>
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
                <h2>Available Neon Colors &amp; Specifications</h2>
                <div className="table-responsive">
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Specification Property</th>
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
                <h2>Commercial Retail &amp; Signage Applications</h2>
                <p>
                  From premier cosmetic point-of-purchase stands and nightclub bar backdrops to laser edge-lit signs, our fluorescent sheets command customer attention across India. Inspect real retail examples in our{" "}
                  <Link href="/our-work" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    fabrication project showcase
                  </Link>{" "}
                  or explore our{" "}
                  <Link href="/our-clients" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    commercial client sectors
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
                productTitle="Fluorescent Acrylic Sheets"
                categorySlug="fluorescent-acrylic-sheet"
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
