const Order = require("../Order");

exports.createOrder = async (req, res, next) => {
    try {
        const order = await Order.create(req.body);
        res.status(201).json(order);
    } catch (error) {
        next(error);
    }
};

exports.getOrders = async (req, res, next) => {
    try {
        const orders = await Order.find().populate("userId products.productId");
        res.json(orders);
    } catch (error) {
        next(error);
    }
};