import { navLinks, socialLinks } from "../data/portfolio";
import "./Footer.css";

const GitHubIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"></svg>
);

const LinkedInIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"></svg>
);

const TwitterIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"></svg>
);

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  twitter: TwitterIcon,
};

const Footer = () => {
  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-top-line" />
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <a
              className="footer-logo"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNav("#home");
              }}
            >
              <span className="logo-bracket">&lt;</span>
              <span className="logo-name">Asadbe</span>
              <span className="logo-bracket">/&gt;</span>
            </a>
            <p className="footer-tagline">
              Building the future of the web,
              <br />
              one component at a time.
            </p>
          </div>

          <nav className="footer-nav">
            <span className="footer-nav-title">Navigation</span>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-connect">
            <span className="footer-nav-title">Connect</span>
            <div className="footer-socials">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className="footer-social"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {Icon && <Icon />}
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} Asadbe Davronov.
          </p>
          <p className="footer-built">
            Built with <span className="neon-text">React</span> +{" "}
            <span className="neon-text">CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
