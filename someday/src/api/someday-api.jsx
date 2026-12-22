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

export const getItems = async (userId) => {
    // Public and private items visible to logged in users, public only for not logged in
    const url = userId
        ? `http://localhost:9000/api/items/user/${userId}`
        : `http://localhost:9000/api/items`;
    const res = await fetch(
        url,
        {
            headers: authHeaders()
        }
    )
    return res.json(); 
}; 

export const addItem = async(data) => {
    const res = await fetch(
        `http://localhost:9000/api/items`, 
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

export const deleteItem = async (id) => {
    const res = fetch(
        `http://localhost:9000/api/items/${id}`, 
        {
            method: 'DELETE',
            headers: {
                ...authHeaders()
            } 
        }
    )
    return res; 
};

export const updateItem = async (data) => {
    const res = await fetch(
        `http://localhost:9000/api/items/${data._id}`, 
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

// --- Collections ---

export const getCollections = async () => {
    // The API decides that guests receive public collections only and logged-in users their own
    const res = await fetch(
        'http://localhost:9000/api/collections',
        { headers: authHeaders() }
    );
    return res.json();
};

export const createCollection = async (name, visibility) => {
    const res = await fetch(
        'http://localhost:9000/api/collections',
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...authHeaders() },
            body: JSON.stringify({ name, visibility })
        }
    );
    return res.json();
};

export const deleteCollection = async (id) => {
    const res = await fetch(
        `http://localhost:9000/api/collections/${id}`,
        { method: 'DELETE', headers: authHeaders() }
    );
    return res;
};

export const addItemToCollection = async (collectionId, itemId) => {
    const res = await fetch(
        `http://localhost:9000/api/collections/${collectionId}/items`,
        {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', ...authHeaders() },
            body: JSON.stringify({ itemId })
        }
    );
    return res.json();
};

export const removeItemFromCollection = async (collectionId, itemId) => {
    const res = await fetch(
        `http://localhost:9000/api/collections/${collectionId}/items/${itemId}`,
        { method: 'DELETE', headers: authHeaders() }
    );
    return res.json();
};