<template>
  <div>
    <nav-header v-text="pagePosition"></nav-header>
    <nav><a href="javascript:void(0);" @click = "addItem()">添加</a></nav>
    <ul id="ScheduleMain">
      <li
       v-for="(item,index) in scheduleList"
      @click = "showItem(item)">
        <a href="javascript:void(0);">
          <p class="xc">{{item.scheduleContent}}</p>
          <p class="time">{{item.scheduleTime}}</p>
        </a>
      </li>
    </ul>
    <schedule-modal v-bind:mdShow="mdShow" v-on:close="closeModal">
      <input slot="scheduleTitle" type="text" name="" id="scheduleTitle" v-model="scheduleTitle">
      <input slot="scheduleTime" type="text" name="" id="scheduleTime" v-model="scheduleTime">
      <textarea slot="message" ref="newScheduleContent" v-model="scheduleContent"></textarea>
      <div slot="btnGroup">
        <button @click="closeModal" id="closeModal">关闭窗口</button>
        <button @click="saveAdd(scheduleContent)" id="addModal" v-bind:class="{'addBtnHide':addBtnHide}">添加事件</button>
        <button @click="saveModify(scheduleContent)" id="saveModal" v-bind:class="{'modifyBtnHide':modifyBtnHide}">保存修改</button>
      </div>
    </schedule-modal>
    <nav-footer></nav-footer>
  </div>
</template>
<style>
nav{height:0.8rem;line-height:0.8rem;}
nav a{font-size: 0.3rem;color:#000;}
#ScheduleMain li{border-bottom:0.01rem dashed #999;height: 0.5rem;line-height: 0.5rem;}
#ScheduleMain li a{width:100%;display:flex;color:#000;}
#ScheduleMain li .xc{flex:2;padding-left:0.2rem;}
#ScheduleMain li .time{flex:1;}
schedule-modal{display: none;}
/*模态框样式*/
#modalWrap{display: none;width:90%;height: 5rem;margin:0 auto;border-radius: 0.2rem;position:fixed;top:1.5rem;left: 5%;background-color:rgba(136,183,201,0.5) !important;}
#modalInnerWrap{width: 100%;height: 100%;border-radius: 0.2rem;display:flex;flex-direction: column;}
#modalWrap>div{width: 100%;margin:0 auto;justify-content: space-between;}
.confirm-tips{height: 80%;border-top-right-radius: 0.2rem;border-top-left-radius: 0.2rem;}
.btn-wrap{height:0.8rem;display:flex;justify-content:space-around;}
#closeModal,#addModal,#saveModal{width: 1.3rem;height: 0.6rem;}
textarea{width: 95%;height: 50%;font-size: 0.3rem;display: block;margin:0.2rem auto;border: #51658a solid 0.01rem;border--radius: 0.1rem;text-indent: 0.4rem;overflow: scroll;background-color: rgba(255,255,255,0.8);}
#scheduleTitle,#scheduleTime{width: 95%;height: 18%;display: block;margin: 0.2rem auto;border: #51658a solid 0.01rem;border--radius: 0.1rem;text-indent: 0.4rem;background-color: rgba(255,255,255,0.8);}
.md-show{width:5rem;border:0.01rem solid #2c3e50;margin:0 auto;}
.addBtnHide,.modifyBtnHide{display: none;}
</style>
<script>
  import './../assets/css/common.css'
  import './../assets/js/jquery-3.3.1.min.js'
  import './../assets/js/common.js'
  import NavFooter from './../components/NavFooter.vue'
  import NavHeader from './../components/NavHeader.vue'
  import scheduleModal from './../components/scheduleModal.vue'
  import axios from 'axios'

  export default{
    data () {
      return {
        pagePosition:'行程',
        scheduleList:[],
        mdShow:false,
        scheduleTitle:'',
        scheduleTime:'',
        scheduleContent:'',
        scheduleId:'',
        newScheduleContent:'',
        addBtnHide:true,
        modifyBtnHide:true
      }
    },
    components:{
      NavFooter:NavFooter,
      NavHeader:NavHeader,
      scheduleModal:scheduleModal
    },
    mounted(){
      axios.get("/schedule").then((response)=>{
        let res = response.data;
        if(res.status === "0"){
          this.scheduleList = res.result.list;
        }else{
          this.scheduleList = [];
        }
      })
    },
    update(){
      console.log("this.scheduleTitle是："+this.scheduleTitle)
    },
    methods:{
      init(){
        axios.get("/schedule").then((response)=>{
          let res = response.data;
          this.scheduleList = res.result;
        })
      },
      addItem(){        // 点击"添加"按钮触发添加记录事件，弹出模态框
        this.mdShow = true;
        this.addBtnHide = false;
        this.modifyBtnHide = true;
        
      },
      showItem(){       // 点击事件查看或者修改
        this.mdShow = true;
        this.addBtnHide = true;
        this.modifyBtnHide = false;
        this.scheduleContent = item.scheduleContent;
        this.scheduleTime = item.scheduleTime;
        this.scheduleTitle = item.scheduleTitle;
        this.scheduleId = item.scheduleId;
      },
      saveAdd(){        // 保存添加
        axios.post("/schedule/saveAdd",{
          scheduleTitle:this.scheduleTitle,
          scheduleTime:this.scheduleTime,
          scheduleContent:this.scheduleContent
        }).then((response)=>{
          this.mdShow = false;
          // this.init()
          // let res = response.data;
        })
      },
      saveModify(){     // 保存修改
        this.showAddBtn=false;
        this.showModifyBtn=true;
        axios.post("/schedule",{
          scheduleTime:this.scheduleTime,
          scheduleTitle:this.scheduleTitle,
          scheduleContent:this.scheduleContent
        }).then((response)=>{
          this.mdShow = false;
          this.init()
          let res = response.data;
        })
      },
      closeModal(){   // 点击"关闭"按钮触发事件
        this.mdShow = false;
      },
      
     
      // show(item){
      //   this.mdShow = true;
      //   this.scheduleContent = item.scheduleContent;
      //   this.scheduleTime = item.scheduleTime;
      //   this.scheduleTitle = item.scheduleTitle;
      //   this.scheduleId = item.scheduleId;
      // },
      // 
      // saveModal(scheduleContent){
      //   this.showAddBtn=false;
      //   this.showModifyBtn=true;
      //   axios.post("/schedule",{
      //     scheduleTime:this.scheduleTime,
      //     scheduleTitle:this.scheduleTitle,
      //     scheduleContent:this.scheduleContent
      //   }).then((response)=>{
      //     this.mdShow = false;
      //     this.init()
      //     let res = response.data;
      //   })
      // },
      // addModal(scheduleContent){
      //   this.mdShow = true;
      // },
    }
  }

</script>
