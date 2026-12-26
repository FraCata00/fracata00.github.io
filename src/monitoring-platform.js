import { mountPage } from './mountPage'
import CaseStudy from './CaseStudy.vue'
import { monitoringPlatform } from './data/portfolio'

mountPage(CaseStudy, { study: monitoringPlatform })
