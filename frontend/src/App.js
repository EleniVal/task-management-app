import './App.css';
import TaskForm from './components/TaskForm';
import { getAllTasks } from './services/taskService';
import {useEffect, useState} from "react";
import TaskList from './components/TaskList';

function App() {

    const [tasks, setTasks] = useState([]);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {

        async function loadTasks() {
            try {
                const data = await getAllTasks();
                setTasks(data);
            } catch (error) {
                console.error(error);
                setLoadError('Unable to load tasks.');            }
        }

        loadTasks();

    }, []);

    function handleTaskCreated(savedTask) {
        setTasks(previousTasks => [...previousTasks, savedTask]);
    }
    return (
        <div className="App">

            <header className="app-header">
                <h1>Task Manager</h1>
                <p>Create and manage your daily tasks.</p>
            </header>

            <main className="app-content">

                <TaskForm onTaskCreated={handleTaskCreated} />

                <section className="tasks-section">
                    <h2>My Tasks</h2>

                    {loadError ? (
                        <p className="error-message">{loadError}</p>
                    ) : (
                        <TaskList tasks={tasks} />
                    )}
                </section>

            </main>

        </div>
    );
}

export default App;
