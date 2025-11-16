const Logo = () => {
	return (
		<div className="relative w-8 h-8 rounded-2xl bg-gradient-to-br from-brand.primary via-brand.purple to-brand.secondary shadow-soft flex items-center justify-center overflow-hidden">
			<span className="text-xs font-extrabold tracking-widest text-bg">
				TA
			</span>
			<div className="absolute inset-0 bg-white/10 mix-blend-overlay animate-pulse-glow pointer-events-none" />
		</div>
	);
};

export default Logo;