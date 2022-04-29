<template>
  <div id="modalWrap" v-bind:class="{'md-show':mdShow}">
    <div id="modalInnerWrap">
      <div class="confirm-tips">
        <slot name="scheduleTitleName"></slot>
        <slot name="scheduleTitle"></slot>
        <slot name="scheduleTimeName"></slot>
        <slot name="scheduleTime"></slot>
        <slot name="message"></slot>
        <slot name="syllabusTitleName"></slot>
        <slot name="syllabusTitle"></slot>
        <slot name="syllabusBaseName"></slot>
        <slot name="syllabusBase"></slot> 
      </div>
      <div class="btn-wrap">
        <slot name="btnGroup"></slot>
      </div>
    </div>
  </div>
</template>
<style>
  /*适用于schedule页面的模态框样式*/
#modalWrap{display: none;width:90%;margin:0 auto;border-radius: 0.2rem;position:fixed;top:1.5rem;left: 5%;background-color:rgba(255,255,255,0.5);}
#modalInnerWrap{width: 100%;height: 100%;border-radius: 0.2rem;display:flex;flex-direction: column;}
.md-show{display:block !important;}
</style>
<script>
export default{
  props:["mdShow"],
  data(){
    return {
      msg:''
    }
  },
  methods:{
    closeModal(){
      this.$emit("close");
    },
    saveModal(){
      this.$emit("save");
    }
  }
}
</script>
