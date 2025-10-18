// src/components/StudentList.js (FINAL)
import React from 'react';
import './StudentList.css'; 

const API_BASE_URL = '/api/students'; // Uses proxy

function StudentList({ students = [], fetchStudents, setEditingStudent }) {
    
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this record?")) {
            return;
        }
        try {
            await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
            fetchStudents(); 
        } catch (error) {
            console.error('Error deleting student:', error);
        }
    };

    // 1. Sort by ID (descending) to get the newest records first
    const sortedStudents = [...students].sort((a, b) => b.id - a.id);
    
    // 2. Display only the last 5 records (the newest 5)
    const displayStudents = sortedStudents.slice(0, 5); 

    return (
        <div className="student-list-container">
            <h2>Student Records ({displayStudents.length} of {students.length} Total)</h2>
            
            {displayStudents.length === 0 ? (
                <p className="no-data">No student records available.</p>
            ) : (
                <div className="student-grid">
                    {displayStudents.map((student) => ( 
                        <div key={student.id} className="student-card"> 
                            <div className="student-details">
                                
                                <h3>{student.name}</h3> 
                                
                                <div className="info-item"><strong>ID:</strong> {student.id}</div>
                                <div className="info-item"><strong>College:</strong> {student.college}</div>
                                <div className="info-item"><strong>Course:</strong> {student.course}</div>
                                <div className="info-item"><strong>Year:</strong> {student.year}</div>
                                <div className="info-item"><strong>CGPA:</strong> {student.cgpa}</div>
                                
                                <div className="status-wrapper">
                                    <div className="info-item">
                                        <strong>Status:</strong> 
                                        <span className={`status-${student.placementStatus.toLowerCase().replace(' ', '-')}`}>
                                            {student.placementStatus}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="card-buttons">
                                <button className="edit-btn" onClick={() => setEditingStudent(student)}>
                                    Edit
                                </button>
                                <button className="delete-btn" onClick={() => handleDelete(student.id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default StudentList;