import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard, BedDouble, CalendarCheck, Users,
  Settings, Star, LogOut, Home, BookOpen,
} from 'lucide-react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useLogout } from '@/features/auth/api/auth.mutation';
import { UserRole } from '@/lib/graphql/gql.types';

const NAV = [
  { to: '/dashboard',   label: 'Dashboard',   icon: LayoutDashboard, roles: [] },
  { to: '/cabins',      label: 'Cabins',       icon: BedDouble,       roles: [] },
  { to: '/my-bookings', label: 'My Bookings',  icon: BookOpen,        roles: [UserRole.GUEST] },
  { to: '/bookings',    label: 'All Bookings', icon: CalendarCheck,   roles: [UserRole.EMPLOYEE, UserRole.MANAGER] },
  { to: '/users',       label: 'Users',        icon: Users,           roles: [UserRole.MANAGER] },
  { to: '/reviews',     label: 'Reviews',      icon: Star,            roles: [UserRole.MANAGER] },
  { to: '/settings',    label: 'Settings',     icon: Settings,        roles: [UserRole.MANAGER] },
];

export default function AppLayout() {
  const { user, isManager, isEmployee } = useAuth();
  const logout = useLogout();

  const canSee = (roles: UserRole[]) => {
    if (!roles.length) return true;
    if (!user) return false;
    return roles.includes(user.role);
  };

  return (
    <div className="flex min-h-screen bg-stone-50 font-sans">
      {/* ── Sidebar ── */}
      <aside className="flex w-60 flex-col border-r border-stone-200 bg-white shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 border-b border-stone-100 px-6 py-5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">
            <Home size={16} />
          </span>
          <span className="text-lg font-semibold tracking-tight text-stone-800">WildStay</span>
        </div>

        {/* Nav */}
        <nav className="flex flex-1 flex-col gap-0.5 p-4">
          {NAV.filter((n) => canSee(n.roles)).map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User Footer */}
        <div className="border-t border-stone-100 p-4">
          <NavLink
            to="/profile"
            className="mb-2 flex items-center gap-3 rounded-lg bg-stone-50 p-2.5 transition hover:bg-teal-50"
          >
            {user?.avatar ? (
              <img src={user.avatar} className="h-8 w-8 rounded-full object-cover" alt="avatar" />
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 text-sm font-semibold text-teal-700">
                {user?.fullName?.[0] ?? '?'}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-stone-800">{user?.fullName}</p>
              <p className="truncate text-xs text-stone-400 capitalize">{user?.role?.toLowerCase()}</p>
            </div>
          </NavLink>
          <button
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-500 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={16} />
            {logout.isPending ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
