import Link from "next/link";
import { Icon } from "@/components/Icons";
import { whatsappUrl } from "@/lib/site";
import WaterBottleVisual from "@/components/WaterBottleVisual";
import HomeHeroBackground from "@/components/HomeHeroBackground";

export default function HomeHeroSlideshow() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <HomeHeroBackground />
      <div className="container home-hero-grid">
        <div className="home-hero-content">
          <h1 id="home-hero-title">Your Brand.<br /><em>On Every Bottle.</em></h1>
          <p>
            Custom-labelled 500 ml drinking water for hotels, restaurants, clinics,
            events and businesses. Share your logo and we’ll help create a bottle
            that feels like your brand.
          </p>
          <div className="home-hero-actions">
            <a className="button button-primary home-hero-quote" href={whatsappUrl("Hello ZarVera, I would like a quotation for custom-branded 500 ml bottled water.")} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={19}/> Get a quote</a>
            <Link className="home-hero-explore" href="/bottles">View bottle details <Icon name="arrow" size={15}/></Link>
          </div>
        </div>
        <div className="home-hero-visual" aria-label="ZarVera 500 ml custom-labelled bottled water">
          <WaterBottleVisual label="ZarVera" caption="" />
        </div>
      </div>
    </section>
  );
}
