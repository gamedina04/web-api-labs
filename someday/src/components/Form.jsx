import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';

const AddItemForm = (props) => {

  return (
   <Box
   component="form"
   sx={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    m: '0 auto',
    '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
   }}
   onSubmit={props.submit}
   >
    <div>
      <TextField
        required
        id="outlined-required"
        name="title"
        label="Item"
        slotProps={{ inputLabel: { shrink: true } }}
        value={props.formState?.title || ""}
        onChange={(event) => props.change(event)}
      />
    </div>
    <div>
      <TextField
        name="price"
        label="Price"
        slotProps={{ inputLabel: { shrink: true } }}
        type="number"
        inputProps={{ min: 0, step: '0.01' }}
        value={props.formState?.price || ""}
        onChange={(event) => props.change(event)}
      />
    </div>
    <div>
      <TextField
        name="description"
        id="outlined-multiline-static"
        label="Notes"
        slotProps={{ inputLabel: { shrink: true } }}
        multiline
        rows={4}
        value={props.formState?.description || ""}
        onChange={(event) => props.change(event)}
      />
    </div>
    <div>
      <TextField
        name="urgency"
        id="outlined-urgency"
        label="Urgency"
        slotProps={{ inputLabel: { shrink: true } }}
        select
        value={props.formState?.urgency || "Nice to have"}
        onChange={(event) => props.change(event)}
      >
        <MenuItem value="Nice to have">Nice to have</MenuItem>
        <MenuItem value="Want">Want</MenuItem>
        <MenuItem value="Need">Need</MenuItem>
      </TextField>
    </div>
    <div>
      <TextField
        name="visibility"
        id="visibility"
        label="Visibility"
        slotProps={{ inputLabel: { shrink: true } }}
        select
        value={props.formState?.visibility || "private"}
        onChange={(event) => props.change(event)}
      >
        <MenuItem value="private">Private</MenuItem>
        <MenuItem value="public">Public</MenuItem>
      </TextField>
    </div>
    <div>
      <Button
      type="submit"
      variant="contained"
      color="primary"
      size="medium"
      sx={{
        m: 1,
        p: 1,
        width: '95%'
      }}
      >
        <AddIcon />
      </Button>
    </div>
    </Box>
  )
};

export default AddItemForm;
