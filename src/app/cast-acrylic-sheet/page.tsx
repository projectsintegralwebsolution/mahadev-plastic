import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CheckCircle2, Layers, ShieldCheck, ArrowRight, Wrench } from "lucide-react";
import BreadcrumbBanner from "@/components/BreadcrumbBanner";
import ProductSidebar from "@/components/ProductSidebar";
import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import ProductFaqAccordion from "@/components/ProductFaqAccordion";
import { getProductBySlug } from "@/data/products";
import { PRODUCTS_SEO, generateProductSchema } from "@/data/seoData";

const seo = PRODUCTS_SEO["cast-acrylic-sheet"];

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
        alt: "Cast Acrylic Sheet Manufacturer in India - Mahadev Plastic",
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

export default function CastAcrylicSheetPage() {
  const product = getProductBySlug("cast-acrylic-sheet")!;
  const schema = generateProductSchema("cast-acrylic-sheet");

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
                <span className="section-subtitle">Cell Cast Polymer Engineering (High Molecular Weight)</span>
                <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "var(--primary)", marginBottom: "20px" }}>
                  Cast Acrylic Sheet Manufacturer in India
                </h1>

                <div style={{ marginBottom: "30px" }}>
                  <img
                    src={product.image}
                    alt="Cast Acrylic Sheet Manufacturer in India - Cell Cast PMMA Sheets by Mahadev Plastic"
                    width={900}
                    height={500}
                    fetchPriority="high"
                    className="product-featured-img"
                  />
                </div>

                <div className="product-content-block">
                  <h2>Heavy-Duty Cell-Cast PMMA Engineered for CNC Machining &amp; Chemical Resistance</h2>
                  <p>
                    Mahadev Plastic is an established <strong>Cast Acrylic Sheet Manufacturer in India</strong>, specializing in the cell-casting method between optically flat tempered glass molds. This polymerization sequence yields polymer chains with substantially higher molecular weight (up to 3 × 10⁶ g/mol) than standard continuous extruded acrylic. The resulting polymer exhibits exceptional 75 MPa tensile strength, superior thermal tolerance, and high resistance to chemical solvent attack.
                  </p>
                  <p>
                    For CNC routing, high-speed milling, and CO2 laser engraving, our cell cast sheets deliver pristine, chip-free cuts without edge gumming, melting, or burrs. If your project prioritizes maximum light transmission for display covers, explore our{" "}
                    <Link href="/acrylic-transparent-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      transparent acrylic sheets
                    </Link>
                    , or browse our{" "}
                    <Link href="/fluorescent-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      fluorescent acrylic sheets
                    </Link>{" "}
                    for high-visibility edge-glow brand logos.
                  </p>
                </div>
              </div>

              {/* Cast vs Extruded Engineering Comparison Table */}
              <div className="product-content-block">
                <h2>Cell-Cast Acrylic vs. Extruded Acrylic: Engineering Comparison</h2>
                <p>
                  Understanding the structural differences between cell-cast and extruded PMMA prevents machining failures, laser edge burns, and solvent crazing:
                </p>
                <div className="table-responsive" style={{ marginTop: "16px" }}>
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Property / Characteristic</th>
                        <th>Mahadev Cell-Cast PMMA</th>
                        <th>Continuous Extruded PMMA</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Molecular Weight (Average)</td>
                        <td>Very High (~1,000,000 to 3,000,000 g/mol)</td>
                        <td>Moderate (~100,000 to 250,000 g/mol)</td>
                      </tr>
                      <tr>
                        <td>CO2 Laser Cutting Performance</td>
                        <td>Leaves polished, crystal-clear edges with no melting</td>
                        <td>Gummy edges; forms raised melted beads along kerf</td>
                      </tr>
                      <tr>
                        <td>CNC Routing &amp; High-Speed Milling</td>
                        <td>Crisp, chip-free routing; clean chips ejected cleanly</td>
                        <td>Prone to chip re-welding; softens at high tool friction</td>
                      </tr>
                      <tr>
                        <td>Solvent Cementing &amp; Crazing Resistance</td>
                        <td>High resistance to stress crazing under solvents</td>
                        <td>High internal stress; easily crazes along glued seams</td>
                      </tr>
                      <tr>
                        <td>Thermoforming Temperature Window</td>
                        <td>Wide window (160°C to 185°C); retains memory</td>
                        <td>Narrow window (140°C to 155°C); prone to sag</td>
                      </tr>
                      <tr>
                        <td>Available Thickness Range</td>
                        <td>2.0 mm up to 50.0 mm heavy industrial gauges</td>
                        <td>Generally limited to 1.5 mm to 12.0 mm</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="product-content-block">
                <h2>Our Cell-Cast Acrylic Manufacturing Infrastructure</h2>
                <p>
                  Liquid virgin methyl methacrylate (MMA) monomer is introduced into glass mold cells with precision perimeter elastomer gaskets. The cells are subjected to controlled multi-stage exothermic polymerization cycles in temperature-regulated water tanks followed by high-temperature air autoclaves.
                </p>
                <p>
                  This rigorous curing sequence completely relieves internal residual stresses, ensuring uniform thickness tolerances across large 8x4 ft and 2000x3000 mm sheet formats.
                </p>
                <p>
                  Unlike continuous extruded acrylic which has shorter polymer chains prone to edge gumming and stress-crazing under solvents, cell-cast acrylic exhibits ultra-high molecular weight. This enables high-speed CNC milling and clean CO2 laser cutting without burrs or localized melting. Cell-cast sheets also provide chemical resistance against dilute inorganic acids, alkalis, oils, and aliphatic hydrocarbons, making them the preferred material for chemical inspection viewports, acoustic sound barriers, and heavy machinery enclosures in gauges from 2.0 mm up to 50 mm.
                </p>
              </div>

              {/* Machining & Fabrication Guide */}
              <div className="product-content-block">
                <h2>Machining Guidelines for Cast Acrylic: Tooling, Feeds &amp; Speeds</h2>
                <p>
                  To maximize surface finish and tool life when machining Mahadev cast acrylic sheets, adhere to these verified workshop parameters:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px", marginTop: "16px" }}>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>CNC Routing Tooling</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Use solid carbide single-flute upward spiral O-flute cutters. Spindle speeds: 18,000–22,000 RPM at a feed rate of 2.5–4.5 m/min. Maintain upward chip evacuation to prevent chip packing.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Laser Cutting &amp; Engraving</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Cut with low air assist (0.5–1.0 bar) for mirror-polished cut edges. For surface raster engraving, cell cast turns a frosted bright white, creating exceptional typographic contrast.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Drilling Deep Holes</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Modify drill bits to a 60°–80° tip with a 0°–5° negative rake angle. Use a peck drilling cycle with water or water-soluble coolant for sheets exceeding 10 mm thickness.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Thermoforming &amp; Bending</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Pre-dry sheets in an air-circulating oven at 75°C–80°C (1 hour per mm of thickness) if stored in high humidity, then heat uniformly to 160°C–180°C for smooth vacuum forming.
                    </p>
                  </div>
                </div>
              </div>

              <div className="product-content-block">
                <h2>Key Mechanical &amp; Optical Strengths</h2>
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
                <h2>Technical Specifications &amp; Performance Standards</h2>
                <div className="table-responsive">
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Property Parameter</th>
                        <th>Tested Standard Value</th>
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
                <h2>Industrial &amp; Architectural Applications</h2>
                <p>
                  Our cell cast acrylic sheets are deployed across India in heavy-duty machine shields, architectural canopy domes, chemical observation ports, and illuminated 3D channel signage. Review our{" "}
                  <Link href="/our-work" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    completed industrial projects
                  </Link>
                  , explore our{" "}
                  <Link href="/our-clients" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    commercial client sectors
                  </Link>
                  , or read our full technical comparison of{" "}
                  <Link href="/blogs/cast-acrylic-vs-extruded-acrylic-sheets-understanding-the-key-differences" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    cast acrylic vs extruded acrylic sheets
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
                productTitle="Cast Acrylic Sheets"
                categorySlug="cast-acrylic-sheet"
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
