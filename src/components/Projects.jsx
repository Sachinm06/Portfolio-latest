import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
    {
        title: 'Enterprise Application Modernization',
        description: 'Contributing to the modernization of legacy IT functions for government and private sector organizations using Vue.js and Node.js.',
        tags: ['Vue.js', 'Node.js', 'Enterprise Architecture'],
        links: { github: '#', demo: '#' } // Confidential/Company work
    },
    {
        title: 'E-Commerce Dashboard',
        description: 'A comprehensive dashboard for managing products, orders, and analytics, built with React and Redux.',
        tags: ['React', 'Redux', 'Chart.js'],
        links: { github: 'https://github.com/Sachinm06', demo: '#' }
    },
    {
        title: 'Task Management Application',
        description: 'A collaborative task management tool with real-time updates and team features.',
        tags: ['Angular', 'Firebase', 'TypeScript'],
        links: { github: 'https://github.com/Sachinm06', demo: '#' }
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section" style={{ background: '#0f0f0f' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="title text-gradient"
                >
                    Selected Projects
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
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
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>{project.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{project.description}</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                                    {project.tags.map(tag => (
                                        <span key={tag} style={{
                                            background: 'rgba(0, 220, 130, 0.1)',
                                            color: 'var(--primary-color)',
                                            padding: '0.3rem 0.8rem',
                                            borderRadius: '20px',
                                            fontSize: '0.8rem'
                                        }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href={project.links.github} target="_blank" rel="noopener noreferrer"
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
                                    <FaGithub /> Code
                                </a>
                                {project.links.demo !== '#' && (
                                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer"
                                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)' }}>
                                        <FaExternalLinkAlt /> Demo
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
