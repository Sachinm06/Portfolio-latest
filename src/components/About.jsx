import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="section" style={{ background: '#0f0f0f' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="title text-gradient"
                >
                    About Me
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gap: '4rem',
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        style={{ fontSize: '1.1rem', color: '#ccc' }}
                    >
                        <p style={{ marginBottom: '1.5rem' }}>
                            Hello! I'm <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Sachin Sibichan</span>, a dedicated developer with 3+ years of experience, presently working at <span style={{ color: '#fff' }}>PanApps Inc.</span> My journey in technology is driven by a passion for building scalable and efficient web applications.
                        </p>
                        <p style={{ marginBottom: '1.5rem' }}>
                            With a strong foundation in <span style={{ color: '#fff' }}>Vue.js, React, and Node.js</span>, I specialize in creating seamless user experiences and robust backend systems. I am constantly exploring new technologies and methodologies to stay ahead in the ever-evolving tech landscape.
                        </p>
                        <p>
                            I thrive in collaborative environments and enjoy translating complex requirements into clean, maintainable code. When I'm not coding, you can find me exploring the latest trends in web development or contributing to open-source projects.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
