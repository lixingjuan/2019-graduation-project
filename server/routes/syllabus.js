let express = require('express'); //获取express框架
let router = express.Router();  //express框架可以拿到Router()
let mongoose = require('mongoose');   //获取mongoose插件
let Syllabus = require('../models/syllabus');   //Schedule是模型

//连接MongoDB数据库
mongoose.connect('mongodb://127.0.0.1:27017/memory',{ useNewUrlParser: true });

//查看MongoDB数据库是否链接成功
mongoose.connection.on("connected",function(){
  console.log("Syllabus successful")
});
mongoose.connection.on("error",function(){
  console.log("fail")
});
mongoose.connection.on("disconnected",function(){
  console.log("disconnected")
});

//修改课程信息
router.post('/save',function(req,res,next){
  let syllabusId = req.body.syllabusId;
  let syllabusTitle = req.body.syllabusTitle;
  let syllabusBase = req.body.syllabusBase;
  Syllabus.updateOne({syllabusId:syllabusId},{syllabusTitle:syllabusTitle,syllabusBase:syllabusBase},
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

//查询第一节课列表
router.get('/a',function (req,res,next) {
Syllabus.find({'syllabusId':{$gte: 'a1', $lte: 'a7'}},
  function(err,doc){ //Syllabus是模型，find是模型提供的api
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
          list_a:doc
        }
      })
    }
  }).sort({syllabusId:1})
});
// 查询第二节课列表
router.get('/b',function (req,res,next) {
Syllabus.find({'syllabusId':{$gte: 'b1', $lte: 'b7'}},
  function(err,doc){ //Syllabus是模型，find是模型提供的api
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
          list_b:doc
        }
      })
    }
  }).sort({syllabusId:1})
});

// 查询第三节课列表
router.get('/c',function (req,res,next) {
Syllabus.find({'syllabusId':{$gte: 'c1', $lte: 'c7'}},
  function(err,doc){ //Syllabus是模型，find是模型提供的api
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
          list_c:doc
        }
      })
    }
  }).sort({syllabusId:1})
});

// 查询第四节课列表
router.get('/d',function (req,res,next) {
Syllabus.find({'syllabusId':{$gte: 'd1', $lte: 'd7'}},
  function(err,doc){ //Syllabus是模型，find是模型提供的api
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
          list_d:doc
        }
      })
    }
  }).sort({syllabusId:1})
});

// 查询第五节课列表
router.get('/e',function (req,res,next) {
Syllabus.find({'syllabusId':{$gte: 'e1', $lte: 'e7'}},
  function(err,doc){ //Syllabus是模型，find是模型提供的api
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
          list_e:doc
        }
      })
    }
  }).sort({syllabusId:1})
});

// 路由输出
module.exports = router;



