import { useState } from 'react';

export const VolunteerForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'support',
        availability: '',
        motivation: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log('Form Submitted:', formData);
        setStatus('success');
    };

    if (status === 'success') {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ width: '80px', height: '80px', background: 'var(--secondary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                    <span style={{ fontSize: '40px' }}>🎉</span>
                </div>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Welcome to the Team!</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    Thank you for volunteering, <strong>{formData.name}</strong>. We've sent a confirmation email to <strong>{formData.email}</strong>.
                </p>
                <button className="btn btn-outline" onClick={() => { setStatus('idle'); setFormData({ name: '', email: '', role: 'support', availability: '', motivation: '' }); }}>
                    Register Another Person
                </button>
            </div>
        );
    }

    return (
        <section id="volunteer" style={{ padding: '4rem 0' }}>
            <div className="container">
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Join Our Mission</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Make a difference in your community by dedicating your time/skills.</p>
                    </div>

                    <div className="card">
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Jane Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="input-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="jane@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="input-group">
                                    <label>Role Interest</label>
                                    <select
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    >
                                        <option value="support">General Support</option>
                                        <option value="medical">Medical Professional</option>
                                        <option value="driver">Driver</option>
                                        <option value="coordinator">Coordinator</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Availability</label>
                                    <select
                                        value={formData.availability}
                                        onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                                    >
                                        <option value="">Select...</option>
                                        <option value="weekdays">Weekdays</option>
                                        <option value="weekends">Weekends</option>
                                        <option value="flexible">Flexible</option>
                                    </select>
                                </div>
                            </div>

                            <div className="input-group">
                                <label>Why do you want to join?</label>
                                <textarea
                                    rows="3"
                                    placeholder="Tell us a bit about yourself..."
                                    value={formData.motivation}
                                    onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                style={{ width: '100%' }}
                                disabled={status === 'submitting'}
                            >
                                {status === 'submitting' ? 'Submitting...' : 'Submit Application'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
