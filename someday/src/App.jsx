import './App.css';
import Item from './components/Item';
import { useState, useEffect } from 'react';
import AddItemForm from './components/Form';
import Collections from './components/Collections';
import Register from './components/Register';
import Login from './components/Login';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import LogoutIcon from '@mui/icons-material/Logout';
import VisibilityIcon from '@mui/icons-material/Visibility';
import {
    getItems, addItem, deleteItem, updateItem,
    getCollections, createCollection, deleteCollection,
    addItemToCollection, removeItemFromCollection
} from "./api/someday-api";

function App() {

    const [ itemState, setItemState ] = useState({ items: [] });
    const [ collectionState, setCollectionState ] = useState({ collections: [] });
    const [ authView, setAuthView ] = useState('register'); // 'register' | 'login'
    const [ isAuthenticated, setIsAuthenticated ] = useState(false);
    // Guest mode: browse public items without an account, no creation allowed
    const [ isGuest, setIsGuest ] = useState(false);
      // Logged-in user, populated on login (id is the user's _id)
      const [ user, setUser ] = useState({ id: null });

    const loadItems = () => {
      // Public list when logged out and own items (private + public) when logged in
      getItems(user.id).then(items => {
        setItemState({ items: Array.isArray(items) ? items : [] });
      });
    };

    // Collections are only available to logged-in users (guests have no identity)
    const loadCollections = () => {
      if (!user.id) {
        setCollectionState({ collections: [] });
        return;
      }
      getCollections().then(collections => {
        setCollectionState({ collections: Array.isArray(collections) ? collections : [] });
      });
    };

    // Reload items and collections when the logged-in user changes or guest mode is entered
    useEffect(() => {
      // Fire both loaders; setState updates happen in their async callbacks
      Promise.resolve(getItems(user.id)).then(items => {
        setItemState({ items: Array.isArray(items) ? items : [] });
      });
      if (user.id) {
        getCollections().then(collections => {
          setCollectionState({ collections: Array.isArray(collections) ? collections : [] });
        });
      } else {
        // Guest / logged-out: resolve the same way the server call would
        Promise.resolve([]).then(collections => {
          setCollectionState({ collections });
        });
      }
    }, [user.id, isGuest])

    const [ formState, setFormState ] = useState({
    title: "",
    description: "",
      price: "",
      urgency: "Nice to have",
      visibility: "private"
  });


  const boughtHandler = async (itemId) => {
    const item = itemState.items.find(i => i._id === itemId);
    if (!item) return;
    const updated = await updateItem({ ...item, bought: !item.bought });
    if (updated?.code !== 200) {
      // Not allowed so sync with the server instead of editing
      loadItems();
      return;
    }
    const items = itemState.items.map(i => i._id === itemId ? { ...i, bought: !i.bought } : i);
    setItemState({ items });
  };

  const deleteHandler = async (itemId) => {
    const res = await deleteItem(itemId);
    if (res.status !== 204) {
      // Delete rejected, sync with server
      loadItems();
      return;
    }
    setItemState({ items: itemState.items.filter(i => i._id !== itemId) });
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
      case "price":
          form.price = event.target.value;
          break;
      case "urgency":
        form.urgency = event.target.value;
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
    // Merge private items into the list of the logged-in user
    const newItem = await addItem(form);
    const merged = [newItem, ...(itemState.items || [])].filter(i => i && i._id);
    setItemState({ items: merged });
    setFormState({ title: "", description: "", price: "", urgency: "Nice to have", visibility: "private" });
  }

  // --- Collection handlers ---

  const handleCreateCollection = async (name) => {
    const result = await createCollection(name);
    if (result && result._id) {
      setCollectionState(prev => ({
        collections: [...prev.collections, result]
      }));
    }
    return result;
  };

  const handleDeleteCollection = async (collectionId) => {
    const res = await deleteCollection(collectionId);
    if (res.ok) {
      setCollectionState({
        collections: collectionState.collections.filter(c => c._id !== collectionId)
      });
    } else {
      loadCollections();
    }
  };

  const handleAddItemToCollection = async (collectionId, itemId) => {
    await addItemToCollection(collectionId, itemId);
    // Refresh from the server so populated item lists are accurate
    loadCollections();
  };

  const handleRemoveItemFromCollection = async (collectionId, itemId) => {
    await removeItemFromCollection(collectionId, itemId);
    loadCollections();
  };

  const handleRegisterSuccess = () => {
    setAuthView('login');
  };

  const handleLoginSuccess = (userId) => {
    setIsAuthenticated(true);
    setIsGuest(false);
    setUser({ id: userId });
    // The useEffect on user.id loads the user's items
  };

  const handleGuestMode = () => {
    // Browse public items only, with no user and no creation rights
    setIsGuest(true);
    setIsAuthenticated(true);
    setUser({ id: null });
    // Guests don't have collections, so loadCollections clears them
  };

  const handleLogout = () => {
    // Drop the token and return to the logged-out view
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setIsGuest(false);
    setUser({ id: null });
    setItemState({ items: [] });
    setCollectionState({ collections: [] });
    // useEffect reloads the public item list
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
              background: 'linear-gradient(135deg, #ff9800, #f57c00)',
              textAlign: 'center',
              color: 'white',
              padding: '20px',
              margin: '20px 0 40px 0',
              borderRadius: 2,
              fontWeight: 700,
              letterSpacing: 1
            }}
          >
            Someday
          </Typography>
        </Container>

        {authView === 'register' ? (
          <Register
            onRegisterSuccess={handleRegisterSuccess}
            onSwitchToLogin={() => setAuthView('login')}
            onGuest={handleGuestMode}
          />
        ) : (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onSwitchToRegister={() => setAuthView('register')}
            onGuest={handleGuestMode}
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
          background: 'linear-gradient(135deg, #ff9800, #f57c00)',
          textAlign: 'center',
          color: 'white',
          padding: '20px',
          margin: '20px 0 40px 0',
          borderRadius: 2,
          fontWeight: 700,
          letterSpacing: 1
        }}
        >
          Someday
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          {/* Guest and auth buttons */}
          {isGuest && (
            <Button
              variant="outlined"
              color="inherit"
              sx={{ borderColor: 'white', mr: 2 }}
              startIcon={<VisibilityIcon />}
              disabled
            >
              Guest mode
            </Button>
          )}
          <Button
            variant="outlined"
            color="inherit"
            sx={{ borderColor: 'white' }}
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            {isGuest ? 'Exit guest mode' : 'Log out'}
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
    {itemState.items.map((item) => (
      <Item
        title={item.title}
        description={item.description}
        price={item.price}
        urgency={item.urgency}
        bought={item.bought}
        visibility={item.visibility}
        key={item._id}
        markBought={isGuest ? undefined : () => boughtHandler(item._id)}
        deleteItem={isGuest ? undefined : () => deleteHandler(item._id)}
      />
    ))}
    {!isGuest && <AddItemForm formState={formState} submit={formSubmitHandler} change={formChangeHandler} />}
    {!isGuest && (
      <Collections
        collections={collectionState.collections}
        availableItems={itemState.items}
        onCreate={handleCreateCollection}
        onDelete={handleDeleteCollection}
        onAddItem={handleAddItemToCollection}
        onRemoveItem={handleRemoveItemFromCollection}
      />
    )}
  </Grid>
</Container>

<Container
  component="footer"
  sx={{
    borderTop: (theme) => `1px solid ${theme.palette.divider}`,
    my: 6,
    py: 6,
    background: 'linear-gradient(135deg, #ff9800, #f57c00)',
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
