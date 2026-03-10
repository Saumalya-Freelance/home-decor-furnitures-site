import { Instagram, Facebook, Youtube, Phone, Mail, MapPin } from "lucide-react";
// import IndianPattern from "@/components/shared/IndianPattern";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-20 px-6 md:px-12 relative overflow-hidden">
    <div className="absolute inset-0 opacity-5">
      {/* <IndianPattern variant="background" className="text-primary-foreground/20" /> */}
    </div>
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
      <div className="md:col-span-1">
        <h3 className="font-serif text-2xl mb-2">HOME DECOR</h3>
        <p className="text-xs font-indian text-accent mb-2 tracking-wider">A Unit of Indira Furniture</p>
        <p className="text-sm opacity-70 leading-relaxed mb-4">
          Trusted furniture design and interior decoration service based in Mouri Bazar, Andul, Howrah.
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-accent" />
            <span>Near UCO Bank, Howrah</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-accent" />
            <span>+91 9433706749</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={16} className="text-accent" />
            <span>EMI Available via Bajaj Finserv</span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-xs tracking-widest uppercase mb-4 opacity-50">Services</h4>
        <ul className="space-y-2 text-sm opacity-70">
          <li><a href="#" className="hover:opacity-100 transition-opacity">Custom Furniture</a></li>
          <li><a href="#" className="hover:opacity-100 transition-opacity">Space Planning</a></li>
          <li><a href="#" className="hover:opacity-100 transition-opacity">Interior Decoration</a></li>
          <li><a href="#" className="hover:opacity-100 transition-opacity">Complete Home Solutions</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs tracking-widest uppercase mb-4 opacity-50">Collections</h4>
        <ul className="space-y-2 text-sm opacity-70">
          <li><a href="#" className="hover:opacity-100 transition-opacity">Living Room</a></li>
          <li><a href="#" className="hover:opacity-100 transition-opacity">Bedroom</a></li>
          <li><a href="#" className="hover:opacity-100 transition-opacity">Dining</a></li>
          <li><a href="#" className="hover:opacity-100 transition-opacity">Office</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs tracking-widest uppercase mb-4 opacity-50">Connect With Us</h4>
        <div className="flex gap-4 mb-6">
          <a href="https://wa.me/919433706749" className="opacity-70 hover:opacity-100 transition-opacity" target="_blank" rel="noopener noreferrer"><Phone size={18} /></a>
          <a href="https://www.instagram.com/home_decor_furniture_andul/" className="opacity-70 hover:opacity-100 transition-opacity" target="_blank" rel="noopener noreferrer"><Instagram size={18} /></a>
          <a href="https://www.facebook.com/profile.php?id=61587108672225" className="opacity-70 hover:opacity-100 transition-opacity" target="_blank" rel="noopener noreferrer"><Facebook size={18} /></a>
          <a href="https://www.youtube.com/@HomeDecor-Andul" className="opacity-70 hover:opacity-100 transition-opacity" target="_blank" rel="noopener noreferrer"><Youtube size={18} /></a>
        </div>
        <p className="text-xs opacity-40 mb-2">© 2026 Home Decor - Indira Furniture. All rights reserved.</p>
        <p className="text-xs opacity-30">Certified Furniture Designers & Interior Decorators</p>
      </div>
    </div>
  </footer>
);

export default Footer;
