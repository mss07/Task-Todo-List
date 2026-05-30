import React, { useState } from 'react';

export const AddTodo = ({ addTodo }) => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [priority, setPriority] = useState("Medium");


    const submit = (e) => {
        e.preventDefault();
        if (!title || !desc) {
            alert("Title or Description cannot be blank");
        }
        else {
            addTodo(title, desc, priority);
            setTitle("");
            setDesc("");
            setPriority("Medium");
        }
    }
    return (
        <div className="glass-card mb-4">
            <h3 className="section-title text-gradient-purple mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="me-2" style={{ stroke: '#a78bfa', filter: 'drop-shadow(0 0 4px rgba(167, 139, 250, 0.4))' }}>
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Create Task
            </h3>
            <form onSubmit={submit}>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Task Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="form-control glass-input" id="title" placeholder="What needs to be done?" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="desc" className="form-label fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Description</label>
                    <textarea rows="3" value={desc} onChange={(e) => setDesc(e.target.value)} className="form-control glass-input" id="desc" placeholder="Add some details..." required />
                </div>
                
                <div className="mb-4">
                    <label className="form-label fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Priority Level</label>
                    <div className="priority-selector">
                        <button type="button" className={`priority-btn low ${priority === 'Low' ? 'active' : ''}`} onClick={() => setPriority('Low')}>
                            Low
                        </button>
                        <button type="button" className={`priority-btn medium ${priority === 'Medium' ? 'active' : ''}`} onClick={() => setPriority('Medium')}>
                            Medium
                        </button>
                        <button type="button" className={`priority-btn high ${priority === 'High' ? 'active' : ''}`} onClick={() => setPriority('High')}>
                            High
                        </button>
                    </div>
                </div>
                
                <button type="submit" className="btn btn-glass-primary w-100 py-2.5 mt-2 d-flex align-items-center justify-content-center gap-2">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Add Task
                </button>
            </form>
        </div>
    )
}
