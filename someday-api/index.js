import dotenv from 'dotenv';
import express from 'express';
import itemsListRouter from './api/items/itemsListRouter';
import itemsRouter from './api/items';
import collectionsListRouter from './api/collections/collectionsListRouter';
import collectionsRouter from './api/collections';
import usersRouter from './api/users';
import './db';
import cors from 'cors';
import authenticate from './authenticate';


dotenv.config();

const errHandler = (err, req, res, next) => {
  /* if the error in development then send stack trace to display whole error,
  if it's in production then just send error message  */
  if(process.env.NODE_ENV === 'production') {
    return res.status(500).send(`Something went wrong!`);
  }
  res.status(500).send(`Hey!! You caught the error 👍👍. Here's the details: ${err.stack} `);
};

const app = express();

const port = process.env.PORT;

// Enable CORS for all requests
app.use(cors());

app.use(express.json());

// APIs before static files so JSON errors don't eat it up with a static index.html
// Listing works without a token but edits still require authentication
app.use('/api/items', itemsListRouter);
app.use('/api/items', authenticate, itemsRouter);
// GET /api/collections works without a token (guests see public collections only)
app.use('/api/collections', collectionsListRouter);
app.use('/api/collections', authenticate, collectionsRouter);
app.use('/api/users', usersRouter);

app.use(express.static('public'));

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});
