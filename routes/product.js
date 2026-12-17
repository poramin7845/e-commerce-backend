const express = require("express");
const router = express.Router();
const { 
    addProduct,updateProduct,deleteProduct,getAllProducts,getProduct
} = require("../handlers/product-handler");

router.post("/",async (req, res) =>{
    let model = req.body;
    let product = await addProduct(model);
    res.send(product);
});

router.put("/:id",async(req,res)=>{
    let id = req.params["id"];
    let model = req.body;

    await updateProduct(id,model);
    res.send({message:"updated"});

});

router.delete("/:id",async(req,res)=>{
    let id = req.params["id"];

    await deleteProduct(id);
    res.send({message:"deleted"});

});

router.get("/", async (_req, res) => {
    let products = await getAllProducts();
    res.send(products);
});

router.get("/:id", async (req, res) => {
    let id = req.params["id"];
    let products = await getProduct(id);
    res.send(products);
});

module.exports=router;