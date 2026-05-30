import React, { useState } from 'react';

export const TodoItem = ({ todo, onDelete, toggleTodo, editTodo }) => {
    const isCompleted = todo.completed || false;
    const priority = todo.priority || "Medium";

    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);
    const [editDesc, setEditDesc] = useState(todo.desc);
    const [editPriority, setEditPriority] = useState(todo.priority || "Medium");

    const handleEdit = () => {
        setEditTitle(todo.title);
        setEditDesc(todo.desc);
        setEditPriority(todo.priority || "Medium");
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleSave = () => {
        if (!editTitle || !editDesc) {
            alert("Title or Description cannot be blank");
            return;
        }
        editTodo(todo.sno, editTitle, editDesc, editPriority);
        setIsEditing(false);
    };
    
    if (isEditing) {
        return (
            <div className="todo-card-item flex-column align-items-stretch gap-3">
                <div className="w-100">
                    <label className="form-label text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>Edit Task Title</label>
                    <input 
                        type="text" 
                        value={editTitle} 
                        onChange={(e) => setEditTitle(e.target.value)} 
                        className="form-control glass-input w-100 mb-2" 
                        style={{ fontSize: '0.9rem' }}
                        placeholder="Task Title"
                        required 
                    />
                    
                    <label className="form-label text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>Edit Description</label>
                    <textarea 
                        rows="2" 
                        value={editDesc} 
                        onChange={(e) => setEditDesc(e.target.value)} 
                        className="form-control glass-input w-100 mb-3" 
                        style={{ fontSize: '0.85rem' }}
                        placeholder="Description"
                        required 
                    />

                    <label className="form-label text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>Edit Priority Level</label>
                    <div className="priority-selector mb-3">
                        <button type="button" className={`priority-btn low ${editPriority === 'Low' ? 'active' : ''}`} onClick={() => setEditPriority('Low')} style={{ padding: '0.35rem' }}>
                            Low
                        </button>
                        <button type="button" className={`priority-btn medium ${editPriority === 'Medium' ? 'active' : ''}`} onClick={() => setEditPriority('Medium')} style={{ padding: '0.35rem' }}>
                            Medium
                        </button>
                        <button type="button" className={`priority-btn high ${editPriority === 'High' ? 'active' : ''}`} onClick={() => setEditPriority('High')} style={{ padding: '0.35rem' }}>
                            High
                        </button>
                    </div>
                </div>
                
                <div className="d-flex align-items-center justify-content-end gap-2 w-100 pt-2 border-top" style={{ borderColor: 'var(--glass-border)' }}>
                    <button className="btn btn-glass-cancel btn-sm" onClick={handleCancel}>Cancel</button>
                    <button className="btn btn-glass-save btn-sm" onClick={handleSave}>Save</button>
                </div>
            </div>
        );
    }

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
            
            {/* Action buttons */}
            <div className="d-flex align-items-center gap-2 ms-2 flex-shrink-0">
                <button className="btn btn-edit-icon" onClick={handleEdit} aria-label="Edit task">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9"></path>
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                    </svg>
                </button>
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
