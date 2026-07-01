export default function SocialAuthButtons() {
  return (
    <div className="space-y-3">
      <button className="w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-white font-semibold py-3 rounded-xl transition transform hover:scale-105">
        <span className="text-xl">🔵</span>
        Continue with Google
      </button>
      <button className="w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-white font-semibold py-3 rounded-xl transition transform hover:scale-105">
        <span className="text-xl">📱</span>
        Continue with Phone
      </button>
    </div>
  );
}
