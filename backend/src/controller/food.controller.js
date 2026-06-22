const foodModel = require("../model/food.model")
const storageServices = require("../services/storage.services")
const likemodel = require("../model/like.model")
const savemodel = require("../model/save.model")
const {v4: uuid} = require("uuid")

async function createFood(req , res) {
    const fileuploadResult = await storageServices.uploadFile(req.file.buffer, uuid())
    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileuploadResult.url,
        foodPartner: req.foodPartner._id
    })
    
    res.status(201).json({message:"food item created", food : foodItem })
}

async function getFoodItems(req, res) {
  const { partnerId } = req.query
  const filter = partnerId ? { foodPartner: partnerId } : {}
  const foodItems = await foodModel.find(filter)
  res.status(200).json({ message: "food items fetched successfully", foodItems })
}

async function likefood(req, res) {

  try {
    const { foodId } = req.body   
    const user = req.user

    const isAlreadyLike = await likemodel.findOne({
      user: user._id,
      food: foodId
    })

    if (isAlreadyLike) {
      await likemodel.deleteOne({ user: user._id, food: foodId })
      await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } })  
      return res.status(200).json({ message: "food unliked successfully" })   
    }

    const like = await likemodel.create({ user: user._id, food: foodId })
    await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } })     
    return res.status(201).json({ message: "food liked successfully", like })

  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

async function savefood(req, res) {
  try {
    const { foodId } = req.body   
    const user = req.user

    const isAlreadySaved = await savemodel.findOne({
      user: user._id,
      food: foodId
    })

    if (isAlreadySaved) {
      await savemodel.deleteOne({ user: user._id, food: foodId })
      await foodModel.findByIdAndUpdate(foodId, { $inc: { saveCount: -1 } })  
      return res.status(200).json({ message: "food unsaved successfully" })   
    }

    const save = await savemodel.create({ user: user._id, food: foodId })
    await foodModel.findByIdAndUpdate(foodId, { $inc: { saveCount: 1 } })     
    return res.status(201).json({ message: "food saved successfully", save })

  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

async function getLikedItems(req, res) {
  try {
    const likedItems = await likemodel.find({ user: req.user._id })
    res.status(200).json({ likedItems })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

async function getSavedItems(req, res) {
  try {
    const savedItems = await savemodel.find({ user: req.user._id }).populate("food")
    res.status(200).json({ savedItems })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports={
    createFood,
    getFoodItems,
    likefood,
    savefood,
    getLikedItems,
    getSavedItems
}