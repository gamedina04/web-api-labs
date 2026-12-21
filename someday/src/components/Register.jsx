import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { registerUser } from '../api/someday-api';

const Register = (props) => {
    const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' });
    const [status, setStatus] = useState({ loading: false, error: null, success: false });

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (form.password !== form.confirmPassword) {
            setStatus({ loading: false, error: 'Passwords do not match.', success: false });
            return;
        }

        setStatus({ loading: true, error: null, success: false });

        try {
            const result = await registerUser(form.username, form.password);

            if (result.success) {
                setStatus({ loading: false, error: null, success: true });
                // Give the user a moment to see the success message
                setTimeout(() => props.onRegisterSuccess(), 1500);
            } else {
                setStatus({ loading: false, error: result.msg || 'Registration failed.', success: false });
            }
        } catch {
            setStatus({ loading: false, error: 'Unable to connect to the server.', success: false });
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
                <Typography component="h1" variant="h4" sx={{ mb: 1 }}>
                    Create Account
                </Typography>

                {status.error && (
                    <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
                        {status.error}
                    </Alert>
                )}

                {status.success && (
                    <Alert severity="success" sx={{ width: '100%', mb: 2 }}>
                        Account created! Redirecting to sign in…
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
                        disabled={status.loading || status.success}
                    />
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="password"
                        label="Password"
                        type="password"
                        id="password"
                        autoComplete="new-password"
                        value={form.password}
                        onChange={handleChange}
                        disabled={status.loading || status.success}
                        helperText="Min 8 chars with uppercase, lowercase, number and special character"
                    />
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="confirmPassword"
                        label="Confirm Password"
                        type="password"
                        id="confirmPassword"
                        autoComplete="new-password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        disabled={status.loading || status.success}
                    />
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3, mb: 2 }}
                        disabled={status.loading || status.success}
                        startIcon={status.loading ? <CircularProgress size={20} /> : <LockIcon />}
                    >
                        {status.loading ? 'Creating account…' : 'Register'}
                    </Button>
                    <Button
                        fullWidth
                        variant="text"
                        onClick={props.onSwitchToLogin}
                        disabled={status.loading || status.success}
                    >
                        Already have an account? Sign in
                    </Button>
                    <Button
                        fullWidth
                        variant="text"
                        color="inherit"
                        disabled={status.loading || status.success}
                        onClick={props.onGuest}
                        startIcon={<VisibilityIcon />}
                    >
                        Continue as guest
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default Register;