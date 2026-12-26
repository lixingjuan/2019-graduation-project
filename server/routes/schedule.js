let express = require('express'); //获取express框架
let router = express.Router();  //express框架可以拿到Router()
let mongoose = require('mongoose');   //获取mongoose插件
let Schedule = require('../models/schedule');   //Schedule是模型

//连接MongoDB数据库
mongoose.connect('mongodb://127.0.0.1:27017/memory',{ useNewUrlParser: true });

//查看MongoDB数据库是否链接成功
mongoose.connection.on("connected",function(){
  console.log("successful")
});
mongoose.connection.on("error",function(){
  console.log("fail")
});
mongoose.connection.on("disconnected",function(){
  console.log("disconnected")
});

//查询行程列表
router.get('/',function (req,res,next) {
  Schedule.find({},function(err,doc){ //Schedule是模型，find是模型提供的api
    if(err) {
      res.json({
        status: '1',
        msg: err.message
      })
    }else{
      res.json({
        status:'0',
        msg:'',
        result:{
          count:doc.length,
          list:doc
        }
      })
    }
  })
});



// 更新行程记录
router.post("/saveAdd",function(req,res,next){
  let scheduleId = req.body.scheduleId;
  let scheduleTitle = req.body.scheduleTitle;
  let scheduleTime = req.body.scheduleTime;
  let scheduleContent = req.body.scheduleContent;
  //下面这个Schedule是一个模型，就是使用mongoose简化了mongodb操作的东西
  
  Schedule.create({scheduleTitle:scheduleTilte,
    scheduleTime:scheduleTime,scheduleContent:scheduleContent},
    function(err,doc){
    if(err){
      res.json({
        status:'1',
        msg:err.message,
        result:''
      })
    } else{
      res.json({
        status:'0',
        msg:'',
        result:'sup'
      })
    }
  })
})

//更新用户行程列表
router.post("/updateSchedule",function(req,res,next){
  let scheduleId = req.body.scheduleId;
  let scheduleContent = req.body.scheduleContent;
  //下面这个Schedule是一个模型，就是使用mongoose简化了mongodb操作的东西
  Schedule.updateOne({scheduleId:scheduleId},
    {scheduleContent:scheduleContent},
    function(err,doc){
    if(err){
      res.json({
        status:'1',
        msg:err.message,
        result:''
      })
    } else{
      res.json({
        status:'0',
        msg:'',
        result:'sup'
      })
    }
  })
})



// 路由输出
module.exports = router;

