<template>
<router-view id="info"></router-view>
</template>

<script>
  export default {
    name: 'App'
  }
</script>

<style>
  html{height: 100%;}
  body{}
  #info{width:6.4rem;height:100%;margin:0 auto;}
  #app {
    font-family: 'Avenir', Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: #2c3e50;
    margin-top: 60px;
  }
  .left,.right{
    width:50%;
    float:left;
  }
</style>
