// src/routes/index.js
import express from 'express';
import userService from '../services/userService.js';

const router = express.Router();

/* 5) GET /: Home page - User list. */
router.get('/', async function(req, res, next) {
  try {
    // Fetch initial list for EJS view
    const users = await userService.findAllUsers();
    res.render('index', { 
      title: 'Real-time User List',
      users: users 
    });
  } catch (error) {
    next(error);
  }
});

/* 5) GET /register: Registration form page. */
router.get('/register', function(req, res, next) {
  res.render('register', { title: 'Register New User' });
});

/* 3) /api/docs: Simple OpenAPI docs route. */
// (Assuming you have swagger.yaml in the root - details omitted for space)
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';

// If you create a swagger.yaml file
// const swaggerDocument = YAML.load('./swagger.yaml'); 
// router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

export default router;