import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CheckCircle2, ArrowRight, Layers, ShieldCheck, Sparkles } from "lucide-react";
import BreadcrumbBanner from "@/components/BreadcrumbBanner";
import ProductSidebar from "@/components/ProductSidebar";
import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import ProductFaqAccordion from "@/components/ProductFaqAccordion";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { PRODUCTS_SEO, generateProductSchema } from "@/data/seoData";

const seo = PRODUCTS_SEO["acrylic-sheets"];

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
        alt: "Acrylic Sheets Manufacturer in India - Mahadev Plastic",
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

export default function AcrylicSheetsPage() {
  const mainProduct = getProductBySlug("acrylic-sheets") || PRODUCTS[0];
  const schema = generateProductSchema("acrylic-sheets");

  return (
    <>
      {schema && <JsonLd schema={schema} />}
      <BreadcrumbBanner
        title="Acrylic Sheets"
        items={[{ label: "Products", href: "/acrylic-sheets" }, { label: "Acrylic Sheets" }]}
      />

      <section className="section-padding">
        <div className="container">
          <div className="product-details-grid">
            {/* Left Sidebar */}
            <ProductSidebar currentSlug="acrylic-sheets" />

            {/* Right Main Content */}
            <div className="product-main-content">
              <div>
                <span className="section-subtitle">Factory Direct Polymer Extrusion &amp; Cell Casting</span>
                <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "var(--primary)", marginBottom: "20px" }}>
                  Acrylic Sheets Manufacturer &amp; Wholesale Supplier in India
                </h1>

                <div style={{ marginBottom: "30px" }}>
                  <img
                    src="/images/Acrylic-Sheets.webp?v=2"
                    alt="Acrylic Sheets Manufacturer in India - 8x4 ft Virgin PMMA Range by Mahadev Plastic"
                    width={900}
                    height={500}
                    fetchPriority="high"
                    className="product-featured-img"
                  />
                </div>

                <div className="product-content-block">
                  <h2>Engineered for Industrial Performance &amp; Architectural Clarity</h2>
                  <p>
                    Mahadev Plastic is an established <strong>Acrylic Sheet Manufacturer in India</strong>, running dedicated cell-casting and extrusion lines at our facility in Achhad Industrial Estate, Talasari, Maharashtra (strategically positioned along the Maharashtra–Gujarat industrial corridor). We manufacture standard and custom-dimension polymethyl methacrylate (PMMA) sheets formulated exclusively with 100% virgin methyl methacrylate (MMA) monomer. This guarantees an optical transmission of up to 93%, long-term UV resistance without yellowing, and reliable mechanical stability for demanding outdoor and indoor fabrication.
                  </p>
                  <p>
                    Whether your project requires optical-grade clarity for{" "}
                    <Link href="/acrylic-transparent-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      clear architectural glazing
                    </Link>
                    , high molecular weight durability in{" "}
                    <Link href="/cast-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      cell cast acrylic panels
                    </Link>
                    , glare-free luminaire diffusers in{" "}
                    <Link href="/frosted-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      frosted matte sheets
                    </Link>
                    , ambient light-gathering displays in{" "}
                    <Link href="/fluorescent-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      fluorescent neon acrylic
                    </Link>
                    , or luxury pearlescent accents in{" "}
                    <Link href="/mop-acrylic-sheet" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                      Mother of Pearl (MOP) sheets
                    </Link>
                    , we support sign makers, interior fit-out contractors, and industrial OEMs across India with factory-direct wholesale supplies.
                  </p>
                  <p>
                    Our factory produces acrylic sheets in standard 8ft × 4ft (2440 × 1220 mm), 6ft × 4ft (1830 × 1220 mm), and 2000 × 3000 mm formats, with thicknesses spanning 1.5 mm to 25 mm. Lightweight gauges (1.5 mm to 3 mm) serve photo frames, poster covers, and illuminated sign faceplates. Medium structural gauges (4 mm to 8 mm) provide rigidity for retail showcases, sneeze guards, and interior partitions. Heavy industrial gauges (10 mm to 25 mm) deliver structural impact strength for acoustic sound barriers, aquarium panels, and cleanroom machine guards.
                  </p>
                </div>
              </div>

              {/* Sub-product Category Showcase Cards with crawlable links */}
              <div className="product-content-block">
                <h2>Our Specialized Acrylic Sheet Product Portfolio</h2>
                <p>
                  Explore each specialized sheet grade below to inspect technical datasheets, thickness charts, and fabrication guidelines:
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
                    gap: "24px",
                    marginTop: "20px",
                  }}
                >
                  {PRODUCTS.filter((p) => p.slug !== "acrylic-sheets").map((prod) => (
                    <div
                      key={prod.id}
                      style={{
                        backgroundColor: "#FFFFFF",
                        border: "1px solid var(--border-light)",
                        borderRadius: "var(--radius-md)",
                        overflow: "hidden",
                        boxShadow: "var(--shadow-sm)",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div style={{ height: "180px", overflow: "hidden" }}>
                        <img
                          src={prod.image}
                          alt={`${prod.title} Manufacturer in India - Mahadev Plastic`}
                          width={400}
                          height={180}
                          loading="lazy"
                          decoding="async"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </div>
                      <div style={{ padding: "20px", flexGrow: 1, display: "flex", flexDirection: "column" }}>
                        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "18px", fontWeight: 700, color: "var(--primary)", marginBottom: "8px" }}>
                          <Link href={`/${prod.slug}`}>{prod.title}</Link>
                        </h3>
                        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "16px", flexGrow: 1 }}>
                          {prod.shortDescription}
                        </p>
                        <Link href={`/${prod.slug}`} className="btn-outline" style={{ padding: "8px 16px", fontSize: "12px", width: "fit-content" }}>
                          <span>Explore {prod.title}</span>
                          <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Standard Dimensions & Weight Reference Table */}
              <div className="product-content-block">
                <h2>Standard 8×4 ft Sheet Thickness &amp; Approximate Weight Reference</h2>
                <p>
                  For workshop planning, freight estimation, and structural framing calculations, sheet weight is computed using PMMA density (1.19 g/cm³): Weight (kg) = Length (m) × Width (m) × Thickness (mm) × 1.19. Below is the standard reference for an 8×4 ft sheet (approx. 2.977 m²):
                </p>
                <div className="table-responsive" style={{ marginTop: "16px" }}>
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Gauge Thickness (mm)</th>
                        <th>Standard Sheet Size</th>
                        <th>Approx. Weight (kg / sheet)</th>
                        <th>Primary Workshop Application</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>2.0 mm (±0.2 mm)</td>
                        <td>8ft × 4ft (2440 × 1220 mm)</td>
                        <td>~7.1 kg</td>
                        <td>Photo frames, certificate covers, retail poster inserts</td>
                      </tr>
                      <tr>
                        <td>3.0 mm (±0.25 mm)</td>
                        <td>8ft × 4ft (2440 × 1220 mm)</td>
                        <td>~10.6 kg</td>
                        <td>LED lightboxes, laser-cut letters, sign faceplates</td>
                      </tr>
                      <tr>
                        <td>4.0 mm (±0.3 mm)</td>
                        <td>8ft × 4ft (2440 × 1220 mm)</td>
                        <td>~14.2 kg</td>
                        <td>Countertop POP displays, menu stands, interior panels</td>
                      </tr>
                      <tr>
                        <td>5.0 mm (±0.35 mm)</td>
                        <td>8ft × 4ft (2440 × 1220 mm)</td>
                        <td>~17.7 kg</td>
                        <td>Retail vitrines, office nameplates, podium shields</td>
                      </tr>
                      <tr>
                        <td>6.0 mm (±0.4 mm)</td>
                        <td>8ft × 4ft (2440 × 1220 mm)</td>
                        <td>~21.3 kg</td>
                        <td>Desk dividers, security sneeze screens, shelf dividers</td>
                      </tr>
                      <tr>
                        <td>8.0 mm (±0.5 mm)</td>
                        <td>8ft × 4ft (2440 × 1220 mm)</td>
                        <td>~28.3 kg</td>
                        <td>Architectural balustrade infills, luxury trophy blocks</td>
                      </tr>
                      <tr>
                        <td>10.0 mm (±0.6 mm)</td>
                        <td>8ft × 4ft (2440 × 1220 mm)</td>
                        <td>~35.4 kg</td>
                        <td>Structural partitions, display furniture, machine viewports</td>
                      </tr>
                      <tr>
                        <td>12.0 mm to 25.0 mm</td>
                        <td>8ft × 4ft / 2000 × 3000 mm</td>
                        <td>~42.5 kg to ~88.5 kg</td>
                        <td>Heavy acoustic barriers, cleanroom doors, blast screens</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Virgin MMA vs Recycled Quality Comparison */}
              <div className="product-content-block">
                <h2>100% Virgin MMA vs. Recycled Acrylic: Quality Checklist for Fabricators</h2>
                <p>
                  In the Indian market, low-cost acrylic sheets are frequently blended with recycled scrap polymer (reprocessed PMMA). While cheaper initially, recycled sheets cause severe workshop and field failures. Here is why Mahadev Plastic exclusively casts with 100% virgin methyl methacrylate:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px", marginTop: "16px" }}>
                  <div style={{ backgroundColor: "#F8FAFC", border: "1px solid var(--border-light)", borderRadius: "var(--radius-md)", padding: "20px" }}>
                    <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "16px", fontWeight: 700, color: "var(--primary)", marginBottom: "12px" }}>
                      Mahadev Plastic 100% Virgin Grade
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: "18px", color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.8 }}>
                      <li><strong>Optical Clarity:</strong> Up to 93% light transmittance with zero hazy undertone.</li>
                      <li><strong>Laser Cutting:</strong> Clean, flame-polished edge with odorless, sweet ester vapor.</li>
                      <li><strong>Weatherability:</strong> High UV stabilizer content guarantees 10+ years without yellowing.</li>
                      <li><strong>Solvent Cementing:</strong> Bonds seamlessly with methylene chloride without crazing cracks.</li>
                      <li><strong>Thermoforming:</strong> Wide heat window (150°C–175°C) without surface bubble formation.</li>
                    </ul>
                  </div>
                  <div style={{ backgroundColor: "#FFF8F8", border: "1px solid #FFE4E4", borderRadius: "var(--radius-md)", padding: "20px" }}>
                    <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "16px", fontWeight: 700, color: "#DC2626", marginBottom: "12px" }}>
                      Common Recycled / Off-Grade Sheets
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: "18px", color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.8 }}>
                      <li><strong>Optical Clarity:</strong> Grayish, yellowish, or bluish tint with visible particulate seeds.</li>
                      <li><strong>Laser Cutting:</strong> Heavy black soot, melted edge burrs, and pungent acrid smoke.</li>
                      <li><strong>Weatherability:</strong> Starts yellowing and embrittling within 6 to 12 months in the sun.</li>
                      <li><strong>Solvent Cementing:</strong> Immediate micro-fractures (crazing) along glued joints.</li>
                      <li><strong>Thermoforming:</strong> Blisters and turns brittle upon mild heating in ovens.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Fabrication & Machining Workshop Guidelines */}
              <div className="product-content-block">
                <h2>Workshop Fabrication Guidelines: Cutting, Drilling &amp; Edge Finishing</h2>
                <p>
                  Our acrylic sheets are engineered for easy processing across standard workshop equipment:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px", marginTop: "16px" }}>
                  <div style={{ padding: "16px", backgroundColor: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>CO2 Laser Cutting</h3>
                    <p style={{ margin: 0, fontSize: "13.5px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Use 80W–150W CO2 laser tubes with low air assist for cast acrylic to yield flame-polished, mirror-smooth perimeter edges without secondary buffing.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>CNC Routing &amp; Milling</h3>
                    <p style={{ margin: 0, fontSize: "13.5px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Employ single-flute solid carbide upward-spiral O-flute bits. Maintain spindle speeds between 18,000–22,000 RPM with steady feed rates to clear chips without chip re-welding.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>Drilling &amp; Hole Making</h3>
                    <p style={{ margin: 0, fontSize: "13.5px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      Use acrylic-specific drill bits with a 60° to 90° included point angle and zero or negative rake angle to prevent bottom-breakout chipping. Always back the sheet with hardwood.
                    </p>
                  </div>
                  <div style={{ padding: "16px", backgroundColor: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
                    <h3 style={{ margin: "0 0 8px 0", fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>Flame &amp; Diamond Polishing</h3>
                    <p style={{ margin: 0, fontSize: "13.5px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      For saw-cut edges, scrape flat with a cabinet scraper or sand with 400–1200 grit wet sandpaper, followed by a swift pass of an oxy-hydrogen flame or high-speed muslin buffing wheel.
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Features & Advantages */}
              <div className="product-content-block">
                <h2>Key Features &amp; Performance Benefits</h2>
                <div className="about-features-list" style={{ marginTop: "16px" }}>
                  {mainProduct.features.map((feat, idx) => (
                    <div key={idx} className="about-feature-item">
                      <span className="about-feature-icon">
                        <CheckCircle2 size={16} />
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specifications Table */}
              <div className="product-content-block">
                <h2>Technical Specifications &amp; Quality Parameters</h2>
                <div className="table-responsive">
                  <table className="specs-table">
                    <thead>
                      <tr>
                        <th>Property / Parameter</th>
                        <th>Specification Standard</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mainProduct.specifications.map((spec, idx) => (
                        <tr key={idx}>
                          <td>{spec.label}</td>
                          <td>{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Applications */}
              <div className="product-content-block">
                <h2>Industry Applications &amp; Commercial Uses</h2>
                <p>
                  Our acrylic sheets are supplied across India for leading commercial applications. Review our real-world case studies in our{" "}
                  <Link href="/our-work" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    fabrication project showcase
                  </Link>
                  , explore our{" "}
                  <Link href="/our-clients" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    client partner sectors
                  </Link>
                  , or read our engineering guides on{" "}
                  <Link href="/blogs/choosing-the-right-acrylic-sheet-thickness-for-different-industrial-and-commercial-uses" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    acrylic sheet thickness selection
                  </Link>{" "}
                  and{" "}
                  <Link href="/blogs/acrylic-sheet-manufacturing-process-from-raw-material-to-finished-sheet-quality" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                    cell-cast PMMA manufacturing
                  </Link>
                  . From precision CNC routing and CO2 laser cutting to thermal line bending and vacuum forming, our acrylic sheets ensure smooth edge finishes with zero crazing. Every production batch undergoes strict thickness tolerance verification, optical transmittance testing, and surface scratch inspection before shipment in protective export packaging.
                </p>
                <div className="app-cards-grid" style={{ marginTop: "16px" }}>
                  {mainProduct.applications.map((app, idx) => (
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
                productTitle="Acrylic Sheets"
                categorySlug="acrylic-sheets"
              />

              {/* Product Inquiry Form */}
              <div style={{ marginTop: "36px" }}>
                <InquiryForm initialProduct="Acrylic Sheets" theme="light" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
