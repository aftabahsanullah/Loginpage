import React, { useState } from 'react';
import Swal from 'sweetalert2'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faFacebook, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';

const Loginpage = () => {
    let [email, setEmail] = useState('');
    let [password, setPassword] = useState('');

    function handleLogin(e) {
        e.preventDefault();
        Swal.fire({
            title: 'Welcome Back!',
            text: 'Redirecting to your dashboard...',
            icon: 'success',
            background: 'rgba(255, 255, 255, 0.9)',
            confirmButtonColor: '#6366f1',
        });
    }

    return (
        <div style={styles.container}>
            <div style={styles.circle1}></div>
            <div style={styles.circle2}></div>

            <style>
                {`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                .glass-card {
                    animation: float 4s ease-in-out infinite;
                    backdrop-filter: blur(15px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                }
                input:focus {
                    border-color: #818cf8 !important;
                    background: white !important;
                    box-shadow: 0 0 15px rgba(129, 140, 248, 0.4);
                }
                .social-btn:hover {
                    transform: scale(1.1);
                    transition: 0.3s;
                }
                `}
            </style>

            <div className="glass-card" style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Premium Login</h2>
                    <p style={styles.subtitle}>Secure access to your workspace</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <div style={styles.inputWrapper}>
                            <FontAwesomeIcon icon={faEnvelope} style={styles.fieldIcon} />
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                placeholder="name@domain.com"
                                style={styles.input}
                                required 
                            />
                        </div>
                    </div>
                    
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={styles.inputWrapper}>
                            <FontAwesomeIcon icon={faLock} style={styles.fieldIcon} />
                            <input 
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                placeholder="••••••••"
                                style={styles.input}
                                required 
                            />
                        </div>
                    </div>

                    <button type="submit" style={styles.submitBtn}>Sign In</button>
                </form>

                <div style={styles.divider}>
                    <span style={styles.dividerText}>QUICK CONNECT</span>
                </div>

                <div style={styles.socialContainer}>
                    <button type="button" className="social-btn" style={styles.socialBtnGoogle}><FontAwesomeIcon icon={faGoogle} /></button>
                    <button type="button" className="social-btn" style={styles.socialBtnFB}><FontAwesomeIcon icon={faFacebook} /></button>
                    <button type="button" className="social-btn" style={styles.socialBtnInsta}><FontAwesomeIcon icon={faInstagram} /></button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', width: '100vw', background: '#0f172a', fontFamily: "'Inter', sans-serif", position: 'relative', overflow: 'hidden', margin: 0, padding: 0 },
    circle1: { position: 'absolute', width: '300px', height: '300px', background: 'linear-gradient(#4f46e5, #818cf8)', borderRadius: '50%', top: '-50px', right: '-50px', opacity: '0.4', filter: 'blur(50px)' },
    circle2: { position: 'absolute', width: '250px', height: '250px', background: 'linear-gradient(#7c3aed, #c084fc)', borderRadius: '50%', bottom: '-50px', left: '-50px', opacity: '0.4', filter: 'blur(50px)' },
    card: { background: 'rgba(255, 255, 255, 0.1)', padding: '40px', borderRadius: '28px', width: '90%', maxWidth: '400px', zIndex: 10, color: '#fff' },
    header: { textAlign: 'center', marginBottom: '30px' },
    title: { fontSize: '28px', fontWeight: '800', margin: '0' },
    subtitle: { color: '#cbd5e1', fontSize: '14px' },
    inputGroup: { marginBottom: '20px' },
    label: { display: 'block', marginBottom: '8px', fontSize: '13px', color: '#e2e8f0' },
    inputWrapper: { position: 'relative', display: 'flex', alignItems: 'center' },
    fieldIcon: { position: 'absolute', left: '15px', color: '#94a3b8' },
    input: { width: '100%', padding: '12px 15px 12px 45px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: '12px', color: '#fff', outline: 'none', boxSizing: 'border-box' },
    submitBtn: { width: '100%', padding: '14px', background: '#6366f1', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' },
    divider: { margin: '25px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', position: 'relative' },
    dividerText: { position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: '#0f172a', padding: '0 10px', color: '#64748b', fontSize: '10px' },
    socialContainer: { display: 'flex', justifyContent: 'center', gap: '15px' },
    socialBtnGoogle: { width: '45px', height: '45px', borderRadius: '50%', border: 'none', background: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' },
    socialBtnFB: { width: '45px', height: '45px', borderRadius: '50%', border: 'none', background: '#1877F2', color: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' },
    socialBtnInsta: { width: '45px', height: '45px', borderRadius: '50%', border: 'none', background: 'linear-gradient(45deg, #f09433, #dc2743, #bc1888)', color: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }
};

export default Loginpage;