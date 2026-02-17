/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      animation: {
        fadeIn: 'fadeIn .5s ease-in-out',
        fadeOut: 'fadeOut .5s ease-in-out',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },

      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        fadeOut: {
          from: { opacity: 1 },
          to: { opacity: 0 },
        },
        pulse: {
          from: { opacity: 1 },
          to: { opacity: .5 },
        },
      },
    },
    colors: {
      'white': {
        50: '#ffffff',
        100: '#fdfefe',
        200: '#bfb8b891',
        300: '#E9EEF3',
      },
      'blue': {
        50: '#BDD9F6',
        100: '#D4E0EE',
        600: '#174f8b',
        800: '#062A51'
      },
      'orange': {
        600: '#e55a14',
        300: '#f28c4b',
        200: '#f7a86a',
        100: '#ffe5d1'
      },
      'red': {
        600: '#e52020',
        300: '#f79494',
        200: '#fababa',
        100: '#fde2e2'
      },
      'grey': {
        200: '#DDE4EC',
        300: '#CAD2DC',
        500: '#575757',
      },
      'yellow': {
        50: '#FFE9B8',
        100: '#FFD066',
      },
      'green': {
        50: '#B3EAA5',
        100:'#5EBB5C',
      },
      'custom-red': 'rgba(229, 216, 216, 1)',
      'icon-modal': 'rgba(229, 32, 32, 1)',
      'circle-yellow': 'rgba(255, 208, 102, 1)',
      'modal-title': 'rgba(190, 59, 93, 1)',
      'border-line-modal': 'rgba(189, 202, 216, 1)',
      'modal-subtitle': 'rgba(6, 42, 81, 1)',
      'check-table': 'rgba(255, 255, 255, 1)',
      'table-th': 'rgba(85, 85, 85, 1)',
      'sale-search': 'rgba(111, 111, 111, 1)',
      'input-search': 'rgba(221, 221, 221, 1)',
      'badge-color': 'rgba(218, 224, 233, 1)',
      'switch-color': 'rgba(189, 217, 246, 1)',
      'switch-bold': 'rgba(132, 146, 166, 1)',
      'switch-bold-active': 'rgb(77 155 239)',
      'switch-text': 'rgba(85, 85, 85, 1)',
      'white-card-select': 'rgba(255, 255, 255, 1)',
      'line-border-user': 'rgba(189, 202, 216, 1)',
      'line-table': 'rgba(170, 195, 223, 1)',
      'background-counter': 'rgba(241, 244, 247, 1)',
      'badge-blue-color': 'rgb(96 165 230)',
      'badge-green-color': 'rgb(113 221 86)',
      'badge-yellow-color': 'rgb(243 198 39)',
      'badge-red-color': 'rgba(229, 32, 32, 1)',
      'badge-orange-color': 'rgb(237 79 16)',
      'badge-strong-blue-color': 'rgb(6 42 81)',
      'badge-strong-green-color': 'rgb(56 178 172)',
      'badge-grey-color': 'rgba(85, 85, 85, 1)',
    }, 'circle-icon': 'rgba(229, 32, 32, 1)',
    screens: {
      'ft-mx-sm': '577px', // => @media (max-width: 577px) { ... }
      'ft-mx-md': '961px', // => @media (max-width: 961px) { ... }
      'ft-mx-lg': '1441px', // => @media (max-width: 1441px) { ... }
      'ft-mn-sm': '576px', // => @media (min-width: 576px) { ... }
      'ft-mn-md': '960px', // => @media (min-width: 960px) { ... }
      'ft-mn-lg': '1440px', // => @media (min-width: 1440px) { ... }
    }
  },
  plugins: [],
}

