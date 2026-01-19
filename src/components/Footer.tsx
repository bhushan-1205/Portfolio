const Footer = () => {
  return (
    <footer className="bg-foreground/5 border-t border-border py-8">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Bhushan Patil. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Built with passion for technology and innovation
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
