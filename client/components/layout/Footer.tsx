const Footer = () => {
  return (
    <footer className="bg-surface border-t border-white/5 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              NextFutura
            </h2>
            <p className="text-gray-400 mt-2 text-sm">
              The future of shopping is here.
            </p>
          </div>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-gray-600 border-t border-white/5 pt-8">
          &copy; {new Date().getFullYear()} NextFutura. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
