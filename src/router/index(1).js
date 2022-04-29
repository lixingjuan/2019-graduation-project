import Vue from 'vue'
import Router from 'vue-router'
import Module from './../views/Module.vue'
import Syllabus from './../views/Syllabus.vue'
import Schedule from './../views/Schedule.vue'
import Note from './../views/Note.vue'
import NoteEdit from './../views/NoteEdit.vue'

Vue.use(Router)

export default new Router({
  mode:'history',
  routes: [
    {
      path: '/',
      name: 'index',
      component: Module
    },
    {
      path: '/syllabus',
      name: 'syllabus',
      component: Syllabus
    },
    {
      path: '/schedule',
      name: 'schedule',
      component: Schedule
    },
    {
      path: '/note',
      name: 'note',
      component: Note,
    },
    {
      path: '/note/noteedit',
      name: 'noteedit',
      component: NoteEdit
    }
  ]
})
