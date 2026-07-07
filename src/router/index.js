import { createRouter, createWebHashHistory } from "vue-router"
import Home from "@/views/Home.vue"
import Destinations from "@/views/Destinations.vue"
import WorkOverseas from "@/views/WorkOverseas.vue"
import VisaServices from "@/views/VisaServices.vue"
import InternAbroad from "@/views/InternAbroad.vue"
import GlobalPrograms from "@/views/GlobalPrograms.vue"
import ForEmployers from "@/views/ForEmployers.vue"
import AboutUs from "@/views/AboutUs.vue"
import ContactUs from "@/views/ContactUs.vue"

const routes = [
  { path: "/", name: "Home", component: Home, alias: ["/index"] },
  { path: "/destinations", name: "Destinations", component: Destinations },
  { path: "/work-overseas", name: "WorkOverseas", component: WorkOverseas },
  { path: "/visa-services", name: "VisaServices", component: VisaServices },
  { path: "/intern-abroad", name: "InternAbroad", component: InternAbroad },
  { path: "/global-programs", name: "GlobalPrograms", component: GlobalPrograms },
  { path: "/for-employers", name: "ForEmployers", component: ForEmployers },
  { path: "/about-us", name: "AboutUs", component: AboutUs },
  { path: "/contact-us", name: "ContactUs", component: ContactUs },
  { path: "/:pathMatch(.*)*", name: "NotFound", redirect: "/" },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, left: 0 }
  },
})

export default router
