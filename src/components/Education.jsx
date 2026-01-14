import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';

const education = [
    {
        institution: 'National Council for Technology and Training',
        degree: 'Full Stack Development',
        year: '2023',
        skills: ['MongoDB', 'Express.js', 'React.js', 'Angular', 'Node.js']
    },
    {
        institution: 'Manipal Institute of Technology',
        degree: 'BCA, Computer Science',
        year: '2020',
        skills: ['Troubleshooting', 'Databases', 'Networking']
    },
    {
        institution: 'IETE',
        degree: 'Diploma, Computer Science',
        year: '2018',
        skills: ['Cascading Style Sheets (CSS)', 'JavaScript', 'C++', 'HTML']
    }
];

const Education = () => {
    return (
        <section id="education" className="section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="title text-gradient"
                >
                    Education
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            style={{
                                background: 'var(--card-bg)',
                                border: '1px solid var(--glass-border)',
                                borderRadius: '16px',
                                padding: '2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between'
                            }}
                        >
                            <div>
                                <div style={{
                                    display: 'inline-block',
                                    padding: '0.5rem',
                                    borderRadius: '50%',
                                    background: 'rgba(0, 220, 130, 0.1)',
                                    color: 'var(--primary-color)',
                                    marginBottom: '1rem'
                                }}>
                                    <FaGraduationCap size={24} />
                                </div>

                                <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '0.5rem' }}>{edu.institution}</h3>
                                <h4 style={{ fontSize: '1.1rem', color: '#fff', opacity: 0.9, marginBottom: '0.5rem' }}>{edu.degree}</h4>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    <FaCalendarAlt /> {edu.year}
                                </div>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {edu.skills.map(skill => (
                                        <span key={skill} style={{
                                            fontSize: '0.8rem',
                                            color: 'var(--text-secondary)',
                                            background: 'rgba(255, 255, 255, 0.03)',
                                            padding: '0.2rem 0.6rem',
                                            borderRadius: '4px'
                                        }}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
