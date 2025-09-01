import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 px-6 mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Newsletter Signup */}
          <div>
            <h2 className="text-2xl font-bold mb-4">BE THE FIRST TO KNOW</h2>
            <p className="text-gray-300 mb-6">Sign up for updates from mettä muse.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your e-mail..."
                className="flex-1 px-4 py-3 bg-white text-black placeholder-gray-500 rounded-none border-none outline-none"
              />
              <button className="px-8 py-3 border border-white text-white hover:bg-white hover:text-black transition-colors duration-300">
                SUBSCRIBE
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:pl-12">
            <h2 className="text-2xl font-bold mb-4">CONTACT US</h2>
            <p className="text-gray-300 mb-2">+44 221 133 5360</p>
            <p className="text-gray-300 mb-8">customercare@mettamuse.com</p>
            
            <h3 className="text-xl font-bold mb-4">CURRENCY</h3>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🇺🇸</span>
              <span>• USD</span>
            </div>
            <p className="text-sm text-gray-400">
              Transactions will be completed in Euros and a currency reference is available on hover.
            </p>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-700 mb-12" />

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Links */}
          <div>
            <h3 className="text-2xl font-bold mb-6">mettä muse</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Stories</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Artisans</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Boutiques</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">EU Compliances Docs</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Orders & Shipping</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Join/Login as a Seller</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Payment & Pricing</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Return & Refunds</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-6">FOLLOW US</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                <img src='https://res.cloudinary.com/dqkhdcwij/image/upload/v1756715889/WhatsApp_Image_2025-09-01_at_1.46.49_PM_zdl4lx.jpg' className=" rounded-full" alt='Instagram'/>
              </a>
              <a href="#" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                 <img src='https://res.cloudinary.com/dqkhdcwij/image/upload/v1756716830/download_vrlj7k.png' className=" rounded-full" alt='Facebook'/>
              </a>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="text-xl font-bold mb-6">mettä muse ACCEPTS</h3>
            <div className="grid grid-cols-3 gap-2">
              {/* Payment method placeholders - Replace with actual images */}
              <div className="w-16 h-10 bg-white rounded p-1">
  <img 
    src="https://res.cloudinary.com/dqkhdcwij/image/upload/v1756711337/WhatsApp_Image_2025-09-01_at_12.51.47_PM_uzoqic.jpg" 
    alt="Google Pay" 
    className="w-full h-full object-contain"
  />
</div>
              <div className="w-16 h-10 bg-white rounded p-1">
  <img 
    src="https://res.cloudinary.com/dqkhdcwij/image/upload/v1756711716/WhatsApp_Image_2025-09-01_at_12.58.16_PM_kloezz.jpg" 
    alt="Matercard" 
    className="w-full h-full object-contain"
  />
</div>
              <div className="w-16 h-10 bg-white rounded p-1">
  <img 
    src="https://res.cloudinary.com/dqkhdcwij/image/upload/v1756711843/WhatsApp_Image_2025-09-01_at_1.00.25_PM_z8eqfv.jpg" 
    alt="PayPal" 
    className="w-full h-full object-contain"
  />
</div>
              <div className="w-16 h-10 bg-white rounded p-1">
  <img 
    src="https://res.cloudinary.com/dqkhdcwij/image/upload/v1756711990/WhatsApp_Image_2025-09-01_at_1.02.54_PM_fehiz5.jpg" 
    alt="Amex" 
    className="w-full h-full object-contain"
  />
</div>
              <div className="w-16 h-10 bg-white rounded p-1">
  <img 
    src="https://res.cloudinary.com/dqkhdcwij/image/upload/v1756712082/WhatsApp_Image_2025-09-01_at_1.04.17_PM_zfadfz.jpg" 
    alt="I Pay" 
    className="w-full h-full object-contain"
  />
</div>
              <div className="w-16 h-10 bg-white rounded p-1">
  <img 
    src="https://res.cloudinary.com/dqkhdcwij/image/upload/v1756712238/WhatsApp_Image_2025-09-01_at_1.06.56_PM_rk9dq2.jpg" 
    alt="Google Pay" 
    className="w-full h-full object-contain"
  />
</div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-12 pt-8 border-t border-gray-700">
          <p className="text-gray-400">Copyright © 2023 mettamuse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;