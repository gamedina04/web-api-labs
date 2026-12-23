import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ListItem from '@mui/material/ListItem';
import Collapse from '@mui/material/Collapse';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import ListIcon from '@mui/icons-material/List';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import IndeterminateCheckBoxIcon from '@mui/icons-material/IndeterminateCheckBox';

const Collections = (props) => {
    const [newName, setNewName] = useState('');
    const [newVisibility, setNewVisibility] = useState('private');
    const [creating, setCreating] = useState(false);
    const [expanded, setExpanded] = useState({});
    // Guests may not add items so the add-to-collection select stays disabled
    const canAddItems = !!props.availableItems;

    // Only items with the same privacy as the collection can be added to it
    const itemsForVisibility = (visibility) => {
        const items = Array.isArray(props.availableItems) ? props.availableItems : [];
        return items.filter((item) => (item.visibility || 'private') === visibility);
    };

    const toggleExpand = (id) => {
        setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleCreate = async (event) => {
        event.preventDefault();
        const name = newName.trim();
        if (!name || creating) return;
        setCreating(true);
        const result = await props.onCreate(name, newVisibility);
        setCreating(false);
        if (result && result.code === 201) {
            setNewName('');
        }
    };

    const collections = Array.isArray(props.collections) ? props.collections : [];

    return (
        <Box
            sx={{
                maxWidth: 420,
                mx: 'auto',
                width: '100%',
                mb: 4,
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <ListIcon color="primary" />
                <Typography variant="h6">Collections</Typography>
            </Box>

            {/* Create new collection (logged-in users only) */}
            <Box
                component={props.onCreate ? 'form' : 'div'}
                onSubmit={handleCreate}
                sx={{ display: 'flex', gap: 1, mb: 2, visibility: props.onCreate ? 'visible' : 'hidden' }}
            >
                <TextField
                    size="small"
                    label="New collection"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Home, Gifts, Travel"
                    sx={{ flexGrow: 1 }}
                    slotProps={{ inputLabel: { shrink: true } }}
                />
                <TextField
                    size="small"
                    select
                    label="Visibility"
                    value={newVisibility}
                    onChange={(e) => setNewVisibility(e.target.value)}
                    slotProps={{ inputLabel: { shrink: true } }}
                    sx={{ width: 120 }}
                >
                    <MenuItem value="private">Private</MenuItem>
                    <MenuItem value="public">Public</MenuItem>
                </TextField>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={creating || !newName.trim()}
                    sx={{ minWidth: 'auto', px: 2 }}
                >
                    <AddIcon />
                </Button>
            </Box>

            {collections.length === 0 && (
                <Typography variant="body2" color="text.secondary" align="center">
                    No collections yet. Create one above and start grouping your items.
                </Typography>
            )}

            {collections.map((collection) => {
                const isOpen = !!expanded[collection._id];
                const items = Array.isArray(collection.items) ? collection.items : [];
                return (
                    <Box key={collection._id}>
                        <ListItem
                            disableGutters
                            secondaryAction={
                                props.onDelete ? (
                                    <IconButton
                                        aria-label={`Delete ${collection.name}`}
                                        onClick={() => props.onDelete(collection._id)}
                                    >
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                ) : null
                            }
                            sx={{
                                borderRadius: 2,
                                bgcolor: '#ffe0b2',
                                mb: 1,
                                px: 2,
                                py: 0.5
                            }}
                        >
                            <Box
                                sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%', cursor: 'pointer' }}
                                onClick={() => toggleExpand(collection._id)}
                            >
                                {isOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                                <Typography sx={{ flexGrow: 1, fontWeight: 500 }}>
                                    {collection.name}
                                </Typography>
                                {collection.visibility === 'public' && (
                                    <Chip size="small" label="Public" color="success" variant="outlined" />
                                )}
                                <Chip
                                    size="small"
                                    label={items.length}
                                    color="primary"
                                    sx={{ fontWeight: 600 }}
                                />
                            </Box>
                            <Collapse in={isOpen} sx={{ width: '100%' }}>
                                <Box sx={{ pt: 1, pb: 1 }}>
                                    {items.length === 0 && (
                                        <Typography variant="body2" color="text.secondary">
                                            Empty: add items below.
                                        </Typography>
                                    )}
                                    {items.map((item) => (
                                        <Box
                                            key={item._id}
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                py: 0.25
                                            }}
                                        >
                                            <Typography variant="body2">{item.title}</Typography>
                                            {props.onRemoveItem && (
                                                <IconButton
                                                    size="small"
                                                    aria-label={`Remove ${item.title} from ${collection.name}`}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        props.onRemoveItem(collection._id, item._id);
                                                    }}
                                                >
                                                    <IndeterminateCheckBoxIcon fontSize="small" />
                                                </IconButton>
                                            )}
                                        </Box>
                                    ))}
                                    {canAddItems && (() => {
                                        // Only items with matching privacy can join the collection
                                        const eligible = itemsForVisibility(collection.visibility || 'private');
                                        return (
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                                                <TextField
                                                    size="small"
                                                    select
                                                    label={`Add ${collection.visibility || 'private'} item`}
                                                    value=""
                                                    onChange={(e) => {
                                                        props.onAddItem(collection._id, e.target.value);
                                                    }}
                                                    sx={{ flexGrow: 1 }}
                                                >
                                                    {eligible.length === 0 && (
                                                        <MenuItem value="" disabled>
                                                            No {(collection.visibility || 'private')} items available
                                                        </MenuItem>
                                                    )}
                                                    {eligible.map((item) => (
                                                        <MenuItem key={item._id} value={item._id}>
                                                            {item.title}
                                                        </MenuItem>
                                                    ))}
                                                </TextField>
                                            </Box>
                                        );
                                    })()}
                                </Box>
                            </Collapse>
                        </ListItem>
                    </Box>
                );
            })}
        </Box>
    );
};

export default Collections;