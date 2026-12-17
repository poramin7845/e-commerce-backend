const  Category = require('../db/category');

async function getCategories() {
    let categories = await Category.find();
    return categories.map((c) => c.toObject());
}

async function getCategory(id) {
    let category = await Category.findById(id);
    return category.toObject();
}

async function addCategory(model) {
 let category = new Category({
    name:model.name,
 });
 await category.save();
 return category.toObject();
 }

async function updateCategory(id, model) {
    await Category.findByIdAndUpdate(id, model);
    return;
}

async function deleteCategory(id) {
    await Category.findByIdAndDelete(id);
    return;
}

module.exports = {
    addCategory,
    updateCategory,
    deleteCategory,
    getCategories,
    getCategory
};

