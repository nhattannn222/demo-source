const { Product, Category } = require('../models');

exports.getProducts = async (req, res) => {
  const { categoryId } = req.query;
  try {
    const where = {};
    if (categoryId) {
      where.categoryId = categoryId;
    }
    const products = await Product.findAll({
      where,
      include: [{ model: Category, as: 'category', attributes: ['name'] }]
    });
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.createProduct = async (req, res) => { //req: request res: response
  const { name, price, description, image_url, categoryId } = req.body;
  try {
    const newProduct = await Product.create({
      name,
      price,
      description,
      image_url,
      categoryId,
    });
    res.json(newProduct);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.updateProduct = async (req, res) => {
  const { name, price, description, image_url, categoryId } = req.body;
  try {
    let product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Product not found' });

    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;
    product.image_url = image_url || product.image_url;
    product.categoryId = categoryId || product.categoryId;

    await product.save();
    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Product not found' });

    await product.destroy();
    res.json({ msg: 'Product removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
