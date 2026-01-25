import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

const AnimatedCounter = ({ value, suffix = "+", springOptions }) => {
    const ref = useRef(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, springOptions || { damping: 50, stiffness: 400 });
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = Math.floor(latest) + suffix;
            }
        });
    }, [springValue, suffix]);

    return <span ref={ref} className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 700 }} />;
};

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
                            Hello! I'm <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Sachin Sibichan</span>, a dedicated developer presently working at <span style={{ color: '#fff' }}>PanApps Inc.</span> My journey in technology is driven by a passion for building scalable and efficient web applications.
                        </p>
                        <p style={{ marginBottom: '1.5rem' }}>
                            With a strong foundation in <span style={{ color: '#fff' }}>Vue.js, React, and Node.js</span>, I specialize in creating seamless user experiences and robust backend systems. I am constantly exploring new technologies and methodologies to stay ahead in the ever-evolving tech landscape.
                        </p>
                        <p style={{ marginBottom: '3rem' }}>
                            I thrive in collaborative environments and enjoy translating complex requirements into clean, maintainable code. When I'm not coding, you can find me exploring the latest trends in web development or contributing to open-source projects.
                        </p>

                        <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', textAlign: 'center' }}>
                            <div>
                                <AnimatedCounter value={3} springOptions={{ damping: 30, stiffness: 200 }} />
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Years Experience</p>
                            </div>
                            <div>
                                <AnimatedCounter value={50} springOptions={{ damping: 20, stiffness: 60 }} />
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Projects Completed</p>
                            </div>
                            <div>
                                <AnimatedCounter value={30} springOptions={{ damping: 20, stiffness: 60 }} />
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>International Projects</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
