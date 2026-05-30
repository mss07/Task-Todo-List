import React from 'react';
import { TodoItem } from "./TodoItem";

const EmptyStateSvg = () => (
  <svg className="empty-state-graphic" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 0 15px rgba(139, 92, 246, 0.15))' }}>
    <circle cx="100" cy="100" r="75" fill="url(#circleGlow)" opacity="0.15" />
    <defs>
      <radialGradient id="circleGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(100 100) rotate(90) scale(75)">
        <stop stopColor="#8b5cf6" />
        <stop offset="1" stopColor="#090d16" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="svgGrad" x1="50" y1="50" x2="150" y2="150" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a78bfa" />
        <stop offset="1" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    <rect x="65" y="65" width="70" height="70" rx="14" stroke="url(#svgGrad)" strokeWidth="2.5" opacity="0.5" strokeDasharray="5 5" />
    <path d="M88 100L96 108L114 90" stroke="url(#svgGrad)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
  </svg>
);

export const Todos = ({ todos, onDelete, toggleTodo, editTodo }) => {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const progressPercent = total === 0 ? 0 : Math.round((completed / total) * 100);

    const activeTodos = todos.filter(t => !t.completed);
    const completedTodos = todos.filter(t => t.completed);

    return (
        <div className="glass-card" style={{ minHeight: '400px' }}>
            <h3 className="section-title text-gradient-cyan mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="me-2" style={{ stroke: '#38bdf8', filter: 'drop-shadow(0 0 4px rgba(56, 189, 248, 0.4))' }}>
                    <path d="M9 11l3 3L22 4"></path>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
                Task Dashboard
            </h3>

            {total === 0 ? (
                <div className="empty-state-container">
                    <EmptyStateSvg />
                    <h5 className="text-gradient-purple mb-2">Your workspace is clear!</h5>
                    <p className="text-secondary small mb-0" style={{ maxWidth: '280px', lineHeight: '1.5' }}>
                        Create a new task on the left to begin organizing your workflow.
                    </p>
                </div>
            ) : (
                <>
                    {/* Dynamic Stats Tracker */}
                    <div className="stats-card">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <span className="fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Completion Progress</span>
                            <span className="fw-bold text-gradient-purple" style={{ fontSize: '0.85rem' }}>{completed} of {total} ({progressPercent}%)</span>
                        </div>
                        <div className="progress-track">
                            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
                        </div>
                    </div>

                    {/* Active Tasks Section */}
                    {activeTodos.length > 0 && (
                        <div className="mb-4">
                            <h6 className="text-uppercase text-secondary mb-3 d-flex align-items-center gap-2 fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '0.8px' }}>
                                <span>Active</span>
                                <span className="badge rounded-pill bg-dark border" style={{ borderColor: 'var(--glass-border)', fontSize: '0.65rem', padding: '0.2rem 0.5rem' }}>{activeTodos.length}</span>
                            </h6>
                            {activeTodos.map((todo) => (
                                <TodoItem todo={todo} key={todo.sno} onDelete={onDelete} toggleTodo={toggleTodo} editTodo={editTodo} />
                            ))}
                        </div>
                    )}

                    {/* Completed Tasks Section */}
                    {completedTodos.length > 0 && (
                        <div>
                            <h6 className="text-uppercase text-secondary mb-3 d-flex align-items-center gap-2 fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '0.8px' }}>
                                <span>Completed</span>
                                <span className="badge rounded-pill bg-dark border" style={{ borderColor: 'var(--glass-border)', fontSize: '0.65rem', padding: '0.2rem 0.5rem' }}>{completedTodos.length}</span>
                            </h6>
                            {completedTodos.map((todo) => (
                                <TodoItem todo={todo} key={todo.sno} onDelete={onDelete} toggleTodo={toggleTodo} editTodo={editTodo} />
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};
