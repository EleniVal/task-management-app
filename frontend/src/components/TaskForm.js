import { useState } from 'react';
import { createTask } from '../services/taskService';

function TaskForm({ onTaskCreated }) {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState({});

    async function handleSubmit(event) {
        event.preventDefault();

        setErrors({});

        const task = {
            title: title,
            description: description
        };

        try {
            const savedTask = await createTask(task);
            onTaskCreated(savedTask);

            setTitle('');
            setDescription('');

        } catch (error) {
            setErrors(error instanceof Error
                ? { message: 'Unable to create task' }
                : error);        }
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>Create a new task</h2>

            <div className="form-group">
                <label htmlFor="title">Title</label>
                <input
                    id="title"
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                />
                {errors.title && (
                    <p className="error-message">{errors.title}</p>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    placeholder="Enter task description"
                    value={description}
                    onChange={event => setDescription(event.target.value)}
                />
                {errors.description && (
                    <p className="error-message">{errors.description}</p>
                )}
            </div>

            {errors.message && (
                <p className="error-message">{errors.message}</p>
            )}

            <button className="add-button" type="submit">
                Add Task
            </button>
        </form>
    );
}

export default TaskForm;