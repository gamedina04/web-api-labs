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

export const getTasks = async () => {
    // Token is optional but we send it anyway so user-scoped listings work once implemented
    const res = await fetch(
        `http://localhost:9000/api/tasks`,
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