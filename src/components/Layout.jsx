import { useState } from 'react';
import { Menu, X, Heart, MessageCircle, UserPlus, Info } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar" style={{ background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #E2E8F0', position: 'sticky', top: 0, zIndex: 1000, padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
          <Heart fill="var(--primary)" size={32} />
          CareConnect
        </div>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{ display: 'none', gap: '2rem', alignItems: 'center' }} >
             {/* Using style media query simulated via JS or CSS file better, but inline for now we use a simple hidden class approach or just assume desktop for preview */}
             {/* We'll use a className for responsiveness defined later or simple inline for now */}
          <a href="#home" style={{ fontWeight: 500 }}>Home</a>
          <a href="#volunteer" style={{ fontWeight: 500 }}>Volunteer</a>
          <a href="#about" style={{ fontWeight: 500 }}>About Us</a>
          <button className="btn btn-primary" onClick={() => document.getElementById('volunteer').scrollIntoView({ behavior: 'smooth' })}>
            Get Involved
          </button>
        </div>
         <style>{`
          @media (min-width: 768px) {
            .desktop-menu { display: flex !important; }
            .mobile-toggle { display: none !important; }
          }
        `}</style>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', color: 'var(--text-main)' }}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{ padding: '1rem', background: 'white', borderBottom: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#volunteer" onClick={() => setIsOpen(false)}>Volunteer</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About Us</a>
        </div>
      )}
    </nav>
  );
};

export const Hero = () => (
  <section id="home" style={{ padding: '4rem 0', textAlign: 'center', background: 'linear-gradient(to bottom, var(--secondary-light), transparent)' }}>
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'white', borderRadius: '50px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
          ✨ Transforming Healthcare Support
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          Compassionate Care, <br />
          <span style={{ color: 'var(--primary)' }}>Powered by Community</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          Join our network of volunteers providing essential support to patients in need. Experience the future of triaging with our AI-powered assistant.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <button className="btn btn-primary" onClick={() => document.getElementById('volunteer').scrollIntoView({ behavior: 'smooth' })}>
            Become a Volunteer
          </button>
          <button className="btn btn-outline">
            Learn More
          </button>
        </div>
      </div>
      
      {/* Visual Abstract Decoration */}
      <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <div className="card" style={{ flex: '1 1 300px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <UserPlus size={40} color="var(--primary)" />
             <div style={{textAlign: 'left'}}>
                 <h3 style={{fontWeight: 700}}>Join Us</h3>
                 <p style={{color: 'var(--text-muted)'}}>Sign up to help others.</p>
             </div>
          </div>
          <div className="card" style={{ flex: '1 1 300px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <MessageCircle size={40} color="var(--accent-blue)" />
             <div style={{textAlign: 'left'}}>
                 <h3 style={{fontWeight: 700}}>Eva AI</h3>
                 <p style={{color: 'var(--text-muted)'}}>Instant triage support.</p>
             </div>
          </div>
      </div>
    </div>
  </section>
);
