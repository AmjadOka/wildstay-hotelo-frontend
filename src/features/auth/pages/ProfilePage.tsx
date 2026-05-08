import { useState, useRef } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useUpdateUser } from '@/features/users/api/users.mutation';
import { useUploadAvatar, useDeleteAvatar } from '@/features/users/api/users.mutation';
import toast from 'react-hot-toast';
import { Camera, Trash2 } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const updateUser = useUpdateUser();
  const uploadAvatar = useUploadAvatar();
  const deleteAvatar = useDeleteAvatar();
  const fileRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber ?? '');

  if (!user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser.mutate(
      { id: user.id, input: { fullName, phoneNumber } },
      {
        onSuccess: () => toast.success('Profile updated'),
        onError: (err) => toast.error(err.message),
      },
    );
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadAvatar.mutate(file, {
      onSuccess: () => toast.success('Avatar updated'),
      onError: (err) => toast.error(err.message),
    });
  };

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">My Profile</h1>

      <div className="max-w-lg rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        {/* Avatar */}
        <div className="mb-8 flex items-center gap-5">
          <div className="relative">
            {user.avatar ? (
              <img src={user.avatar} className="h-20 w-20 rounded-full object-cover" alt="avatar" />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-2xl font-bold text-teal-700">
                {user.fullName?.[0] ?? '?'}
              </div>
            )}
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-teal-600 text-white shadow hover:bg-teal-700"
            >
              <Camera size={13} />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>
          <div>
            <p className="font-semibold text-stone-800">{user.fullName}</p>
            <p className="text-sm text-stone-400">{user.email}</p>
            <p className="mt-0.5 text-xs capitalize text-teal-600">{user.role.toLowerCase()}</p>
          </div>
          {user.avatar && (
            <button
              onClick={() => deleteAvatar.mutate(undefined, { onSuccess: () => toast.success('Avatar removed') })}
              className="ml-auto text-stone-400 hover:text-red-500"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-stone-700">Full name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-stone-700">Phone number</label>
            <input
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+1 555 000 0000"
              className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-stone-700">Email</label>
            <input
              value={user.email}
              disabled
              className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-400"
            />
          </div>

          <button
            type="submit"
            disabled={updateUser.isPending}
            className="w-full rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
          >
            {updateUser.isPending ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
