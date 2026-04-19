const User = require('./User');
const Product = require('./Product');
const Category = require('./Category');

// Associations
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

module.exports = {
  User,
  Product,
  Category,
};
