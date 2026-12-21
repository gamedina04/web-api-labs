import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import LoginIcon from '@mui/icons-material/Login';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { loginUser, getUserByUsername } from '../api/someday-api';

const Login = (props) => {
    const [form, setForm] = useState({ username: '', password: '' });
    const [status, setStatus] = useState({ loading: false, error: null });

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus({ loading: true, error: null });

        try {
            const result = await loginUser(form.username, form.password);

            if (result.success && result.token) {
                // The backend returns the token already prefixed with 'BEARER '
                localStorage.setItem('token', result.token);
                // Look up the user so the app knows whose tasks to load
                const user = await getUserByUsername(form.username);
                props.onLoginSuccess(user ? user._id : null);
            } else {
                setStatus({ loading: false, error: result.msg || 'Login failed' });
            }
        } catch {
            setStatus({ loading: false, error: 'Unable to connect to the server' });
        }
    };

    return (
        <Container component="main" maxWidth="xs">
            <Box
                sx={{
                    marginTop: 8,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}
            >
                <Typography component="h1" variant="h4" sx={{ mb: 3 }}>
                    Sign In
                </Typography>

                {status.error && (
                    <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
                        {status.error}
                    </Alert>
                )}

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    noValidate
                    sx={{ width: '100%' }}
                >
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="username"
                        label="Username"
                        name="username"
                        autoComplete="username"
                        autoFocus
                        value={form.username}
                        onChange={handleChange}
                        disabled={status.loading}
                    />
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="password"
                        label="Password"
                        type="password"
                        id="password"
                        autoComplete="current-password"
                        value={form.password}
                        onChange={handleChange}
                        disabled={status.loading}
                    />
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3, mb: 2 }}
                        disabled={status.loading}
                        startIcon={status.loading ? <CircularProgress size={20} /> : <LoginIcon />}
                    >
                        {status.loading ? 'Signing in…' : 'Sign In'}
                    </Button>
                    <Button
                        fullWidth
                        variant="text"
                        onClick={props.onSwitchToRegister}
                        disabled={status.loading}
                    >
                        Need an account? Register
                    </Button>
                    <Button
                        fullWidth
                        variant="text"
                        color="inherit"
                        onClick={props.onGuest}
                        disabled={status.loading}
                        startIcon={<VisibilityIcon />}
                    >
                        Continue as guest
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default Login;
