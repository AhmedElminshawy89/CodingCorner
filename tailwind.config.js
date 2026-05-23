export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  darkMode:'class',
  theme:{
    extend:{
      colors:{
        brand:{ purple:'#9333ea', pink:'#ec4899', orange:'#f97316', cyan:'#06b6d4', yellow:'#eab308' }
      },
      fontFamily:{ arabic:['Cairo','sans-serif'], mono:['Space Mono','monospace'] }
    }
  },
  plugins:[]
}
