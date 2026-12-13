import './App.css';
import Task from './components/Task';
import React, { useState, useEffect } from 'react';
import AddTaskForm from './components/Form';
import Register from './components/Register';
import Login from './components/Login';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import LogoutIcon from '@mui/icons-material/Logout';
import { getTasks, addTask, deleteTask, updateTask } from "./api/tasky-api";

function App() {

    const [ taskState, setTaskState ] = useState({ tasks: [] });
    const [ authView, setAuthView ] = useState('register'); // 'register' | 'login'
    const [ isAuthenticated, setIsAuthenticated ] = useState(false);
      // Logged-in user, populated on login (id is the user's _id)
      const [ user, setUser ] = useState({ id: null });

    const loadTasks = () => {
      // Public list when logged out and own tasks (private + public) when logged in
      getTasks(user.id).then(tasks => {
        setTaskState({ tasks: Array.isArray(tasks) ? tasks : [] });
      });
    };

    // Reload the task list when the logged-in user changes
    useEffect(() => {
      loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user.id])

    const [ formState, setFormState ] = useState({
    title: "",
    description: "",
    deadline: "",
      priority: "Low",
      visibility: "private"
  });


  const doneHandler = async (taskId) => {
    const task = taskState.tasks.find(t => t._id === taskId);
    if (!task) return;
    const updated = await updateTask({ ...task, done: !task.done });
    if (updated?.code !== 200) {
      // Not allowed so sync with the server instead of editing
      loadTasks();
      return;
    }
    const tasks = taskState.tasks.map(t => t._id === taskId ? { ...t, done: !t.done } : t);
    setTaskState({ tasks });
  };

  const deleteHandler = async (taskId) => {
    const res = await deleteTask(taskId);
    if (res.status !== 204) {
      // Delete rejected, sync with server
      loadTasks();
      return;
    }
    setTaskState({ tasks: taskState.tasks.filter(t => t._id !== taskId) });
  };

    const formChangeHandler = (event) => {
    let form = {...formState};

    switch(event.target.name) {
      case "title":
          form.title = event.target.value;
          break;
      case "description":
          form.description = event.target.value;
          break;
      case "deadline":
          form.deadline = event.target.value;
          break;
      case "priority":
        form.priority = event.target.value;
        break;
      case "visibility":
        form.visibility = event.target.value;
        break;
      default:
          form = formState;
    }
    setFormState(form);
  }
  console.log(formState);

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const form = { ...formState };
    // Merge private tasks into the list of the logged-in user
    const newTask = await addTask(form);
    const merged = [newTask, ...(taskState.tasks || [])].filter(t => t && t._id);
    setTaskState({ tasks: merged });
    setFormState({ title: "", description: "", deadline: "", priority: "Low", visibility: "private" });
  }

  const handleRegisterSuccess = () => {
    setAuthView('login');
  };

  const handleLoginSuccess = (userId) => {
    setIsAuthenticated(true);
    setUser({ id: userId });
    // The useEffect on user.id loads the user's tasks
  };

  const handleLogout = () => {
    // Drop the token and return to the logged-out view
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser({ id: null });
    setTaskState({ tasks: [] });
    // useEffect reloads the public task list
  };

  // Show auth views until the user is logged in
  if (!isAuthenticated) {
    return (
      <div className="container">
        <Container component="main">
          <Typography
            component="h1"
            variant="h2"
            align="center"
            gutterBottom
            sx={{
              backgroundColor: 'primary.main',
              textAlign: 'center',
              color: 'lightblue',
              padding: '20px',
              margin: '20px 0 40px 0',
              borderRadius: 2,
              cornerRadius: '50%',
              fontWeight: 'fontWeightLight'
            }}
          >
            Tasky
          </Typography>
        </Container>

        {authView === 'register' ? (
          <Register
            onRegisterSuccess={handleRegisterSuccess}
            onSwitchToLogin={() => setAuthView('login')}
          />
        ) : (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onSwitchToRegister={() => setAuthView('register')}
          />
        )}
      </div>
    );
  }

  return (

    <div className="container">
      <Container component="main">
        <Typography
        component="h1"
        variant="h2"
        align="center"
        gutterBottom
        sx={{
          backgroundColor: 'primary.main',
          textAlign: 'center',
          color: 'lightblue',
          padding: '20px',
          margin: '20px 0 40px 0',
          borderRadius: 2,
          cornerRadius: '50%',
          fontWeight: 'fontWeightLight'
        }}
        >
          Tasky
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Button
            variant="outlined"
            color="inherit"
            sx={{ color: 'white', borderColor: 'white' }}
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Log out
          </Button>
        </Box>
        </Container>

<Container maxWidth="md" component="main">
  <Grid
    container
    spacing={5}
    alignItems="flex-start"
    justifyContent="center"
  >
    {taskState.tasks.map((task) => (
      <Task
        title={task.title}
        description={task.description}
        deadline={task.deadline}
        priority={task.priority}
        done={task.done}
        visibility={task.visibility}
        key={task._id}
        readOnly={!isAuthenticated}
        markDone={() => doneHandler(task._id)}
        deleteTask={() => deleteHandler(task._id)}
      />
    ))}
    <AddTaskForm formState={formState} submit={formSubmitHandler} change={formChangeHandler} />
  </Grid>
</Container>

<Container
  component="footer"
  sx={{
    borderTop: (theme) => `1px solid ${theme.palette.divider}`,
    my: 6,
    py: 6,
    backgroundColor: 'primary.main',
    color: 'white',
    borderRadius: 2,
    p: 2
  }}
  >
    <Grid container justifyContent="center">
    </Grid>
  </Container>
    </div>
  )
}

export default App;
