const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
require('dotenv').config();

const swaggerDocument = YAML.load('./swagger.yaml');
const { sequelize, connectDB } = require('./config/db');

const app = express();

// Connect Database
connectDB();

// Sync Database
const { Category } = require('./models');
sequelize.sync({ alter: true }).then(async () => {
  console.log('Database synced');
  
  // Seed initial categories if empty
  const count = await Category.count();
  if (count === 0) {
    await Category.bulkCreate([
      { name: 'Electronics' },
      { name: 'Clothing' },
      { name: 'Home & Kitchen' },
      { name: 'Books' }
    ]);
    console.log('Initial categories seeded');
  }
}).catch(err => {
  console.error('Error syncing database:', err);
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
