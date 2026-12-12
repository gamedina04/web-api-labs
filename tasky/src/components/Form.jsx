import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';

const AddTaskForm = (props) => {

  return (
   <Box
   component="form"
   sx={{
    '& .MuiOutlinedInput-root': { m: 1, width: '30ch' }, 
   }}
   onSubmit={props.submit}
   >
    <div>
      <TextField
        required
        id="outlined-required"
        name="title"
        label="Task Title"
        slotProps={{ inputLabel: { shrink: true } }}
        value={props.formState?.title || ""}
        onChange={(event) => props.change(event)}
      />
    </div>
    <div>
      <TextField
        required
        name="deadline"
        label="Deadline"
        slotProps={{ inputLabel: { shrink: true } }}
        type="date"
        value={props.formState?.deadline || ""}
        onChange={(event) => props.change(event)}
      />
    </div>
    <div>
      <TextField
        name="description"
        id="outlined-multiline-static"
        label="Task Details"
        slotProps={{ inputLabel: { shrink: true } }}
        multiline
        rows={4}
        value={props.formState?.description || ""}
        onChange={(event) => props.change(event)}
      />
    </div>
    <div>
      <TextField
        name="priority"
        id="outlined-priority"
        label="Priority"
        slotProps={{ inputLabel: { shrink: true } }}
        select
        value={props.formState?.priority || "Low"}
        onChange={(event) => props.change(event)}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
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
        <option value="private">Private</option>
        <option value="public">Public</option>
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

export default AddTaskForm;
