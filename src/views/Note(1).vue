<template>
  <div>
    <nav-header v-text="pagePosition"></nav-header>
    <ul id="NoteMain">
      <p class="addNote" @click="add()">添加笔记</p>
      <li v-for="(item,index) in noteList" @click="editNote(item)">
        <a href="javascript:;">
          <p class="noteTitle">{{item.noteTitle}}</p>
          <p class="noteAbstract">{{item.noteContent}}...</p>
          <p class="noteTime">{{item.noteTime}}</p>
        </a>
      </li>
    </ul>
    <nav-footer></nav-footer>
  </div>
</template>
<style>
#NoteMain{width:6.4rem;}
.addNote{width: 6.2rem;height:0.6rem;line-height:0.6rem;font-size: 0.3rem;text-align:center;border-radius:0.4rem;margin:0.2rem auto 0 auto; background-color:#c8ddee; }
#NoteMain li{width: 6.2rem;border: 0.03rem #4d669e solid;border-radius: 0.2rem;margin: 0.2rem auto 0 auto;}
#NoteMain li a{display: block;padding: 0.2rem 3%;border-radius: 0.2rem;}
#NoteMain li a p{width:100%;}
#NoteMain p.noteTitle{font-size: 0.35rem;color:#000;}
#NoteMain p.noteAbstract{font-size: 0.25rem;text-indent: 0.4rem;max-height:2.4rem;line-height: 0.3rem;margin-top:0.2rem;color:#000;overflow: hidden;}
#NoteMain p.noteTime{margin-top:0.2rem;font-size: 0.18rem;color:#000;text-align:right;}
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
    data(){
      return{
        mdShow:false,
        pagePosition:'笔记',
        noteList:[],
        noteTitle:'',
        noteTime:'',
        noteContent:''
      }
    },
    components:{
      NavFooter:NavFooter,
      NavHeader:NavHeader
    },
    mounted(){
      axios.get("/note").then((response)=>{
        let res = response.data;
        if(res.status === "0"){
          this.noteList = res.result.list;
        }else{
          this.noteList = [];
        }
      })
    },
    methods:{
      init(){
        axios.get("/note").then((response)=>{
          let res = response.data;
          this.noteList = res.result;
        })
      },
      editNote(item){
        this.mdShow = true;
        this.noteContent = item.noteContent;
        this.noteTitle = item.noteTitle;
        this.noteTime = item.noteTime;
        this.$router.push({
          path: 'Note/NoteEdit',
          name:'noteedit',
          params:{
            noteTitle:this.noteTitle,
            noteTime:this.noteTime,
            noteContent:this.noteContent
          }
        })
      },
      add(){
        return;
      }
    }
  }
</script>
