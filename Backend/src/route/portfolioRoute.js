const  express=require("express");
const {GetPublicPortfolio,GetAllDevelopers,GetportfolioUrl,RecordPortfolioView}= require("../controller/getPublicPortfolioByUsername")
const router=express.Router();
router.get("/getprofile",GetportfolioUrl );
router.get("/developers", GetAllDevelopers);
router.post("/portfolio/:username/view", RecordPortfolioView);
router.get("/portfolio/:username", GetPublicPortfolio);
module.exports= router