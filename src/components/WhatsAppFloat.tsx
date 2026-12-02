import { Icon } from "@/components/Icons";
import { whatsappUrl } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href={whatsappUrl("Hello ZarVera, I’m interested in custom-labelled 500 ml bottled water. Could you share the details?")} target="_blank" rel="noreferrer" aria-label="Chat with ZarVera on WhatsApp">
      <Icon name="whatsapp" size={25} />
      <span>Chat with us</span>
    </a>
  );
}
