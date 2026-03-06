const express=require("express");
const axios=require("axios");
const Sentiment = require("sentiment");
const { $Size } = require("sift");
const sentiment=new Sentiment();
require('dotenv').config();

const router=express.Router();
function detectMood(text){
    const score=sentiment.analyze(text).score
    if(score>2){
        return "happy";
    }
    if(score<2){
        return "sad";
    }
    return "relaxed";

}
router.post("/" ,async(req,res)=>{
    const mood=detectMood(req.body.text);
    const YT_API=process.env.API_KEY;

    const query={
        happy:"Lungi Dance song",
        sad:"ramesh aravind song",
        relaxed:"Gaalipata Songs"
    }

    const url=`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query[mood]}&key=${YT_API}&type=video&maxResults=5`;
    const response=await axios.get(url);
    res.json(response.data.items);
});
module.exports=router;