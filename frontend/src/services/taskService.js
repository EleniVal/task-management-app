const API_URL = 'http://localhost:8080/tasks';

export async function createTask(task) {

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(task)
    });

    if (!response.ok) {
        const error = await response.json();
        throw error;
    }

    return response.json();
}

export async function getAllTasks() {

    const response = await fetch(API_URL);

    if (!response.ok) {
        const error = await response.json();
        throw error;
    }

    return response.json();
}