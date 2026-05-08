import { useState } from 'react';
import { useUsers } from '../api/users.query';
import { useUpdateUser, useDeleteUser } from '../api/users.mutation';
import { UserRole, type User } from '@/lib/graphql/gql.types';
import { formatDate } from '@/shared/utils/format';
import { useDebounce } from '@/shared/hooks';
import toast from 'react-hot-toast';
import { Search, ChevronLeft, ChevronRight, Pencil, Trash2, X } from 'lucide-react';

const ROLES = ['', ...Object.values(UserRole)];
const ROLE_COLOR: Record<UserRole, string> = {
  [UserRole.MANAGER]:  'bg-purple-100 text-purple-700',
  [UserRole.EMPLOYEE]: 'bg-blue-100 text-blue-700',
  [UserRole.GUEST]:    'bg-stone-100 text-stone-600',
};

function EditUserModal({ user, onClose }: { user: User; onClose: () => void }) {
  const update = useUpdateUser();
  const [fullName, setFullName] = useState(user.fullName);
  const [role, setRole] = useState(user.role);
  const [active, setActive] = useState(user.active);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    update.mutate(
      { id: user.id, input: { fullName, role } },
      { onSuccess: () => { toast.success('User updated'); onClose(); }, onError: (e) => toast.error(e.message) },
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
          <h2 className="font-semibold text-stone-900">Edit User</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-stone-700">Full name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} required
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-stone-700">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500">
              {Object.values(UserRole).map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 rounded-lg border border-stone-200 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-50">Cancel</button>
            <button type="submit" disabled={update.isPending} className="flex-1 rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60">
              {update.isPending ? 'Saving…' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [role, setRole] = useState<UserRole | ''>('');
  const [search, setSearchRaw] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const { data, isLoading } = useUsers({ page, limit: 15, role: role || undefined, search: debouncedSearch || undefined });
  const deleteUser = useDeleteUser();
  const [editing, setEditing] = useState<User | null>(null);

  const users = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-stone-900">Users</h1>

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input value={search} onChange={(e) => setSearchRaw(e.target.value)} placeholder="Search users…"
            className="rounded-lg border border-stone-200 bg-white pl-9 pr-4 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
        </div>
        <select value={role} onChange={(e) => { setRole(e.target.value as UserRole | ''); setPage(1); }}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm outline-none">
          {ROLES.map((r) => <option key={r} value={r}>{r || 'All roles'}</option>)}
        </select>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <div className="h-7 w-7 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
          </div>
        ) : users.length === 0 ? (
          <p className="py-16 text-center text-stone-400">No users found</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-stone-100 bg-stone-50">
              <tr>
                {['User', 'Role', 'Phone', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-stone-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {users.map((u) => (
                <tr key={u.id} className="group hover:bg-stone-50/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {u.avatar ? (
                        <img src={u.avatar} className="h-9 w-9 rounded-full object-cover" alt="" />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-700">
                          {u.fullName?.[0]}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-stone-800">{u.fullName}</p>
                        <p className="text-xs text-stone-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${ROLE_COLOR[u.role]}`}>{u.role}</span>
                  </td>
                  <td className="px-5 py-4 text-stone-500">{u.phoneNumber ?? '—'}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${u.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      {u.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setEditing(u)} className="rounded p-1.5 text-stone-400 hover:bg-teal-50 hover:text-teal-600">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => {
                        if (!confirm(`Delete ${u.fullName}?`)) return;
                        deleteUser.mutate(u.id, { onSuccess: () => toast.success('User deleted'), onError: (e) => toast.error(e.message) });
                      }} className="rounded p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-500">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {meta && meta.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
          <p>{meta.total} users</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage((p) => p - 1)} disabled={page <= 1} className="rounded-lg border border-stone-200 p-2 hover:bg-stone-50 disabled:opacity-40"><ChevronLeft size={16} /></button>
            <span>Page {meta.page} / {meta.totalPages}</span>
            <button onClick={() => setPage((p) => p + 1)} disabled={page >= meta.totalPages} className="rounded-lg border border-stone-200 p-2 hover:bg-stone-50 disabled:opacity-40"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}

      {editing && <EditUserModal user={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}
