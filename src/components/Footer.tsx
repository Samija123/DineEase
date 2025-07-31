import  { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brown-900 text-beige-100 py-12 mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-amber-400">DineEase</h3>
            <p className="text-beige-200 mb-4">Experience exceptional dining with our premium restaurant experience.</p>
            <div className="flex gap-4">
              <Facebook className="w-6 h-6 text-beige-200 hover:text-amber-400 cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-beige-200 hover:text-amber-400 cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-beige-200 hover:text-amber-400 cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-400">Quick Links</h4>
            <ul className="space-y-2 text-beige-200">
              <li><a href="/menu" className="hover:text-amber-400 transition-colors">Menu</a></li>
              <li><a href="/about" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
              <li><a href="/reservations" className="hover:text-amber-400 transition-colors">Reservations</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-400">Contact Info</h4>
            <div className="space-y-2 text-beige-200">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@dineease.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>123 Restaurant St, City</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-400">Hours</h4>
            <div className="space-y-1 text-beige-200">
              <p>Mon - Thu: 11am - 10pm</p>
              <p>Fri - Sat: 11am - 11pm</p>
              <p>Sunday: 12pm - 9pm</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-brown-700 mt-8 pt-8 text-center text-beige-200">
          <p>&copy; 2024 DineEase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
 