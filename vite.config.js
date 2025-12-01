import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 용: base에 레포 이름을 맞춰줘야 함
// 레포 이름이 다르면 '/세종리셀/' 같은 식으로 수정하면 됨.
export default defineConfig({
  plugins: [react()],
  base: '/sejong-resell/',
})
