<template>
  <div>
    <nav-header v-text="pagePosition"></nav-header>
    <div id="syllabusMain">
      <table>
        <tr id="syllabusTitle">
          <th>月份</th>
          <th>周一</th>
          <th>周二</th>
          <th>周三</th>
          <th>周四</th>
          <th>周五</th>
          <th>周六</th>
          <th>周七</th>
        </tr>
        <!-- 第一节课 -->
        <tr style="display: flex">
          <td class="title">1</td>
          <td
            v-for="item in syllabusLista"
            :key="item"
            class="content"
            @click="edit(item)"
          >
            <span>{{ item.syllabusTitle }}</span>
            <br />
            <span>{{ item.syllabusBase }}</span>
          </td>
        </tr>
        <!-- 第二节课 -->
        <tr style="display: flex">
          <td class="title">2</td>
          <td :key="item" v-for="item in syllabusListb" class="content">
            <span>{{ item.syllabusTitle }}</span>
            <br />
            <span>{{ item.syllabusBase }}</span>
          </td>
        </tr>
        <tr style="display: flex">
          <td class="title">3</td>
          <td :key="item" v-for="item in syllabusListc" class="content">
            <span>{{ item.syllabusTitle }}</span>
            <br />
            <span>{{ item.syllabusBase }}</span>
          </td>
        </tr>
        <tr style="display: flex">
          <td class="title">4</td>
          <td :key="item" v-for="item in syllabusListd" class="content">
            <span>{{ item.syllabusTitle }}</span>
            <br />
            <span>{{ item.syllabusBase }}</span>
          </td>
        </tr>
        <tr style="display: flex">
          <td class="title">5</td>
          <td :key="item" v-for="item in syllabusListe" class="content">
            <span>{{ item.syllabusTitle }}</span>
            <br />
            <span>{{ item.syllabusBase }}</span>
          </td>
        </tr>
      </table>
    </div>
    <schedule-modal v-bind:mdShow="mdShow">
      <p slot="syllabusTitleName" id="syllabusTitleName">课程名称</p>
      <input
        type="text"
        id="syllabusTitleInput"
        slot="syllabusTitle"
        v-model="syllabusTitle"
      />
      <p slot="syllabusBaseName" id="syllabusBaseName">课程地点</p>
      <input
        type="text"
        id="syllabusBaseInput"
        slot="syllabusBase"
        v-model="syllabusBase"
      />

      <div slot="btnGroup">
        <button @click="closeModal" id="closeModal">关闭窗口</button>
        <button @click="saveModal" id="saveModal">保存修改</button>
      </div>
    </schedule-modal>
    <nav-footer></nav-footer>
  </div>
</template>
<style>
#syllabusTitle {
  line-height: 0.8rem;
  background-color: rgba(265, 235, 68, 0.6);
  height: 0.8rem;
}
table tr {
  width: 6.4rem;
  justify-content: stretch;
  display: flex;
}
tr:not(#syllabusTitle) {
  height: 1.3rem;
  overflow: hidden;
  font-size: 0.2rem;
}
th,
td {
  flex: 1;
  text-align: center;
}
tr td.title {
  line-height: 1.3rem;
  background-color: rgba(265, 235, 68, 0.6);
}
tr td:not(.title) {
  padding-top: 0.2rem;
}
/*模态框样式*/
#modalInnerWrap {
  background-color: rgba(200, 221, 238, 0.7);
  border: 0.01rem solid #999;
  display: flex;
  flex-direction: column;
}
.btn-wrap {
  display: flex;
  justify-content: space-around;
  margin-top: 0.3rem;
}
#syllabusTitleName,
#syllabusBaseName {
  width: 50%;
  height: 0.6rem;
  line-height: 0.6rem;
  margin-left: 0.5rem;
  font-size: 0.23rem;
}
#syllabusTitleInput,
#syllabusBaseInput {
  width: 60%;
  height: 0.5rem;
  margin-left: 0.5rem;
  border: #000 solid 0.01rem;
}
#closeModal,
#saveModal {
  width: 1rem;
  height: 0.5rem;
}
</style>
<script>
import './../assets/css/common.css';
import './../assets/js/jquery-3.3.1.min.js';
import './../assets/js/common.js';
import NavFooter from './../components/NavFooter.vue';
import NavHeader from './../components/NavHeader.vue';
import scheduleModal from './../components/scheduleModal.vue';
import axios from 'axios';
export default {
  data() {
    return {
      msg: ' hello world!',
      syllabusLista: [],
      syllabusListb: [],
      syllabusListc: [],
      syllabusListd: [],
      syllabusListe: [],
      pagePosition: '课程安排·大二上学期',
      syllabusTitle: '',
      syllabusBase: '',
      syllabusId: '',
      mdShow: false,
    };
  },
  components: {
    NavFooter,
    NavHeader,
    scheduleModal,
  },
  methods: {
    edit(item) {
      this.mdShow = true;
      this.syllabusId = item.syllabusId;
      this.syllabusTitle = item.syllabusTitle;
      this.syllabusBase = item.syllabusBase;
    },
    closeModal() {
      this.mdShow = false;
    },
    saveModal() {
      axios
        .post('/syllabus/save', {
          syllabusId: this.syllabusId,
          syllabusTitle: this.syllabusTitle,
          syllabusBase: this.syllabusBase,
        })
        .then((response) => {
          let res = response.data;
          console.log({ res });
        });
      this.mdShow = false;
    },
  },
  //初始化
  mounted() {
    axios.get('/syllabus/a').then((response) => {
      let res = response.data;
      console.log(res.status);
      console.log(res.result.list);
      if (res.status === '0') {
        this.syllabusLista = res.result.list_a;
      } else {
        this.syllabusLista = [];
      }
    }),
      axios.get('/syllabus/b').then((response) => {
        let res = response.data;
        console.log(res.status);
        console.log(res.result.list);
        if (res.status === '0') {
          this.syllabusListb = res.result.list_b;
        } else {
          this.syllabusListb = [];
        }
      }),
      axios.get('/syllabus/c').then((response) => {
        let res = response.data;
        console.log(res.status);
        console.log(res.result.list);
        if (res.status === '0') {
          this.syllabusListc = res.result.list_c;
        } else {
          this.syllabusListc = [];
        }
      }),
      axios.get('/syllabus/d').then((response) => {
        let res = response.data;
        console.log(res.status);
        console.log(res.result.list);
        if (res.status === '0') {
          this.syllabusListd = res.result.list_d;
        } else {
          this.syllabusListd = [];
        }
      }),
      axios.get('/syllabus/e').then((response) => {
        let res = response.data;
        console.log(res.status);
        console.log(res.result.list);
        if (res.status === '0') {
          this.syllabusListe = res.result.list_e;
        } else {
          this.syllabusListe = [];
        }
      });
  },
};
</script>
