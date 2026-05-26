import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  integrations: [
    starlight({
      title: 'Alpine Components',
      description: 'Bibliothèque headless de composants UI pour Alpine.js 3 — compatible Livewire et Laravel.',
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        replacesTitle: false,
      },
      social: [
        { icon: 'github',   label: 'GitHub', href: 'https://github.com/momostifler96/alpine-components' },
        { icon: 'npm',      label: 'npm',    href: 'https://www.npmjs.com/package/@momoledev/alpine-components' },
      ],
      defaultLocale: 'root',
      locales: {
        root: { label: 'Français', lang: 'fr' },
      },
      sidebar: [
        {
          label: 'Démarrage',
          items: [
            { label: 'Introduction',       link: '/guide/introduction/' },
            { label: 'Installation',       link: '/guide/installation/' },
            { label: 'Style — classes ap-*', link: '/guide/style/' },
            { label: 'Via CDN',            link: '/guide/cdn/' },
            { label: 'Architecture',       link: '/guide/architecture/' },
            { label: 'Skill IA (/alpine-components)', link: '/guide/skill/' },
          ],
        },
        {
          label: 'Composants',
          items: [
            { label: 'Vue d\'ensemble',    link: '/composants/' },
            { label: 'apSelect',           link: '/composants/select/' },
            { label: 'apDropdown',         link: '/composants/dropdown/' },
            { label: 'apInputText',        link: '/composants/input-text/' },
            { label: 'apInputTags',        link: '/composants/input-tags/' },
            { label: 'apSwitch',           link: '/composants/switch/' },
            { label: 'apSlider',           link: '/composants/slider/' },
            { label: 'apForm',             link: '/composants/form/' },
            { label: 'apInputMask',        link: '/composants/input-mask/' },
            { label: '$store.toast',       link: '/composants/toast/' },
          ],
        },
        {
          label: 'Intégrations',
          items: [
            { label: 'Laravel + Vite',     link: '/integration/laravel/' },
            { label: 'Livewire',           link: '/integration/livewire/' },
          ],
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
})
