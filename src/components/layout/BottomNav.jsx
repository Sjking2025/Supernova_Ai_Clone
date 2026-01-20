import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/', icon: '🏠', label: 'Home', labelTamil: 'முகப்பு' },
  { path: '/lessons', icon: '📚', label: 'Learn', labelTamil: 'கற்றல்' },
  { path: '/practice', icon: '💬', label: 'Practice', labelTamil: 'பயிற்சி' },
  { path: '/vocabulary', icon: '📝', label: 'Words', labelTamil: 'சொற்கள்' },
  { path: '/profile', icon: '👤', label: 'Profile', labelTamil: 'சுயவிவரம்' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass safe-bottom">
      <div className="max-w-lg mx-auto px-2">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'text-primary-400 bg-primary-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`
              }
            >
              <span className="text-xl mb-0.5">{item.icon}</span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
