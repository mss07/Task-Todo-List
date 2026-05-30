import React from 'react';

export const About = () => {
    return (
        <div className="container my-5" style={{ maxWidth: '800px' }}>
            <div className="glass-card animate-slide-in">
                <h3 className="text-gradient-purple mb-4">About TaskFlow</h3>
                <p className="text-secondary" style={{ lineHeight: '1.7' }}>
                    TaskFlow is an elegant, premium task management application designed to streamline your daily productivity. 
                    Featuring a beautiful glassmorphic workspace, it allows you to easily track goals, classify items by priority level, and monitor your exact completion progress in real-time.
                </p>
                <hr className="my-4" style={{ borderColor: 'var(--glass-border)' }} />
                
                <h5 className="text-gradient-cyan mb-3">Core Capabilities</h5>
                <ul className="text-secondary ps-3 mb-4" style={{ lineHeight: '1.8' }}>
                    <li><strong>Premium Layout:</strong> Side-by-side split screen dashboard for high widescreen desktop efficiency, adapting dynamically to single-column stacked structures on mobile viewports.</li>
                    <li><strong>Priority Matrix:</strong> Interactive tags (High, Medium, Low) that allow you to quickly visualize critical bottlenecks in your agenda.</li>
                    <li><strong>Live Tracking metrics:</strong> Responsive header progress metrics showing total percentages and counts at a single glance.</li>
                    <li><strong>Data Security:</strong> Automatic, zero-latency local storage state sync to guarantee that your task logs are safe across browser reloads.</li>
                </ul>
                
                <div className="d-flex align-items-center gap-2 mt-4 text-muted" style={{ fontSize: '0.8rem' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--primary)' }}>
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 16v-4"></path>
                        <path d="M12 8h.01"></path>
                    </svg>
                    <span>Version 1.2.0 • Built with React &amp; Premium Custom Glassmorphism CSS</span>
                </div>
            </div>
        </div>
    );
};
