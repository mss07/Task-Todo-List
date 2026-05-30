import React from 'react';

export const Footer = () => { 
    return (
        <footer className="glass-footer text-center">
            <div className="container">
                <p className="mb-1" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Copyright &copy; {new Date().getFullYear()} <span className="text-gradient-purple fw-semibold">TaskFlow</span>. All rights reserved.
                </p>
                <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
                    Elevating daily workflows with elegant design.
                </p>
            </div>
        </footer>
    );
};
