import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: 'index.html',
        about: 'about.html',
        catalog: 'catalog.html',
        car: 'car.html',
        add: 'add.html',
        profile: 'profile.html',
        login: 'login.html',
      },
    },
  },
});
