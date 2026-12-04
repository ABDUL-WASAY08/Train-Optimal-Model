const  express=require("express");
const {GetPublicPortfolio,GetAllDevelopers,GetportfolioUrl}= require("../controller/getPublicPortfolioByUsername")
const router=express.Router();
router.get("/getprofile",GetportfolioUrl );
router.get("/developers", GetAllDevelopers);
router.get("/portfolio/:username", GetPublicPortfolio);
module.exports= router