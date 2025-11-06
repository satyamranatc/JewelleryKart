import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkBase = 'px-4 py-2 rounded-md text-sm font-semibold transition-colors';
  const active = 'bg-black text-white';
  const inactive = 'text-black hover:bg-gray-100';

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black text-black">Jewelry Shop</Link>
        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={({isActive}) => `${linkBase} ${isActive ? active : inactive}`}>
            Home
          </NavLink>
          <NavLink to="/products" className={({isActive}) => `${linkBase} ${isActive ? active : inactive}`}>
            Products
          </NavLink>
          <NavLink to="/admin" className={({isActive}) => `${linkBase} ${isActive ? active : inactive}`}>
            Admin
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar


