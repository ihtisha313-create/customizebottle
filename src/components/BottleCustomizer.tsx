"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import WaterBottleVisual from "@/components/WaterBottleVisual";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappUrl } from "@/lib/site";

const colours = [
  { name: "Sky blue", value: "#0284C7" },
  { name: "Deep ocean", value: "#082442" },
  { name: "Pure white", value: "#FFFFFF" },
  { name: "Forest green", value: "#166534" },
  { name: "Champagne", value: "#D8B87D" },
  { name: "Charcoal", value: "#22272E" },
];

export default function BottleCustomizer() {
  const [brand, setBrand] = useState("");
  const [colour, setColour] = useState(colours[0].value);
  const [logo, setLogo] = useState<File | null>(null);
  const [logoSrc, setLogoSrc] = useState("");
  const [quantity, setQuantity] = useState(String(siteConfig.minimumOrder));
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const selection = colours.find((item) => item.value === colour) || colours[0];

  useEffect(() => {
    if (!logo) { setLogoSrc(""); return; }
    const url = URL.createObjectURL(logo);
    setLogoSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [logo]);

  function chooseLogo(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setLogo(null);
      setError("Choose a PNG, JPG or WebP image up to 5 MB.");
      event.target.value = "";
      return;
    }
    setError("");
    setLogo(file);
  }

  function reset() {
    setBrand(""); setColour(colours[0].value); setLogo(null); setQuantity(String(siteConfig.minimumOrder)); setCity(""); setError("");
    if (fileInput.current) fileInput.current.value = "";
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const count = Number(quantity);
    if (!brand.trim() || !city.trim() || !Number.isSafeInteger(count) || count < siteConfig.minimumOrder || count > 1000000) {
      setError("Enter your brand name, delivery city and at least 500 bottles.");
      return;
    }
    setError("");
    const message = [
      "Hello ZarVera, I would like a quotation for my custom-labelled bottles.",
      "",
      "Brand: " + brand.trim(),
      "Label colour: " + selection.name + " (" + colour + ")",
      "Bottle size: 500 ml",
      "Quantity: " + count + " bottles",
      "Delivery city: " + city.trim(),
      logo ? "I have a logo to attach separately in WhatsApp." : "I would like to discuss the logo and artwork.",
      "Please confirm the final design, pricing and delivery arrangements."
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="section zv-studio-section" id="customize" aria-labelledby="zv-studio-title">
      <div className="container">
        <div className="section-heading centered"><span className="eyebrow">THE LABEL STUDIO</span><h2 id="zv-studio-title">Your bottle. <em>Your identity.</em></h2><p>Try your business name, logo and label colour before requesting a quotation.</p></div>
        <div className="zv-studio">
          <div className="zv-studio-visual">
            <div className="zv-studio-preview-heading"><span>LIVE DESIGN PREVIEW</span><span>500 ml</span></div>
            <WaterBottleVisual label={brand.trim() || "YOUR BRAND"} caption="" labelColour={colour} logoSrc={logoSrc} custom />
            <p>Illustrative preview only. Final artwork and specifications require approval.</p>
          </div>
          <form className="zv-studio-controls" onSubmit={submit}>
            <div className="zv-studio-control-heading"><h3>Create your label</h3><button type="button" className="zv-reset" onClick={reset}>Reset</button></div>
            <label className="form-field"><span>Business or brand name *</span><input value={brand} onChange={e => setBrand(e.target.value)} maxLength={24} autoComplete="organization" placeholder="Your business name" required /></label>
            <fieldset className="zv-colour-field"><legend>Label colour</legend><div className="zv-swatches">{colours.map(item => <button key={item.value} type="button" className="zv-swatch" style={{ "--swatch": item.value } as React.CSSProperties} aria-label={item.name} title={item.name} aria-pressed={colour === item.value} onClick={() => setColour(item.value)} />)}</div><small>{selection.name}</small></fieldset>
            <div className="form-field"><label htmlFor="zv-logo">Your logo (optional)</label><input id="zv-logo" ref={fileInput} className="zv-logo-input" type="file" accept="image/png,image/jpeg,image/webp" onChange={chooseLogo}/><small>PNG, JPG or WebP · up to 5 MB. Your image stays in your browser.</small>{logo && <button className="zv-reset" type="button" onClick={() => { setLogo(null); if (fileInput.current) fileInput.current.value = ""; }}>Remove logo</button>}</div>
            <div className="zv-studio-order"><label className="form-field"><span>Quantity *</span><input type="number" min={siteConfig.minimumOrder} max="1000000" step="1" required value={quantity} onChange={e => setQuantity(e.target.value)} /></label><label className="form-field"><span>Delivery city *</span><input value={city} onChange={e => setCity(e.target.value)} maxLength={100} autoComplete="address-level2" placeholder="e.g. Peshawar" required /></label></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-primary" type="submit"><Icon name="whatsapp" size={19}/> Request a quote on WhatsApp <Icon name="arrow" size={16}/></button>
            <p className="zv-studio-note">Review and send your inquiry in WhatsApp. Attach your logo there separately if you wish.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
