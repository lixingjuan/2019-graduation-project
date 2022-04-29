<template>
  <div>
    <nav-header v-text="pagePosition"></nav-header>
    <div id="main">
      <ul>
        <li><router-link to="/Syllabus">课程表</router-link></li>
        <li><router-link to="/Schedule">日程提醒</router-link></li>
        <li><router-link to="/Note">笔记</router-link></li>
      </ul>
    </div>
    <nav-footer></nav-footer>
  </div>
</template>
<style>
  #main ul{width:80%;margin: 0.2rem auto 0 auto;}
  #main ul li{height:2rem;line-height:2rem;border-radius: 10%;text-align: center;background-color: #c8ddee;opacity:0.6;margin-bottom: 0.2rem;}
  #main ul li a{font-size: 0.36rem;}
</style>
<script>
import './../assets/css/common.css'
import './../assets/js/jquery-3.3.1.min.js'
import './../assets/js/common.js'
import NavFooter from './../components/NavFooter.vue'
import NavHeader from './../components/NavHeader.vue'

export default{
  data () {
    return {
      msg: ' hello world!',
      pagePosition:'首页'
    }
  },
  components:{
    NavFooter:NavFooter,
    NavHeader
  }
}
</script>
