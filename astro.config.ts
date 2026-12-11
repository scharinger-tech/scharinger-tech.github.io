import { defineConfig } from 'astro/config'

// ponytail: set site to the own domain (and add public/CNAME) once it is registered
export default defineConfig({ output: 'static', site: 'https://scharinger-tech.github.io' })
