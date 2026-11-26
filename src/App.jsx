
import './App.css';
import Header from './components/Header';
import StudentList from './components/StudentList';

function App() {
  return (
     <div className="app-container">
      <Header />

      <main className="main-content">
        <h1 className="page-title">Student Management System</h1>
        <p className="page-subtitle">
          Manage your students and their courses
        </p>

        <StudentList />
      </main>
    </div>
  );
}

export default App;
