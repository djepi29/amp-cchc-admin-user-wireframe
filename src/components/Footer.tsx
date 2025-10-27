export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">About AMP</h3>
            <p className="text-sm text-gray-600 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Browse Assets</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Submit Asset</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Community Guidelines</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Help Center</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Contact Us</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Report Issue</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Feedback</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">System Status</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Cookie Policy</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-black">Accessibility</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-600">
            © 2024 AMP CCHC Platform. All rights reserved. Built for community health and wellness.
          </p>
        </div>
      </div>
    </footer>
  );
}
