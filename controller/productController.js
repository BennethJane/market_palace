
const product = require('../models/product');
const productModel=require('../models/product');
const fs = require('fs')

exports.addProduct=async(req,res)=>{
    try {
        const {productName,description,price}=req.body;
        const productData={
            productName,
            description,
            image:req.file.path,
            price
        };

        const product = await productModel.create(productData);

        res.status(201).json({
            message:'product added successfully',
            data:product
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}

exports.updateProduct=async(req,res)=> {
    try {
        const {id}=req.params;
        const{productName,description,price}=req.body;

        const product=productModel.findByPk(id);
        if(!product){
            return res.status(404).json({
                message:'product not found'
            })
        }
        const productData={
            productName,
            description,
            price,
        }
        // check if a new file is been uploaded
        if(req.file){
            // check if the old file exists
            const oldImageExist=fs.existsSync(product.image);
            if(oldImageExist){
                // delete the old file and update the new file into the product object
           productData.image=req.file.path;
           fs.unlinkSync(product.image)    
            }
            
        }
       const updatedProduct= await productModel.update(productData,{where:{id}})

    //    send a message response
      res.status(200).json({
        message:'product updated successfully',
        data:updatedProduct
      })

    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}

exports.getOneProduct=async(req,res)=>{
    try {
       const {id}=req.params;

    const product = await productModel.findByPk(id);
    if(!product){

        return res.status(400).json({
           message:'product not found' 
        })
    }
    // sends a success response
    res.status(200).json({
        message:'product found',
        product
    })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }

}

exports.getAllProducts=async(req,res)=>{
    try {
        const products=await productModel.findAll()

        res.status(200).json({
       message:'All product found successfully',
       data:products
        });


    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }
}

exports.deleteAllProduct=async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}

exports.deleteOneProduct=async(req,res)=>{
    try {
        const {id} = req.params
     if(!id)
        res.status(404).json({
        message:'product not found'
    })
     const product=await productModel.destroy({where:{id}

     })
     res.status(200).json({
        message:'product deleted succesfully'

     })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })

        
    }
}


