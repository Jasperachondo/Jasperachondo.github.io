const root = document.documentElement

let theme
try {
  theme = localStorage.getItem('theme')
} catch {}

const isDark = theme
  ? theme === 'dark'
  : window.matchMedia('(prefers-color-scheme: dark)').matches

root.classList.toggle('dark', isDark)

const themeToggle = document.getElementById('themeToggle')
const themeIcon = document.getElementById('themeIcon')
const themeLabel = document.getElementById('themeLabel')

function syncThemeToggle() {
  const dark = root.classList.contains('dark')
  themeIcon.textContent = dark ? '☀️' : '🌙'
  themeLabel.textContent = dark ? 'Light mode' : 'Dark mode'
}

syncThemeToggle()

themeToggle.addEventListener('click', () => {
  const dark = root.classList.toggle('dark')
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {}
  syncThemeToggle()
})
