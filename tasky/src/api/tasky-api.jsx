const authHeaders = () => {
    // Login stores the token already prefixed with 'BEARER '
    const token = localStorage.getItem('token');
    return token ? { Authorization: token } : {};
};

export const registerUser = async (username, password) => {
    const res = await fetch(
        `http://localhost:9000/api/users?action=register`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        }
    )
    return res.json();
};

export const loginUser = async (username, password) => {
    const res = await fetch(
        `http://localhost:9000/api/users`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        }
    )
    return res.json();
};

export const getUserByUsername = async (username) => {
    const res = await fetch(
        `http://localhost:9000/api/users`
    )
    const users = await res.json();
    return users.find(u => u.username === username);
};

export const getTasks = async (userId) => {
    // Public and private tasks visible to logged in users, public only for not logged in
    const url = userId
        ? `http://localhost:9000/api/tasks/user/${userId}`
        : `http://localhost:9000/api/tasks`;
    const res = await fetch(
        url,
        {
            headers: authHeaders()
        }
    )
    return res.json(); 
}; 

export const addTask = async(data) => {
    const res = await fetch(
        `http://localhost:9000/api/tasks`, 
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', 
                ...authHeaders()
            },
            body: JSON.stringify(data) 
        }
    )
    return res.json(); 
}; 

export const deleteTask = async (id) => {
    const res = fetch(
        `http://localhost:9000/api/tasks/${id}`, 
        {
            method: 'DELETE',
            headers: {
                ...authHeaders()
            } 
        }
    )
    return res; 
};

export const updateTask = async (data) => {
    const res = await fetch(
        `http://localhost:9000/api/tasks/${data._id}`, 
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json', 
                ...authHeaders()
            }, 
            body: JSON.stringify(data) 
        }
    )
    return res.json(); 
}; 