const { Category } = require('../models');

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.createCategory = async (req, res) => {
  const { name } = req.body;
  try {
    let category = await Category.findOne({ where: { name } });
    if (category) {
      return res.status(400).json({ msg: 'Category already exists' });
    }
    category = await Category.create({ name });
    res.json(category);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
