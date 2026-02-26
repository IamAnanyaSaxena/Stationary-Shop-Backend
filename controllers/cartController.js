const Cart = require("../Cart");

exports.addToCart = async (req, res, next) => {
    try {
        const cart = await Cart.create(req.body);
        res.status(201).json(cart);
    } catch (error) {
        next(error);
    }
};

exports.getCart = async (req, res, next) => {
    try {
        const cart = await Cart.find().populate("userId products.productId");
        res.json(cart);
    } catch (error) {
        next(error);
    }
};