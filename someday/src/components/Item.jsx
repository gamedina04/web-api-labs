import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';

const Item = (props) => {

        const id = props.key || props._id;

        return (
           <Grid 
           key={id}
           size={{ xs: 12, md: 4}}
           >
  <Card
    sx={{
      backgroundColor: props.bought ? '#fff3e0' : '#fff8f1',
      padding: '20px',
      height: '100%',
      display: 'flex',
      flexDirection: 'column' 
    }}
  >
    <CardHeader
    title={props.title}
    sx={{
        backgroundColor: '#ffe0b2',
        borderRadius: '3px',
        padding: '20px',
        textAlign: 'center',
        color: '#3e2723'
    }}
    />

    <CardContent>
        <Box
        sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'baseline',
            mb: 2,
            padding: '20px',
            flexGrow: 1
        }}
        >
            <Typography
            component="p"
            variant="subtitle2"
            color="text.primary"
            >
                {props.price !== undefined && props.price !== null
                ? `Price: $${props.price}`
                : 'Price: —'}
            </Typography>
        </Box>
        <Typography
        component="p"
        variant="subtitle1"
        align="center"
        sx={{ fontStyle: 'italic' }}
        >
            {props.description}
        </Typography>
        <Typography
        component="p"
        variant="subtitle2"
        align="center"
        >
            {props.urgency}
        </Typography>
        {props.visibility && (
            <Typography
            component="p"
            variant="subtitle2"
            align="center"
            sx={{ textTransform: 'capitalize' }}
            >
                {props.visibility}
            </Typography>
        )}
    </CardContent>

    <CardActions
    sx={{
        justifyContent: 'space-between',
        padding: '20px'
    }}
    >
        {props.markBought && (
        <Button
        variant="contained"
        size="small"
        color="success"
        onClick={props.markBought}
        endIcon={<CheckIcon />}
        >
            {props.bought ? 'Unbuy' : 'Bought'}
        </Button>
        )}
        {props.deleteItem && (
        <Button
        variant="contained"
        size="small"
        color="error"
        onClick={props.deleteItem}
        endIcon={<DeleteIcon />}
        >
            Delete
        </Button>
        )}
    </CardActions>
  </Card>
</Grid>
    );
};

export default Item;

