import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import fs from 'fs'

/*
  projectMedia plugin
  -------------------
  Scans public/media/<Folder>/ and exposes the file list as `virtual:project-media`:
    { "SwerveDrive": ["/media/SwerveDrive/01-Concept.mp4", ...], ... }

  Drop a file into a project's folder and it shows up in that project's carousel.
  Files are ordered by name, so prefix them (01-, 02-, ...) to control the order.
  While `npm run dev` is running, adding or deleting a file reloads the page.
*/
const MEDIA_DIR = path.resolve(__dirname, 'public/media')
const MEDIA_EXT = /\.(png|jpe?g|webp|gif|avif|mp4|webm|mov)$/i
const VIRTUAL_ID = 'virtual:project-media'
const RESOLVED_ID = '\0' + VIRTUAL_ID

function scanMedia() {
  const result = {}
  if (!fs.existsSync(MEDIA_DIR)) return result

  for (const folder of fs.readdirSync(MEDIA_DIR, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue
    result[folder.name] = fs
      .readdirSync(path.join(MEDIA_DIR, folder.name))
      .filter((file) => MEDIA_EXT.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/media/${encodeURIComponent(folder.name)}/${encodeURIComponent(file)}`)
  }
  return result
}

function projectMedia() {
  return {
    name: 'project-media',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id === RESOLVED_ID) return `export default ${JSON.stringify(scanMedia())}`
    },
    configureServer(server) {
      const refresh = (file) => {
        if (!file.startsWith(MEDIA_DIR)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.add(MEDIA_DIR)
      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
      server.watcher.on('addDir', refresh)
      server.watcher.on('unlinkDir', refresh)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), projectMedia()],
  server:{
    host: true
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "/src"),
    }
  }
})
