const express = require('express');

// express me sbhi routes ko add krne k liye.....
const router = express.Router();
const {adddata, getdata, getbydb, findone, findbyquery, patchdata, deletesingle, deleteall, putdata, putdatabyparms} = require('../controllers/userController');
const {addproduct, getallproduct, productbyuser, updateproduct, delete_one_product, delete_all_product} = require('../controllers/userController');

const {authenticateUser,} = require('../middleware/authentication');

router.post('/adduser', adddata);
router.get('/getuser', getdata);

// get by db.collection
router.get('/getbydb', getbydb);

// findOne by params.....
router.get('/findone/:id', findone);

// findOne by query.....
router.get('/findonedata', findbyquery);

router.patch('/patchdata', patchdata);

router.delete('/deletesingle', deletesingle);

router.delete('/deleteall', deleteall);

// put data by req.body....
router.put('/putdata', putdata);

// put data by passing id in params (in url)....
router.put('/putdatabyparms/:id', putdatabyparms);

router.post('/addproduct', addproduct);

router.get('/getallproduct', getallproduct);

router.get('/productbyuser', productbyuser);

router.put('/updateproduct', updateproduct);

router.delete('/delete_one_product', delete_one_product);

router.delete('/delete_all_product', delete_all_product);

// authentication......loginbyauth
router.get('/getbyauth', authenticateUser, findbyquery);

router.get('/loginbyauth', findbyquery);

module.exports = router;