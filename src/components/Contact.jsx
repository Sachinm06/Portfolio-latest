import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp, FaPhone } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="section">
            <div className="container" style={{ textAlign: 'center' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="title text-gradient"
                >
                    Get In Touch
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ maxWidth: '600px', margin: '0 auto 3rem auto', color: 'var(--text-secondary)', fontSize: '1.2rem' }}
                >
                    I'm currently looking for new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '4rem', flexWrap: 'wrap' }}
                >
                    <a href="mailto:sachinm06@aol.com" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaEnvelope /> Let's Connect
                    </a>
                    <a href="https://wa.me/919747176586" target="_blank" rel="noopener noreferrer" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaWhatsapp style={{ fontSize: '1.5rem' }} /> WhatsApp
                    </a>
                    <a href="tel:+918655097459" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaPhone /> +91 8655097459
                    </a>
                </motion.div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                    <a href="https://www.linkedin.com/in/sachin-s-6733baa3/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '2rem', color: '#fff' }}>
                        <FaLinkedin />
                    </a>
                    <a href="https://github.com/Sachinm06" target="_blank" rel="noopener noreferrer" style={{ fontSize: '2rem', color: '#fff' }}>
                        <FaGithub />
                    </a>
                </div>

                <footer style={{ marginTop: '5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <p>© {new Date().getFullYear()} Sachin Sibichan. All rights reserved.</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
