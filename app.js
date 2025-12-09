// app.js
import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import cors from 'cors'; // 6) CORS middleware
import { fileURLToPath } from 'url';
import createError from 'http-errors';

import indexRouter from './src/routes/index.js';
import apiRouter from './src/routes/api.js';
import errorHandler from './src/utils/errorHandler.js'; // 6) Centralized Error Handling
import userController from './src/controllers/userController.js'; // To pass socket.io instance

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// View engine setup
app.set('views', path.join(__dirname, 'src', 'views'));
app.set('view engine', 'ejs');

// 6) Middleware setup
app.use(logger('dev')); // 6) Logging middleware
app.use(cors()); // Enable CORS
app.use(express.json()); // 6) Request parsing: application/json
app.use(express.urlencoded({ extended: false })); // Request parsing: application/x-www-form-urlencoded
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRouter);
app.use('/api', apiRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// 6) Error handling middleware
app.use(errorHandler);

// Function to attach Socket.io (used in bin/www)
app.set('initializeSocketIo', (ioInstance) => {
    // 4) Pass the socket.io instance to the controller for broadcasting
    userController.setSocketIo(ioInstance);
});

export default app;