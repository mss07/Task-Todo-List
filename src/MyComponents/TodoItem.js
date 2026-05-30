import React from 'react';

export const TodoItem = ({ todo, onDelete, toggleTodo }) => {
    const isCompleted = todo.completed || false;
    const priority = todo.priority || "Medium";
    
    return (
        <div className={`todo-card-item ${isCompleted ? 'completed' : ''}`}>
            <div className="d-flex align-items-start gap-3 flex-grow-1" style={{ minWidth: 0 }}>
                {/* Custom Interactive Checkbox */}
                <label className="todo-checkbox-container mt-1">
                    <input type="checkbox" checked={isCompleted} onChange={() => toggleTodo(todo)} />
                    <span className="checkmark"></span>
                </label>
                
                {/* Task Details */}
                <div className="flex-grow-1" style={{ minWidth: 0 }}>
                    <h5 className="todo-text-title fw-bold mb-1 text-wrap" style={{ fontSize: '0.95rem', color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)', wordBreak: 'break-word', letterSpacing: '0.2px' }}>
                        {todo.title}
                    </h5>
                    <p className="todo-text-desc mb-2 text-wrap" style={{ fontSize: '0.85rem', color: isCompleted ? 'rgba(148, 163, 184, 0.35)' : 'var(--text-secondary)', wordBreak: 'break-word', lineHeight: '1.4' }}>
                        {todo.desc}
                    </p>
                    
                    {/* Metadata Row: Timestamp + Priority Badge */}
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                        {todo.timestamp && (
                            <span className="text-muted d-flex align-items-center gap-1" style={{ fontSize: '0.7rem' }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--text-muted)' }}>
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <polyline points="12 6 12 12 16 14"></polyline>
                                </svg>
                                {todo.timestamp}
                            </span>
                        )}
                        <span className={`priority-pill ${priority.toLowerCase()}`}>
                            <span style={{ display: 'inline-block', width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'currentColor' }}></span>
                            {priority}
                        </span>
                    </div>
                </div>
            </div>
            
            {/* Delete button */}
            <div className="d-flex align-items-center ms-2 flex-shrink-0">
                <button className="btn btn-delete-icon" onClick={() => onDelete(todo)} aria-label="Delete task">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        </div>
    );
};
