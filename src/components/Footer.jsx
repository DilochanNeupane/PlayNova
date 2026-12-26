const SOCIAL_LINKS = [
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'Twitter', href: '#', icon: 'twitter' },
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'YouTube', href: '#', icon: 'youtube' },
];

const SOCIAL_ICONS = {
  facebook: (
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  ),
  twitter: (
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  ),
  instagram: (
    <path d="M12 2.163c3.204 0 3.584.012 4.85.071 3.252.144 4.771 1.432 5.706 3.594C21.73 10.088 23 13.075 23 16.175c0 3.094-1.27 6.089-3.351 8.254-.97 1.024-2.49 2.312-5.696 3.604-1.266.059-1.65.073-4.853.073-3.204 0-3.584-.012-4.853-.073-3.207-1.292-4.726-2.58-5.702-3.604C1.27 22.266 0 19.27 0 16.175c0 3.101 1.27-6.087 3.351-8.254.96-1.024 2.48-2.313 5.696-3.604 1.264-.058 1.648-.073 4.853-.073 3.203 0 3.583.012 4.85.071zM12 6.88c-2.842 0-5.068.226-6.737.862-1.73.66-3.074 1.794-3.686 3.215-.38.924-.414 2.08-.414 3.315s.034 2.392.414 3.316c.612 1.42 1.956 2.554 3.686 3.213C6.932 20.774 9.158 21 12 21s5.068-.226 6.737-.862 1.73-.66 3.074-1.794 3.686-3.215.38-.924.414-2.08.414-3.315s-.034-2.392-.414-3.316c-.612-1.42-1.956-2.554-3.686-3.213C17.068 7.106 14.842 6.88 12 6.88zm0 13.738c-.217 0-.413-.01-.592-.028-.935-.092-1.475-.725-1.475-1.826 0-1.1.342-1.733 1.364-1.733.994 0 1.364.633 1.364 1.733 0 1.101-.54 1.734-1.364 1.734-.18.018-.375.028-.592.028zm6.373-8.6c-.265.495-.61.997-1.042 1.39-.75.708-1.762 1.083-2.848 1.083-1.085 0-2.098-.375-2.849-1.083-.432-.393-.777-.895-1.042-1.39-.175-.33-.32-.662-.32-1.062 0-.4.145-.732.32-1.062.265-.495.61-.997 1.042-1.39.75-.708 1.762-1.083 2.848-1.083 1.085 0 2.098.375 2.849 1.083.432.393.777.895 1.042 1.39.175.33.32.662.32 1.062 0 .4-.145.732-.32 1.062zm-.436-1.692c.66.23 1.168.757 1.38 1.434.207.64.213 1.253-.104 1.904-.737 1.49-2.604 2.117-4.123 1.33-.427-.22-.74-.56-.922-.957-.248-.542-.256-1.055-.091-1.626.23-.827.757-1.58 1.58-2.054.743-.427 1.678-.371 2.546-.048zm-6.147-.048c.868-.323 1.803-.379 2.546.048.823.474 1.35 1.227 1.58 2.054.165.571.157 1.084-.091 1.626-.182.397-.495.737-.922.957-1.519.787-3.386.16-4.123-1.33-.317-.651-.311-1.264-.104-1.904.212-.677.72-1.199 1.38-1.434z" />
  ),
  youtube: (
    <path d="M23.49 6.21a33 33 0 0 0-10.447-3.524C9.87 2.188 8.275 2.017 7.22 2.017c-2.445 0-4.397.22-6.183 1.328C.337 3.868 0 5.256 0 7.797c0 2.54.337 3.929 1.037 5.843 1.786 3.439 4.33 5.067 6.183 5.067 1.055 0 2.65-.171 4.72-1.029a33 33 0 0 0 10.447-3.524C22.58 14.376 24 13.102 24 11.226c0-1.876-1.42-3.15-2.51-5.016zM9.75 15.296V7.158l4.922 4.069z" />
  ),
};

function SocialIcon({ icon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {SOCIAL_ICONS[icon]}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer__container">
        <div className="footer__brand">
          <a href="/" className="footer__logo" aria-label="PLAYNOVA home">
            PLAY<span className="footer__logo-accent">NOVA</span>
          </a>
          <p className="footer__description">
            Browser gaming with a Himalayan soul. Discover and play thousands of free
            online games — no downloads required.
          </p>
          <div className="footer__social">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="footer__social-link"
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <div>
            <h3 className="footer__nav-heading">Platform</h3>
            <ul className="footer__nav-list">
              <li>
                <a href="/" className="footer__nav-link">
                  Home
                </a>
              </li>
              <li>
                <a href="/explore" className="footer__nav-link">
                  Explore
                </a>
              </li>
              <li>
                <a href="/explore" className="footer__nav-link">
                  Categories
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="footer__nav-heading">Company</h3>
            <ul className="footer__nav-list">
              <li>
                <a href="#" className="footer__nav-link">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="footer__nav-link">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="footer__nav-heading">Legal</h3>
            <ul className="footer__nav-list">
              <li>
                <a href="#" className="footer__nav-link">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="footer__nav-link">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          © {new Date().getFullYear()} PLAYNOVA. All rights reserved.
        </p>
        <nav className="footer__legal" aria-label="Legal links">
          <a href="#" className="footer__legal-link">Privacy Policy</a>
          <a href="#" className="footer__legal-link">Terms of Service</a>
          <a href="#" className="footer__legal-link">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
