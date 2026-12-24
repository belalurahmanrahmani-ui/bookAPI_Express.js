import {Router} from "express";
import { requiredApiKey } from "../../middlewares/requireApiKey.js";


const router = Router();

router.get("/health",(req,res)=>{
    res.json({satatus: "ok"})
})

router.use(requiredApiKey);
router.get("/whoami",(req,res)=>{
    res.json({userAgent:req.headers["user-agent"]})
})
export default router;