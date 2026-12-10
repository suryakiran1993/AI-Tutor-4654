import './Navbar.css'

const navigationLinks = [
  { label: 'Learn', href: '#learn' },
  { label: 'Learning paths', href: '#paths' },
]

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#learn" aria-label="AI Tutor home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M5 8.5c4.2-.8 7.8.2 11 2.8v14c-3.2-2.6-6.8-3.6-11-2.8v-14Z"
                fill="currentColor"
                opacity=".72"
              />
              <path
                d="M27 8.5c-4.2-.8-7.8.2-11 2.8v14c3.2-2.6 6.8-3.6 11-2.8v-14Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span>AI Tutor</span>
        </a>

        <div className="navbar-links">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <a className="navbar-cta" href="#paths">
          Start learning <span aria-hidden="true">-&gt;</span>
        </a>
      </nav>
    </header>
  )
}

export default Navbar
