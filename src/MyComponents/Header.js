import React from 'react';
import PropTypes from 'prop-types';
import { Link, NavLink } from "react-router-dom";

export default function Header({ title = "TaskFlow", searchBar = false }) {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark glass-nav sticky-top py-3">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold" to="/" style={{ letterSpacing: '0.5px' }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="url(#brandGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.4))' }}>
                        <defs>
                            <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#a78bfa" />
                                <stop offset="100%" stopColor="#ec4899" />
                            </linearGradient>
                        </defs>
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" strokeWidth="2" opacity="0.2"/>
                        <polyline points="9 11 12 14 22 4"></polyline>
                    </svg>
                    <span className="text-gradient-purple fs-4">TaskFlow</span>
                </Link>
                
                <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-2">
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`} aria-current="page" to="/">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`} to="/about">About</NavLink>
                        </li>  
                    </ul>
                    {searchBar && (
                        <form className="d-flex ms-3">
                            <input className="form-control me-2 glass-input" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-glass-primary" type="submit">Search</button>
                        </form>
                    )}
                </div>
            </div>
        </nav>
    );
}

Header.propTypes = {
  title: PropTypes.string,
  searchBar: PropTypes.bool
};
