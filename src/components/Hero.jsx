import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin } from 'react-icons/fa';

const Hero = () => {
    return (
        <section
            id="home"
            className="section"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                paddingTop: '0'
            }}
        >
            {/* Abstract Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                left: '-10%',
                width: '50vw',
                height: '50vw',
                background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)',
                filter: 'blur(100px)',
                opacity: 0.5,
                zIndex: 0
            }}></div>

            <div style={{
                position: 'absolute',
                bottom: '-10%',
                right: '-10%',
                width: '40vw',
                height: '40vw',
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
                filter: 'blur(80px)',
                opacity: 0.5,
                zIndex: 0
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        display: 'block',
                        fontSize: '1.2rem',
                        color: 'var(--primary-color)',
                        fontWeight: 600,
                        letterSpacing: '2px',
                        marginBottom: '1rem',
                        textTransform: 'uppercase'
                    }}
                >
                    Developer & Tech Enthusiast
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-gradient"
                    style={{
                        fontSize: 'clamp(3rem, 8vw, 6rem)',
                        fontWeight: 800,
                        lineHeight: 1.1,
                        marginBottom: '1.5rem'
                    }}
                >
                    Sachin Sibichan
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    style={{
                        fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                        color: 'var(--text-secondary)',
                        maxWidth: '800px',
                        margin: '0 auto 2rem auto'
                    }}
                >
                    Working as a software developer with 3+ years of experience, currently building scalable solutions at PanApps Inc. Specializing in modern web development with Vue, React, and Node.js.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    style={{ marginBottom: '3rem' }}
                >
                    <span style={{
                        padding: '0.5rem 1.5rem',
                        background: 'rgba(0, 220, 130, 0.1)',
                        border: '1px solid var(--primary-color)',
                        borderRadius: '30px',
                        color: 'var(--primary-color)',
                        fontWeight: 600
                    }}>
                        3+ Years of Experience
                    </span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}
                >
                    <a href="https://www.linkedin.com/in/sachin-s-6733baa3/" target="_blank" rel="noopener noreferrer" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaLinkedin /> LinkedIn
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
