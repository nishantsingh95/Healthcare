import { Navbar, Hero } from './components/Layout';
import { VolunteerForm } from './components/VolunteerForm';
import { AIChatbot } from './components/AIChatbot';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <VolunteerForm />

      {/* Footer */}
      <footer style={{ background: 'white', borderTop: '1px solid #E2E8F0', padding: '2rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
        <div className="container">
          <p>© 2026 CareConnect NGO. All rights reserved.</p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Empowering communities through technology and care.</p>
        </div>
      </footer>

      <AIChatbot />
    </div>
  );
}

export default App;
