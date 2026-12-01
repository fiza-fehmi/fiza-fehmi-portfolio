const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black/50 border-t border-white/5 py-6">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {currentYear} Fiza Fehmi. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Built with React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
