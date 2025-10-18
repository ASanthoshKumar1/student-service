// src/App.js
import React, { useState, useEffect } from 'react';
import './App.css'; 
import StudentForm from './components/StudentForm'; 
import StudentList from './components/StudentList'; 

// Use relative path; relies on "proxy": "http://localhost:8081" in package.json
const API_BASE_URL = '/api/students'; 

const App = () => {
    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await fetch(API_BASE_URL); 
            if (!response.ok) {
                throw new Error('Failed to fetch student data.');
            }
            const data = await response.json();
            setStudents(data); 
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    return (
        <div className="App">
            {/* LEFT COLUMN: Student Form */}
            <div className="sidebar-container">
                <StudentForm
                    fetchStudents={fetchStudents}
                    editingStudent={editingStudent}
                    setEditingStudent={setEditingStudent}
                />
            </div>

            {/* RIGHT COLUMN: Student List/Records */}
            <div className="content-container">
                <h1>Placement Management System - Student Dashboard</h1>
                <StudentList 
                    students={students} 
                    fetchStudents={fetchStudents}
                    setEditingStudent={setEditingStudent}
                />
            </div>
        </div>
    );
};

export default App;