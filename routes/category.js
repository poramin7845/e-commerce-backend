const express = require('express');
const router = express.Router();
const { 
    addCategory, 
    updateCategory, 
    deleteCategory,
    getCategories,
    getCategory 
} = require("../handlers/category-handler");



router.post("", async (req, res) => {
    let model = req.body;

    let result = await addCategory(model);
    res.send(result);
});

router.put("/:id", async (req, res) => {
    let model = req.body;
    let id = req.params["id"];
    await updateCategory(id, model);
    res.send("Category updated successfully");
});

router.delete("/:id", async (req, res) => {
    let id = req.params["id"];
    await deleteCategory(id);
    res.send("Category deleted successfully");
});
router.get("", async (_req, res) => {
    let result = await getCategories();
    res.send(result);
});

router.get("/:id", async (req, res) => {
    let id = req.params["id"];
    let result = await getCategory(id);
    res.send(result); 
});

module.exports = router;
