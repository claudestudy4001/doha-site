import { useProfileStore } from '@/domains/profile/store/profileStore';

export const AvatarCard = () => {
  const { setAvatarLoaded } = useProfileStore();

  return (
    <div className="flex justify-center mb-8">
      <div
        className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white text-6xl font-bold animate-float"
        style={{
          boxShadow: '0 0 30px 6px rgba(192, 132, 252, 0.5)',
        }}
        onLoad={() => setAvatarLoaded(true)}
      >
        🍌
      </div>
    </div>
  );
};
