// src/utils/errorHandler.js
import createError from 'http-errors';

// 6) Centralized Error Handling Middleware
const errorHandler = (err, req, res, next) => {
    // Set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // Determine status code
    const status = err.status || 
                   (err.name === 'ValidationError' ? 400 : // Common Mongoose/Joi Validation Error
                    err.name === 'PrismaClientKnownRequestError' && err.code === 'P2025' ? 404 : // Not found by ID
                    err.status || 500); 

    // Log the error (can be replaced by a more robust logger like Winston)
    console.error(`Error ${status}: ${err.message}`);

    // Send the error response as JSON for API routes
    if (req.originalUrl.startsWith('/api')) {
        return res.status(status).json({
            message: err.message,
            error: res.locals.error
        });
    }
    
    // Render the error page for view routes
    res.status(status);
    res.render('error');
};

export default errorHandler;