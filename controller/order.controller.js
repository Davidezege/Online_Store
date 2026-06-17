const orderService = require('../service/order.service')

const placeOrder = async(req, res) => {
     try{
        const userId = req.user._id;

        const result = await orderService.placeOrder(userId);
        res.status(201).json({
            message: "Order placed successfully",
            order: result,
        })
     }catch(error){
            res.status(500).json({message: error.message || "Server error"})
     }
}

const confirmOrder = async (req, res) => {
    try {
        const {transaction_id} = req.query;

        if(!transaction_id) res.status(400).json({message: "Transaction Id is Required"})

        const order = await orderService.confirmOrder(transaction_id);

        res.status(200).json({
            message: `Order ${order.status === "completed" ? "Confirmed" : "Failed"}`,
            data: order
        })

        if(order.status === 'completed') {
            return res.redirect(`${process.env.FRONTEND_URL}/payment-failed?orderId=${order._id}`)
        }
    } catch (error) {
        res.status(500).json({message: error.message || "server error"});
    }
}

const getOrders = async (req, res) => {
    try {
        const userId = req.user._id;
        const order = await orderService.getOrders(userId);

        res.status(200).json({
            message: "We are one family"
        })
    } catch(error) {
        res.status(500).json({message: error.message || "server error"});
    }
}

module.exports = {placeOrder, confirmOrder, getOrders}