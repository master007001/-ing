import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center font-bold text-lg">股</div>
          <div>
            <h1 className="text-lg font-bold tracking-wide">A股市场信息汇总平台</h1>
            <p className="text-xs text-blue-200">盘前 · 盘中 · 盘后 三时段数据中心</p>
          </div>
        </div>
        <nav className="flex items-center gap-2 text-sm">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-4 py-2 rounded-md transition ${isActive ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}`
            }
          >
            市场总览
          </NavLink>
          <NavLink
            to="/stocks"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md transition ${isActive ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}`
            }
          >
            股票列表
          </NavLink>
          <NavLink
            to="/watchlist"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md transition ${isActive ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}`
            }
          >
            自选股
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
