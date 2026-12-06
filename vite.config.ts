import { defineConfig, type Connect } from 'vite'
import react from '@vitejs/plugin-react'

// Os .txt (llms.txt, robots.txt) saem sem charset no servidor local e o
// navegador mostra os acentos quebrados. Na hospedagem já vai utf-8; isto só
// deixa o `npm run dev` e o `vite preview` iguais a ela.
const txtUtf8: Connect.NextHandleFunction = (req, res, next) => {
  if (req.url?.split('?')[0].endsWith('.txt')) {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  }
  next()
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'txt-utf8',
      configureServer: (server) => void server.middlewares.use(txtUtf8),
      configurePreviewServer: (server) => void server.middlewares.use(txtUtf8),
    },
  ],
})
