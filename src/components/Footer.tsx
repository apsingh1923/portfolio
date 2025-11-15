const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} Ashish Singh Patel. Built with React & Vite.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
