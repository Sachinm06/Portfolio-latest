import React from 'react';
import { motion } from 'framer-motion';
import { FaVuejs, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaAngular } from 'react-icons/fa';
import { SiJavascript, SiTypescript } from 'react-icons/si';

const skills = [
    { name: 'Vue.js', icon: <FaVuejs color="#4FC08D" /> },
    { name: 'React', icon: <FaReact color="#61DAFB" /> },
    { name: 'Angular', icon: <FaAngular color="#DD0031" /> },
    { name: 'Node.js', icon: <FaNodeJs color="#339933" /> },
    { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" /> },
    { name: 'TypeScript', icon: <SiTypescript color="#3178C6" /> },
    { name: 'HTML5', icon: <FaHtml5 color="#E34F26" /> },
    { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" /> },
    { name: 'Git', icon: <FaGitAlt color="#F05032" /> },
];

const Skills = () => {
    return (
        <section id="skills" className="section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="title text-gradient"
                >
                    Skills & Expertise
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, background: 'rgba(255, 255, 255, 0.1)' }}
                            style={{
                                background: 'var(--card-bg)',
                                border: '1px solid var(--glass-border)',
                                borderRadius: '16px',
                                padding: '2rem',
                                textAlign: 'center',
                                cursor: 'pointer',
                                transition: 'background 0.3s'
                            }}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                                {skill.icon}
                            </div>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 500 }}>{skill.name}</h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
