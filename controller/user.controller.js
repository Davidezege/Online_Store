const userService = require('../service/user.service')

const requestAccountDeletion = async (req, res) => {
    const userId = req.user._id;

    try {
        await userService.requestAccountDeletion(userId);
        return res.status(200).json({message: 'A deletion token have been sent to your Email'})

    } catch (error) {
        console.log(error)
        return res.status(400).json({error: error.message});
    }
}

const verifyAccountDeletion = async (req, res) => {
    
    try {
        const {email, code} = req.body
        if(!email || !code) {
            res.status(400).json({message: "Invalid Credentials"});
        }

        await userService.ver_AccountDeletion(email, code)
        return res.status(200).json({
            message: 'TOKEN VERIFIED SUCCESSFULLY',
            next: 'Enter Your Name and Email Address to Confirm the Account Deletion',
            at: '/confirmAccountDeletion'
        });

    } catch (error) {
        return res.status(400).json({error: error.message});
    }
}

module.exports = {requestAccountDeletion, verifyAccountDeletion}