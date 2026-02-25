const User = require('../models/User');
const Product = require('../models/Product');
const { StatusCodes } = require('http-status-codes');

const adddata = async(req,res)=>{
    console.log(req.body)
    const user = await User.create(req.body);
    res.send(user);
}

const getdata = async(req,res)=>{
    const user = await User.find();
    console.log(StatusCodes.OK)
    // res.send(user);
    res.status(StatusCodes.OK).json({user:user});
}

const getbydb = async(req,res)=>{
    const user = await User.find();
    console.log(StatusCodes.OK)
    res.status(StatusCodes.OK).json({user:user});
}

// findOne by params.....
const findone = async(req,res)=>{
    console.log(req.params.id);
    return false;

    const user = await User.findOne({'_id':user_id});
    console.log(user)
    res.send(user);
}

// findOne by query.....
const findbyquery = async(req,res)=>{
    const user_id = req.query.id;
    const name = req.query.name;

    // const user = await User.findOne({'_id':user_id, 'first_name':name});

    // const user = await User.findOne({'_id':user_id, 'first_name':name, 'last_name': name});
    
    const user = await User.findOne({'_id':user_id, '$or': [{'first_name':name}, {'last_name':name}]});
    console.log(user)
    res.send(user);
}

const patchdata = async(req,res)=>{
    console.log(req.body);
    const user_id = req.body.id;
    const users = await User.findOneAndUpdate({'_id':user_id},{"first_name":req.body.first_name,"last_name":req.body.last_name,"email":req.body.myemail});
    const user = await User.findOne({'_id':user_id});
    console.log(user)
    res.send(user);
}

const deletesingle = async(req,res)=>{
    const user_id = req.query.id;
    console.log(user_id);
    const user = await User.deleteOne({'_id':user_id});
    console.log(user)
    res.send(user);
}

const deleteall = async(req,res)=>{
    // const user = await User.find();
    console.log(req.body);
    const users = await User.deleteMany(req.body);
    console.log(users);
    res.send("Deleted...");
}

// put data by req.body....
const putdata = async(req,res)=>{
    console.log(req.body);
    const user_id = req.body.id;
    const users = await User.findByIdAndUpdate({'_id':user_id},{"first_name":req.body.first_name,"last_name":req.body.last_name,"email":req.body.email});
    const user = await User.findOne({'_id':user_id});
    console.log(users);
    res.send(users);
}

// put data by passing id in params (in url)....
const putdatabyparms = async(req,res)=>{
    console.log(req.params.id);
    const user_id = req.body.id;
    const users = await User.findByIdAndUpdate(req.params.id,{"first_name":req.body.first_name,"last_name":req.body.last_name,"email":req.body.email});
    const user = await User.findOne({'_id':user_id});
    console.log(users);
    res.send(users);
}

const addproduct = async(req,res)=>{
    console.log(req.body)
    const product = await Product.create({"user_id":req.body.user_id,"product_name":req.body.product_name,"description":req.body.description,"amount":req.body.amount,"quantity":req.body.quantity});
    res.send(product);
}

const getallproduct = async(req,res)=>{
    const product = await Product.find();
    console.log(product)
    res.send(product);
}

const productbyuser = async(req,res)=>{
    const user_id = req.query.user_id;
    // const user_id = req.params.user_id;
    const product = await Product.find({"user_id":user_id});
    console.log(product)
    res.send(product);
}

// isme phle data find krega,,, then update krta h...   (or isme hamne id and user id dono find ki h)
const updateproduct = async(req,res)=>{
    const id = req.body.id;
    const user_id = req.body.user_id;
    const product = await Product.findOneAndUpdate({'_id':id,'user_id':user_id},{"product_name":req.body.product_name,"description":req.body.description,"amount":req.body.amount,"quantity":req.body.quantity});
    const added = await Product.findOne({'_id':id,'user_id':user_id});
    console.log(added);
    res.send(added);
}

const delete_one_product = async(req,res)=>{
    const id = req.query.id;
    console.log(id);
    const product = await Product.deleteOne({'_id':id});
    console.log(product);
    res.send(product);
}

const delete_all_product = async(req,res)=>{
    console.log(req.body);
    const product = await Product.deleteMany(req.body);
    console.log(product);
    res.send("Deleted...");
}

module.exports={
    adddata,
    getdata,
    getbydb,
    findone,
    findbyquery,
    patchdata,
    deletesingle,
    deleteall,
    putdata,
    putdatabyparms,
    addproduct,
    getallproduct,
    productbyuser,
    updateproduct,
    delete_one_product,
    delete_all_product
}