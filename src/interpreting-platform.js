import { mountPage } from './mountPage'
import CaseStudy from './CaseStudy.vue'
import { interpretingPlatform } from './data/portfolio'

mountPage(CaseStudy, { study: interpretingPlatform })
