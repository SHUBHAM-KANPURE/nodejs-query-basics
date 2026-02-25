const Users = require('../models/Users');

const register = async(req, res)=>{
    const { first_name, last_name, mobile, email, DOB, Gender, password} = req.body;
    if (!first_name || !last_name || !mobile || !email || !DOB || !Gender || !password){
        res.send('Please provide all values');
        return
    }
    const user = await Users.create(req.body);
    // const tokenUser = createJWT(user);
    res.send({ user: user });
}

const login = async(req, res)=>{
    const email = req.query.email;
    const password = req.query.password;
    const user = await Users.findOne({'email':email, 'password':password});
    console.log(user)
    res.send(user);
}

module.exports={
    register,
    login
}