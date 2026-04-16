import { useState } from 'react'
import './App.css'

interface Student {
  name: string;
  age: number;
  grade: string;
  email: string;
}

function App() {
  const [student, setStudent] = useState<Student>({
    name: 'John Doe',
    age: 16,
    grade: '10th',
    email: 'john.doe@example.com'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Student>(student);

  const handleEdit = () => {
    setIsEditing(true);
    setEditForm(student);
  };

  const handleSave = () => {
    setStudent(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: name === 'age' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <div className="app">
      <h1>Student Profile</h1>
      {!isEditing ? (
        <div className="profile">
          <h2>{student.name}</h2>
          <p>Age: {student.age}</p>
          <p>Grade: {student.grade}</p>
          <p>Email: {student.email}</p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      ) : (
        <div className="edit-form">
          <h2>Edit Profile</h2>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={editForm.name}
              onChange={handleChange}
            />
          </label>
          <label>
            Age:
            <input
              type="number"
              name="age"
              value={editForm.age}
              onChange={handleChange}
            />
          </label>
          <label>
            Grade:
            <input
              type="text"
              name="grade"
              value={editForm.grade}
              onChange={handleChange}
            />
          </label>
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={editForm.email}
              onChange={handleChange}
            />
          </label>
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      )}
    </div>
  );
}

export default App
