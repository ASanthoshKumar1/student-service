// src/components/StudentForm.js (FINAL & FIXED)
import React, { useState, useEffect } from 'react';
import './StudentForm.css'; 

const API_BASE_URL = '/api/students'; // Uses proxy

const StudentForm = ({ fetchStudents, editingStudent, setEditingStudent }) => {
    // State variables for form inputs
    const [name, setName] = useState('');
    const [college, setCollege] = useState('');
    const [course, setCourse] = useState('');
    const [year, setYear] = useState('');
    const [cgpa, setCgpa] = useState('');
    const [placementStatus, setPlacementStatus] = useState('Not Placed');
    
    // State variables for UI feedback
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    // Effect to populate form when editingStudent prop changes
    useEffect(() => {
        if (editingStudent) {
            setName(editingStudent.name || '');
            setCollege(editingStudent.college || '');
            setCourse(editingStudent.course || '');
            // Convert numbers to string for input value
            setYear(editingStudent.year != null ? String(editingStudent.year) : '');
            setCgpa(editingStudent.cgpa != null ? String(editingStudent.cgpa) : '');
            setPlacementStatus(editingStudent.placementStatus || 'Not Placed');
            
            // Clear messages when entering edit mode
            setError(null);
            setSuccess(null);
        } else {
            // Clear fields for new entry
            setName('');
            setCollege('');
            setCourse('');
            setYear('');
            setCgpa('');
            setPlacementStatus('Not Placed');
        }
    }, [editingStudent]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        // Simple validation check
        if (!name || !college || !course || year === '' || cgpa === '') {
            setError('Please fill all required fields.');
            return;
        }

        const payload = {
            name,
            college,
            course,
            year: parseInt(year, 10),
            cgpa: parseFloat(cgpa),
            placementStatus
        };

        setLoading(true);
        try {
            const url = editingStudent ? `${API_BASE_URL}/${editingStudent.id}` : API_BASE_URL;
            const method = editingStudent ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                // Handle non-2xx status codes
                const text = await res.text();
                throw new Error(text || `Request failed with status: ${res.status}`);
            }

            setSuccess(editingStudent ? 'Student updated successfully!' : 'Student added successfully!');
            
            // Refresh list and clear form
            if (typeof fetchStudents === 'function') await fetchStudents();
            if (typeof setEditingStudent === 'function') setEditingStudent(null);

            setName('');
            setCollege('');
            setCourse('');
            setYear('');
            setCgpa('');
            setPlacementStatus('Not Placed');
            
            setTimeout(() => setSuccess(null), 3000); // Clear success message

        } catch (err) {
            console.error('Save error:', err);
            setError(err.message || 'Unknown error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-container">
            <h2>{editingStudent ? 'Edit Student' : 'Add Student'}</h2>
            
            {/* Display Messages */}
            {success && <div className="form-message success">{success}</div>}
            {error && <div className="form-message error">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                
                {/* Inputs wrapped in form-field-group for animation/styling */}
                <div className="form-field-group">
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
                </div>
                <div className="form-field-group">
                    <input type="text" value={college} onChange={(e) => setCollege(e.target.value)} placeholder="College" required />
                </div>
                <div className="form-field-group">
                    <input type="text" value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Course" required />
                </div>
                <div className="form-field-group">
                    <input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" required />
                </div>
                <div className="form-field-group">
                    <input type="number" step="0.01" value={cgpa} onChange={(e) => setCgpa(e.target.value)} placeholder="CGPA" required />
                </div>
                <div className="form-field-group">
                    <select value={placementStatus} onChange={(e) => setPlacementStatus(e.target.value)}>
                        <option value="Not Placed">Not Placed</option>
                        <option value="Placed">Placed</option>
                    </select>
                </div>
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Saving...' : (editingStudent ? 'Update Student' : 'Add Student')}
                </button>
                
                {editingStudent && (
                    <button type="button" 
                            onClick={() => setEditingStudent(null)} 
                            className="cancel-btn">
                        Cancel Edit
                    </button>
                )}
            </form>
        </div>
    );
};

export default StudentForm;