export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: { extend: {
    fontFamily: { sans: ['Inter','ui-sans-serif','system-ui'] },
    colors: { ink: '#111827', paper: '#F8FAFC', line: '#E5E7EB', brand: '#6D63FF', brand2: '#8B7CFF' },
    boxShadow: { soft: '0 20px 60px rgba(15, 23, 42, 0.08)', card: '0 10px 30px rgba(15, 23, 42, 0.06)' }
  }},
  plugins: []
};
