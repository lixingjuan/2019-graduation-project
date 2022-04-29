<template>
  <div>
    <!-- 引用头部组件 -->
    <nav-header  v-text="pagePosition"></nav-header>
        <router-view name="note"></router-view>
    <div>
      <div class="choose">
        <p id="saveNote" @click="saveNote">保存</p>
        <p id="cancleNote" @click="cancleNote">取消</p>
      </div>
      <div>
        <p class="noteTitle">{{this.noteTitle}}</p>
        <p class="noteTime">{{this.noteTime}}</p>
        <textarea class="noteContent" v-model="noteContent"></textarea>
      </div>
    </div>
    <!-- 引用脚部组件 -->
    <nav-footer></nav-footer>
  </div>
</template>
<style>
  .choose{width:100%;height: 0.6rem;line-height: 0.6rem;display: flex;justify-content: space-around;}
  .noteTitle{height: 0.6rem;line-height: 0.6rem;font-size: 0.4rem;}
  .noteTime{height: 0.4rem;line-height: 0.4rem;font-size: 0.25rem;border-bottom:0.01rem solid green;color:#666;}
  textarea{width:94%;height: 4rem;padding:3%;word-break:break-all;overflow: scroll;border:none;font-size: 0.4rem;}
  #saveNote,#cancleNote{width: 50%;text-align: center;}
</style>
<script>
  
  import NavHeader from './../components/NavHeader.vue'   //引入该组件
  components:{                                            //注册组件
      NavHeader:NavHeader
    },



  import './../assets/css/common.css'
  import './../assets/js/jquery-3.3.1.min.js'
  import './../assets/js/common.js'
  import NoteEdit from './../views/NoteEdit.vue'
  import NavFooter from './../components/NavFooter.vue'
  import NavHeader from './../components/NavHeader.vue'
  import axios from 'axios'
  export default{
    data(){
      return{
        name: '',
        pagePosition:'编辑',
        noteTitle:'',
        noteTime:'',
        noteContent:'',
        noteId:'n1'
      }
    },
    components:{
      NavFooter:NavFooter,
      NavHeader:NavHeader
    },
    mounted(){
      console.log(this.$route.params);
      this.noteTitle =this.$route.params.noteTitle,
      this.noteTime =this.$route.params.noteTime,
      this.noteContent =this.$route.params.noteContent

    },
    methods:{
      saveNote(){
        axios.post("/note/noteedit",{
          noteId:this.noteId,
          noteContent:this.noteContent
        }).then((response)=>{
          let res = response.data;
        })
      },
      cancleNote(){
        this.$router.push({path: '/Note'})
      }
    }
}
</script>
