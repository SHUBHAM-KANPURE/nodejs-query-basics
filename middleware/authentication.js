const {isTokenValid} = require('../utils/jwt');
const authenticateUser = async (req, res, next)=>{
    
    const Header = req.headers.authorization

    if (!Header || !Header.startsWith('Bearer ')) {
        // throw new CustomError.Error('Authentication Invalid');
        res.send("Authentication Invalid");
    }

    const token = Header.split(' ')[1]

    try {
        const { Id, first_name} = isTokenValid({ token });
        req.user = { Id, first_name };
        next();
    } catch (error) {
        // throw new CustomError.Error('Authentication Invalid');
        res.send("Authentication Invalid...");
    }
}

module.exports = {
    authenticateUser
}

