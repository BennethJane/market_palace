const express=require('express');
const router=express.Router();
const{addProduct, updateProduct, getOneProduct, getAllProducts, deleteOneProduct}=require('../controller/productController')
const upload=require('../middleware/multer')


router.post('/add.product', upload.single('image'),addProduct)

router.patch('/update.product/:id',upload.single('image'),updateProduct)

router.get('/get.product/:id',getOneProduct)

router.get('/all.products',getAllProducts)

router.delete('/delete.product/:id',deleteOneProduct)

module.exports=router
