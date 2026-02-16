import { Link } from "react-router-dom";

const footerLinks = {
  Platform: [
    { label: "Features", path: "/platform" },
    { label: "Solutions", path: "/solutions" },
    { label: "Locations", path: "/locations" },
    { label: "Industries", path: "/industries" },
  ],
  Resources: [
    { label: "Blog", path: "/blog" },
    { label: "Case Studies", path: "/case-studies" },
    { label: "Resources", path: "/resources" },
    { label: "About", path: "/about" },
  ],
  Company: [
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
    { label: "Careers", path: "/about" },
    { label: "Partners", path: "/about" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 relative overflow-hidden border-t border-white/5">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:40px_40px]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]" />

      <div className="container-main py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <img
                src="/USDC_2ldpi.png"
                alt="USDataCenters.ai Logo"
                className="h-12 w-auto object-contain mb-2"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Intelligent data center infrastructure intelligence for the AI era.
              Discover, analyze, and scale your digital backbone with precision.
            </p>
            <div className="flex items-center gap-4">
              {/* Social placeholders could go here */}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">
                {category}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-slate-400 hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50 scale-0 group-hover:scale-100 transition-transform" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} USDataCenters.ai. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-slate-500">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link to="/cookies" className="hover:text-primary transition-colors">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
