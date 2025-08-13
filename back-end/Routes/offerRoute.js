const express=require("express");
const router=express.Router();
const { protect, adminOnly } = require("../Middleware/auth");
const {getAllOffers,createOffer,updateOffer,deleteOffer,subcription,saveSubcription}=require("../Controllers/offerController")
router.get("/getALloffers",getAllOffers);
router.post("/createOffer",protect, adminOnly,createOffer);
router.put("/update/:id",protect, adminOnly,updateOffer);
router.delete("/delete/:id",protect, adminOnly,deleteOffer)
router.post('/subscribe',protect,subcription)
router.get('/saveSubscribe',saveSubcription)
module.exports=router