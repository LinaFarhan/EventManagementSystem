import { createRouter, createWebHistory } from 'vue-router'

import AdminLayout from '../layout/AdminLayout.vue'

// الصفحات داخل مجلد views/admin
import EventsOverview from '../views/admin/EventsOverview.vue'
import AddEvent from '../views/admin/AddEvent.vue'
import EventDetails from '../views/admin/EventDetails.vue'
import EditEvent from '../views/admin/EditEvent.vue'
import ScheduleChecker from '../views/admin/ScheduleChecker.vue'
import ExportData from '../views/admin/ExportData.vue'
import Settings from '../views/admin/Settings.vue'
import Speakers from '../views/admin/Speakers.vue'
import Audience from '../views/admin/Audience.vue'
const routes = [
  {
    path: '/admin',
    component: AdminLayout,
    children: [
      { path: '', redirect: 'overview' },
      { path: 'overview', component: EventsOverview },
      { path: 'addevent', component: AddEvent },
      { path: 'details/:id', component: EventDetails },
      { path: 'edit/:id', component: EditEvent },
      { path: 'speakers', component: Speakers },
      { path: 'audience', component: Audience },
      { path: 'exportdata', component: ExportData },
      { path: 'schedule', component: ScheduleChecker },
      { path: 'settings', component: Settings }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router