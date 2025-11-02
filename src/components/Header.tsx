import { Link, NavLink } from 'react-router-dom'
import Toggle from './Toggle'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-black/20 border-b border-white/10">
      <div className="container mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.svg" className="h-8" />
          <span className="font-bold tracking-wide">AI Fitness</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 text-sm">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-brand-300' : 'opacity-80 hover:opacity-100'}>Home</NavLink>
          <NavLink to="/plan" className={({isActive}) => isActive ? 'text-brand-300' : 'opacity-80 hover:opacity-100'}>Plan</NavLink>
          <NavLink to="/saved" className={({isActive}) => isActive ? 'text-brand-300' : 'opacity-80 hover:opacity-100'}>Saved</NavLink>
          <NavLink to="/settings" className={({isActive}) => isActive ? 'text-brand-300' : 'opacity-80 hover:opacity-100'}>Settings</NavLink>
        </nav>
      </div>
    </header>
  )
}
