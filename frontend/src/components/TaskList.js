function TaskList({ tasks }) {

    return (
        <div className="task-list">

            {tasks.length === 0 && (
                <p className="empty-message">No tasks available yet.</p>
            )}

            {tasks.map(task => (
                <div className="task-item" key={task.id}>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                </div>
            ))}

        </div>
    );
}

export default TaskList;