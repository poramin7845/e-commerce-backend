const express = require('express');
const router = express.Router();
const {
    getNewProducts, getFeaturedProducts
} = require("../handlers/product-handler");
const { getCategories } = require('../handlers/category-handler');


router.get("/new-products", async (_req, res) => {
    let products = await getNewProducts();
    res.send(products);
});

router.get("/featured-products", async (_req, res) => {
    let products = await getFeaturedProducts();
    res.send(products);
})

router.get("/categories", async (_req, res) => {
    let categories = await getCategories();
    res.send(categories);
})

module.exports = router;