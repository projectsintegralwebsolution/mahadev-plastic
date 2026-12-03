import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CheckCircle2, Layers, ShieldCheck, ArrowRight, PhoneCall } from "lucide-react";
import BreadcrumbBanner from "@/components/BreadcrumbBanner";
import ProductSidebar from "@/components/ProductSidebar";
import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import ProductFaqAccordion from "@/components/ProductFaqAccordion";
import { getProductBySlug } from "@/data/products";
import { PRODUCTS_SEO, generateProductSchema } from "@/data/seoData";

const seo = PRODUCTS_SEO["acrylic-transparent-sheet"];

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
        alt: "Acrylic Transparent Sheet Manufacturer in India - Mahadev Plastic",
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

export default function AcrylicTransparentSheetPage() {
  const product = getProductBySlug("acrylic-transparent-sheet")!;
  const schema = generateProductSchema("acrylic-transparent-sheet");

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
                <span className="section-subtitle">Ultra-Clear Optical Grade (93% Light Transmission)</span>
                <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "var(--primary)", marginBottom: "20px" }}>
                  Acrylic Transparent Sheet Manufacturer in India
                </h1>

                <div style={{ marginBottom: "30px" }}>
                  <img
                    src={product.image}
                    alt="Acrylic Transparent Sheet Manufacturer in India - 93% Optical Clarity PMMA by Mahadev Plastic"
                    width={900}
                    height={500}
                    fetchPriority="high"
                    className="product-featured-img"
                  />
                </div>

                <div className="product-content-block">
                  <h2>Crystal-Clear PMMA Sheets with Superior Light Transmission</h2>
                  <p>
                    Mahadev Plastic is an established <strong>Acrylic Transparent Sheet Manufacturer in India</strong>, casting optical-grade polymethyl methacrylate (PMMA) sheets that provide up to 93% luminous transmission—outperforming traditional float glass while being half the weight and over 10 times more impact-resistant.
                  </p>
                  <p>
                    Produced using pure virgin methyl methacrylate (MMA) monomer at our automated Talasari plant, our transparent acrylic sheets are completely free of internal optical distortion, air bubbles, and yellow haze. They are extensively specified by signage companies, interior architects, and industrial equipment builders who require glass-like aesthetics with shatterproof structural resilience. If your application calls for higher molecular density or extreme chemical resistance, consider our{" "}
                    <Link href="/cast-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      cell cast acrylic sheets
                    </Link>
                    , or explore our{" "}
                    <Link href="/frosted-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      frosted acrylic sheets
                    </Link>{" "}
                    for glare-free privacy partitions.
                  </p>
                  <p>
                    With a refractive index of 1.49 and total luminous transmittance of 92% to 93%, our clear PMMA sheets deliver crystal-grade transparency without color fringing or chromatic aberration. Compared to standard soda-lime float glass (88%–90% light transmittance), our clear acrylic transmits more ambient daylight while reducing structural framing loads by 50%. Integrated UV-absorbing stabilizers ensure long-term exterior durability, preventing yellowing, surface hazing, or embrittlement even under prolonged tropical sun exposure.
                  </p>
                </div>
              </div>

              {/* Float Glass vs Optical Acrylic Comparison Table */}
              <div className="product-content-block">
                <h2>Clear Float Glass vs. Mahadev Optical Transparent Acrylic</h2>
                <p>
                  When selecting materials for architectural glazing, museum display vitrines, or retail fit-outs, transparent acrylic provides distinct physical and structural advantages over inorganic glass:
                </p>
                <div className="table-responsive" style={{ marginTop: "16px" }}>
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Performance Parameter</th>
                        <th>Standard Float Glass</th>
                        <th>Mahadev Transparent Acrylic (PMMA)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Total Luminous Transmittance</td>
                        <td>88% to 90% (Greenish edge tint)</td>
                        <td>92% to 93% (Optically neutral, crystal clarity)</td>
                      </tr>
                      <tr>
                        <td>Density / Weight (Specific Gravity)</td>
                        <td>2.50 g/cm³ (Heavy)</td>
                        <td>1.19 g/cm³ (52% lighter than glass)</td>
                      </tr>
                      <tr>
                        <td>Impact Resistance</td>
                        <td>Low (Shatters into dangerous shards)</td>
                        <td>10× to 17× higher than glass (Shatter-resistant)</td>
                      </tr>
                      <tr>
                        <td>Thermal Insulation (U-Value)</td>
                        <td>~5.8 W/m²K (Poor thermal retention)</td>
                        <td>~4.5 W/m²K (Better insulating barrier)</td>
                      </tr>
                      <tr>
                        <td>Fabrication &amp; Machinability</td>
                        <td>Requires wet diamond grinding; cannot thermoform</td>
                        <td>Easy CO2 laser cutting, CNC routing, line bending</td>
                      </tr>
                      <tr>
                        <td>UV Filtering Capability</td>
                        <td>Transmits significant UV unless laminated</td>
                        <td>Blocks up to 98% of harmful UV-A &amp; UV-B rays</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Gauge Thickness & Application Matrix */}
              <div className="product-content-block">
                <h2>Transparent Acrylic Thickness Selection Guide</h2>
                <p>
                  Choosing the appropriate thickness ensures structural rigidity without adding unnecessary material cost or deflection under load:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px", marginTop: "16px" }}>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>1.5 mm – 2.5 mm (Thin Gauge)</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Certificate frames, artwork photo protection, poster snap frames, instrument cluster dials, and lightweight brochure pockets.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>3.0 mm – 4.5 mm (Standard Commercial)</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Countertop display stands, illuminated LED sign faceplates, cosmetic organizers, retail merchandising trays, and brochure stands.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>5.0 mm – 8.0 mm (Structural Retail)</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Free-standing sneeze guards, office cubicle screens, luxury showcase vitrines, bakery display cabinets, and shelf dividers.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>10.0 mm – 25.0 mm (Heavy Architectural)</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Architectural balustrade infills, luxury trophy blocks, museum display cases, cleanroom vision doors, and machine safety shields.
                    </p>
                  </div>
                </div>
              </div>

              {/* Maintenance & Polishing Best Practices */}
              <div className="product-content-block">
                <h2>Workshop Fabrication, Edge Polishing &amp; Maintenance Best Practices</h2>
                <p>
                  To preserve the 93% optical clarity of transparent acrylic throughout fabrication and installation, follow these practical workshop guidelines:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px", marginTop: "16px" }}>
                  <div style={{ padding: "16px", backgroundColor: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Flame Polishing Cut Edges</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      After scraping saw-cut edges with a cabinet scraper, swiftly pass an oxy-hydrogen micro-flame torch along the edge. The flame momentarily melts surface ridges, resulting in a glass-clear gloss.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Capillary Solvent Bonding</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Use methylene chloride-based acrylic solvent cement. Apply with a hypodermic needle syringe along joined seams; capillary action draws the liquid into the seam for an invisible, bubble-free chemical weld.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Cleaning Without Crazing</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Never use window cleaning sprays containing ammonia, alcohol, or dry rough cloths. Clean only with a plush microfiber towel dampened with lukewarm water and a drop of neutral dish soap.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Protective Film Handling</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      All transparent sheets ship with heavy-duty PE film or thermoformable kraft paper. Keep the masking attached during CNC cutting and drilling; peel only after final on-site installation.
                    </p>
                  </div>
                </div>
              </div>

              {product.manufacturingProcess && (
                <div className="product-content-block">
                  <h2>How We Manufacture Acrylic Transparent Sheets</h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "16px" }}>
                    {product.manufacturingProcess.map((step, idx) => (
                      <div key={idx} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                        <div
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            backgroundColor: "var(--primary)",
                            color: "#FFFFFF",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "13px",
                            fontWeight: 700,
                            flexShrink: 0,
                            marginTop: "2px",
                          }}
                        >
                          {idx + 1}
                        </div>
                        <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "15px", lineHeight: 1.6 }}>
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p style={{ marginTop: "18px", color: "var(--text-muted)", fontSize: "15px", lineHeight: 1.6 }}>
                    For downstream fabrication, our transparent acrylic sheets support high-speed CNC routing, CO2 laser cutting, diamond edge beveling, and flame polishing to produce glass-smooth, optically clear perimeter edges. All sheets are protected on both faces with thermoformable kraft paper or peelable PE film to prevent surface scuffs during cutting, transport, and assembly.
                  </p>
                </div>
              )}

              <div className="product-content-block">
                <h2>Key Features &amp; Optical Properties</h2>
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
                <h2>Technical Specifications &amp; Lab Test Standards</h2>
                <div className="table-responsive">
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Technical Parameter</th>
                        <th>Tested Value / Range</th>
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
                <h2>Recommended Commercial &amp; Industrial Applications</h2>
                <p>
                  From high-end retail display vitrines and museum display cases to safety machine enclosures and corporate partitions, our clear acrylic sheets deliver dependable durability. See examples in our{" "}
                  <Link href="/our-work" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    fabrication portfolio
                  </Link>
                  , learn about our bulk supplies to{" "}
                  <Link href="/our-clients" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    commercial partners
                  </Link>
                  , or read our detailed guide on{" "}
                  <Link href="/blogs/how-acrylic-sheets-are-becoming-a-preferred-alternative-to-glass-in-modern-applications" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    why acrylic sheets are the preferred glass alternative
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
                productTitle="Acrylic Transparent Sheets"
                categorySlug="acrylic-transparent-sheet"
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
