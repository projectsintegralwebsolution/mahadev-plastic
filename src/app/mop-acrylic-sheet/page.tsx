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

const seo = PRODUCTS_SEO["mop-acrylic-sheet"];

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
        alt: "MOP Acrylic Sheet Manufacturer in India - Mahadev Plastic",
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

export default function MOPAcrylicSheetPage() {
  const product = getProductBySlug("mop-acrylic-sheet")!;
  const schema = generateProductSchema("mop-acrylic-sheet");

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
                <span className="section-subtitle">Exotic Pearlescent Swirls &amp; Marble Luster</span>
                <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "var(--primary)", marginBottom: "20px" }}>
                  MOP Acrylic Sheet Manufacturer in India
                </h1>

                <div style={{ marginBottom: "30px" }}>
                  <img
                    src={product.image}
                    alt="MOP Acrylic Sheet Manufacturer in India - Mother of Pearl Decorative PMMA by Mahadev Plastic"
                    width={900}
                    height={500}
                    fetchPriority="high"
                    className="product-featured-img"
                  />
                </div>

                <div className="product-content-block">
                  <h2>Mother of Pearl Decorative PMMA Sheets for Luxury Mandir &amp; Furniture Cladding</h2>
                  <p>
                    Mahadev Plastic is an established <strong>MOP Acrylic Sheet Manufacturer in India</strong>, casting exotic Mother of Pearl decorative acrylic slabs that reproduce the opulent iridescent sheen, pearlescent swirls, and multidimensional depth of natural seashells.
                  </p>
                  <p>
                    Engineered from premium cell-cast PMMA infused with natural mica crystals and non-fading mineral pigments, our MOP sheets are 100% waterproof, termite-proof, and stain-resistant. They offer a lightweight, easy-to-install alternative to heavy marble slabs or delicate shell inlays for temple (mandir) sanctuaries, luxury kitchen shutters, and hotel lobby feature walls. For structural industrial requirements, explore our{" "}
                    <Link href="/cast-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      cell cast acrylic sheets
                    </Link>
                    , or browse our{" "}
                    <Link href="/acrylic-transparent-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      clear transparent acrylic sheets
                    </Link>{" "}
                    for showcase covers.
                  </p>
                </div>
              </div>

              {/* Natural Shell Inlay vs Mahadev MOP Acrylic Comparison Table */}
              <div className="product-content-block">
                <h2>Natural Shell Tile Inlay vs. Mahadev MOP Acrylic Slabs</h2>
                <p>
                  For temple artisans, luxury carpenters, and modular furniture manufacturers, MOP acrylic delivers authentic pearlescent aesthetics without the fragilities of natural shell mosaics:
                </p>
                <div className="table-responsive" style={{ marginTop: "16px" }}>
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Selection Criteria</th>
                        <th>Natural Mother of Pearl (Shell Tile)</th>
                        <th>Mahadev MOP Acrylic Slabs</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Seamless Format Size</td>
                        <td>Limited to small 25×25 mm or 50×50 mm tesserae tiles</td>
                        <td>Full monolithic 8ft × 4ft (2440 × 1220 mm) seamless panels</td>
                      </tr>
                      <tr>
                        <td>Moisture &amp; Water Resistance</td>
                        <td>Grout lines absorb moisture; tiles loosen over time</td>
                        <td>100% waterproof and non-porous; zero mold or rot</td>
                      </tr>
                      <tr>
                        <td>Termite &amp; Borer Immunity</td>
                        <td>Depends on backing timber substrate</td>
                        <td>100% synthetic polymer; completely termite-proof</td>
                      </tr>
                      <tr>
                        <td>Cutting &amp; Workshop Processing</td>
                        <td>Brittle; chips and cracks easily under standard blades</td>
                        <td>Cuts smoothly with carbide circular saws, CNC routers, lasers</td>
                      </tr>
                      <tr>
                        <td>Weight &amp; Substrate Load</td>
                        <td>Heavy bed required with tile adhesives</td>
                        <td>Lightweight (~1.19 g/cm³); mounts directly to plywood/WPC</td>
                      </tr>
                      <tr>
                        <td>Maintenance &amp; Cleaning</td>
                        <td>Acid-sensitive; stains from oils, puja kumkum, or water</td>
                        <td>Wipes clean with damp microfiber cloth; stain-resistant</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="product-content-block">
                <h2>Craftsmanship &amp; Fabrication Advantages</h2>
                <p>
                  Our MOP sheets can be cleanly cut with standard carbide saw blades, CNC routers, or laser cutters, and thermoformed into gentle curves without surface crazing or color fading. They provide seamless edge bonding and wipe-clean maintenance using mild soapy water.
                </p>
                <p>
                  For interior carpentry and architectural cladding, MOP decorative panels are typically mounted over calibrated plywood, WPC, or MDF substrates using neutral-cure silicone adhesives to avoid backing discoloration. Consecutive sheets from the same casting run feature harmonized pearlescent swirl flows, allowing contractors to create seamless, continuous vein patterns across extensive mandir temple backdrops, luxury kitchen cabinet shutters, and boutique reception backings. Available in 8ft × 4ft (2440 × 1220 mm) dimensions with thicknesses from 2.5 mm to 6.0 mm.
                </p>
              </div>

              {/* Carpentry & Installation Guidelines */}
              <div className="product-content-block">
                <h2>Contractor's Installation Manual: Mounting, Bonding &amp; Corner Mitering</h2>
                <p>
                  To achieve flawless, luxury architectural results with MOP pearlescent panels, carpentry contractors should observe these installation standards:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px", marginTop: "16px" }}>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Neutral-Cure Adhesive Only</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Mount sheets using transparent neutral-cure RTV silicone or specialized solvent-free contact adhesives. Avoid acidic silicone adhesives which release acetic acid and damage the pearl pigment backing.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>45° Edge Chamfering &amp; Miters</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      For mandir pillars, cabinet doors, and wall outside corners, miter sheet edges at 45° using a fine-tooth carbide blade (80–100 teeth) for continuous, wrap-around pearlescent grain alignment.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Thermal Expansion Clearance</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Allow a 1.5 mm to 2.0 mm expansion gap along perimeter edges when fitting panels into aluminum or wooden framing channels to accommodate natural ambient temperature changes.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "14.5px", fontWeight: 700, color: "var(--primary)" }}>Puja Room &amp; Mandir Care</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      The non-porous PMMA surface resists turmeric, kumkum, and oil stains. Simply wipe clean with a damp cotton cloth. Never use steel wool or harsh chemical scouring detergents.
                    </p>
                  </div>
                </div>
              </div>

              <div className="product-content-block">
                <h2>MOP Acrylic Shade Palette, Wholesale Supply &amp; Pan-India Dispatch</h2>
                <p>
                  Mahadev Plastic casts Mother of Pearl (MOP) acrylic sheets in sought-after architectural shades including Classic White Pearl, Gold Swirl MOP, Silver Pearl, Champagne Marble, and Deep Charcoal Pearlescent. Because every batch is cast in-house at our Talasari, Maharashtra plant, interior contractors and modular kitchen manufacturers receive matched grain continuity across bulk orders of 8ft × 4ft panels.
                </p>
                <p>
                  Explore how Indian architects combine pearlescent MOP slabs with satin diffusers in our guide to{" "}
                  <Link href="/blogs/acrylic-sheets-in-interior-design-creating-modern-spaces-with-lightweight-decorative-materials" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    acrylic sheets in modern interior design
                  </Link>
                  .
                </p>
              </div>

              <div className="product-content-block">
                <h2>Key Features &amp; Aesthetics</h2>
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
                <h2>Pattern Variations &amp; Technical Specifications</h2>
                <div className="table-responsive">
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Property Parameter</th>
                        <th>Specification Standard</th>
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
                <h2>Luxury Interior &amp; Temple Mandir Applications</h2>
                <p>
                  Specified by high-end interior designers and temple artisans across Gujarat, Maharashtra, Rajasthan, and nationwide for puja room backdrops, wardrobe shutter overlays, and vanity counters. Discover completed examples in our{" "}
                  <Link href="/our-work" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    project gallery
                  </Link>{" "}
                  or explore our{" "}
                  <Link href="/our-clients" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    architectural client network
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
                productTitle="MOP Acrylic Sheets"
                categorySlug="mop-acrylic-sheet"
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
