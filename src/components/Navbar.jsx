import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Education', href: '#education' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="navbar-fixed"
                style={{
                    padding: scrolled ? '1rem 0' : '1.5rem 0',
                    background: scrolled ? 'rgba(10, 10, 10, 0.9)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(10px)' : 'none',
                    borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
                }}
            >
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <a href="#home" className="logo" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-color)' }}>
                        Sachin<span style={{ color: 'var(--primary-color)' }}>.</span>
                    </a>

                    {/* Desktop Menu */}
                    <ul className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
                        <div className="hidden md:flex" style={{ display: 'none' }}> {/* Handled via CSS media query usually, but inline here for clarity */}
                            {/* This approach needs CSS media queries or React logic. I'll use window width or simpler CSS classes if Tailwind was fully active, but I'm using vanilla CSS mostly. */}
                            {/* Let's strictly use inline styles responsive logic or a CSS class. I'll use a CSS class in index.css for desktop/mobile toggle */}
                        </div>
                        {/* Reverting to standard inline styles with media query helper classes I will add to index.css */}
                        <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                            {navLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        style={{
                                            color: 'var(--text-color)',
                                            fontSize: '0.9rem',
                                            fontWeight: 500,
                                            opacity: 0.8,
                                            transition: 'opacity 0.3s'
                                        }}
                                        onMouseOver={(e) => e.target.style.opacity = '1'}
                                        onMouseOut={(e) => e.target.style.opacity = '0.8'}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                            <a href="#contact" className="btn" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
                                Let's Talk
                            </a>
                        </div>
                    </ul>

                    {/* Mobile Toggle */}
                    <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ fontSize: '1.5rem', cursor: 'pointer', zIndex: 60 }}>
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            width: '100%',
                            height: '100vh',
                            background: '#0a0a0a',
                            zIndex: 40,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '2rem'
                        }}
                    >
                        {navLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-color)' }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
