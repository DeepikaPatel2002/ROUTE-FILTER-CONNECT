
const express = require('express');

const router = express.Router();

router.get('/',(req,res)=>{

    res.send("user List");
})

router.post('/',(req,res)=>{
    res.send("user created");
})

module.exports = router;