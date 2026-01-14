import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';

const experiences = [
    {
        title: 'Developer',
        company: 'PanApps Inc.',
        period: 'Sep 2023 - Present',
        description: 'Specializing in User Interface development, creating seamless user experiences. Strong foundation in web development.',
        technologies: ['Development', 'Vuetify', 'Vue.js', 'React']
    },
    {
        title: 'Frontend Developer Intern',
        company: 'McKayne',
        period: 'Jun 2023 - Jul 2023',
        description: 'Contributed to improving an Angular-based learning platform. Optimize platform performance and added new features.',
        technologies: ['Development', 'Angular', 'TypeScript']
    },
    {
        title: 'Full Stack Intern',
        company: 'Luminar Technolab',
        period: 'Dec 2022 - May 2023',
        description: 'Completed a comprehensive full stack development program. Learned many technologies to develop complex web applications.',
        technologies: ['Development', 'Node.js', 'MongoDB', 'Express']
    },
    {
        title: 'Retail Associate',
        company: 'Ansar Gallery',
        period: 'Dec 2021 - Dec 2022',
        description: 'Worked in a fast-paced professional environment. Developed strong cross-cultural communication and interpersonal skills.',
        technologies: ['Interpersonal Skills', 'Problem Solving']
    },
    {
        title: 'Customer Relations Executive',
        company: 'Landmark Group',
        period: 'Jan 2020 - Nov 2021',
        description: 'Managed customer relations and improved service delivery standards.',
        technologies: ['Communication', 'Service']
    }
];

const Experience = () => {
    return (
        <section id="experience" className="section" style={{ background: '#0a0a0a' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="title text-gradient"
                >
                    My Experience
                </motion.h2>

                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            style={{
                                position: 'relative',
                                paddingLeft: '2rem',
                                borderLeft: '2px solid var(--glass-border)',
                                marginBottom: '3rem',
                                paddingBottom: '1rem'
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                left: '-9px',
                                top: '0',
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                background: 'var(--primary-color)',
                                boxShadow: '0 0 10px var(--primary-glow)'
                            }}></div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-color)', fontSize: '0.9rem' }}>
                                <FaCalendarAlt /> {exp.period}
                            </div>

                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.2rem' }}>{exp.title}</h3>
                            <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FaBriefcase size={14} /> {exp.company}
                            </h4>

                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{exp.description}</p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {exp.technologies.map(tech => (
                                    <span key={tech} style={{
                                        fontSize: '0.8rem',
                                        padding: '0.2rem 0.8rem',
                                        borderRadius: '12px',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        color: '#ccc',
                                        border: '1px solid rgba(255, 255, 255, 0.1)'
                                    }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
