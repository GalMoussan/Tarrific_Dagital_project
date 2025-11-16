import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

const navItems = [
	{ label: 'Home', to: '/' },
	{ label: 'Crew', to: '/crew' },
	{ label: 'How we work', to: '/services' },
	{ label: 'Contact', to: '/contact' },
];

interface LayoutProps {
	children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
	const [open, setOpen] = useState(false);

	return (
		<div className="min-h-screen flex flex-col bg-bg text-text relative overflow-hidden">
			{/* Soft gradient background */}
			<div className="pointer-events-none fixed inset-0 bg-hero-gradient opacity-70 -z-10" />

			<header className="sticky top-0 z-40 backdrop-blur-xl bg-bg/70 border-b border-white/5">
				<nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
					<Link to="/" className="flex items-center gap-3">
						<Logo />
						<span className="font-semibold tracking-tight text-lg">
							Terrific Agency
						</span>
					</Link>

					{/* Desktop nav */}
					<div className="hidden md:flex items-center gap-8">
						{navItems.map((item) => (
							<NavLink
								key={item.to}
								to={item.to}
								className={({ isActive }) =>
									`text-sm font-medium tracking-wide transition ${isActive
										? 'text-brand.primary'
										: 'text-text-soft hover:text-brand.accent'
									}`
								}
							>
								{item.label}
							</NavLink>
						))}
						<Link
							to="/contact"
							className="px-4 py-2 rounded-full bg-brand.primary/90 text-bg text-sm font-semibold shadow-soft hover:bg-brand.accent transition shadow-brand/40"
						>
							Come aboard
						</Link>
					</div>

					{/* Mobile toggle */}
					<button
						aria-label="Toggle navigation"
						className="md:hidden inline-flex items-center justify-center p-2 rounded-full border border-white/10"
						onClick={() => setOpen((prev) => !prev)}
					>
						<div className="space-y-1">
							<span className="block w-5 h-0.5 bg-text"></span>
							<span className="block w-5 h-0.5 bg-text"></span>
						</div>
					</button>
				</nav>

				{/* Mobile menu */}
				<AnimatePresence>
					{open && (
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							className="md:hidden border-t border-white/10 bg-bg/95 backdrop-blur-xl"
						>
							<div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
								{navItems.map((item) => (
									<NavLink
										key={item.to}
										to={item.to}
										onClick={() => setOpen(false)}
										className={({ isActive }) =>
											`text-sm font-medium tracking-wide ${isActive
												? 'text-brand.primary'
												: 'text-text-soft hover:text-brand.accent'
											}`
										}
									>
										{item.label}
									</NavLink>
								))}
								<Link
									to="/contact"
									onClick={() => setOpen(false)}
									className="mt-2 inline-flex justify-center px-4 py-2 rounded-full bg-brand.primary/90 text-bg text-sm font-semibold shadow-soft hover:bg-brand.accent transition"
								>
									Come aboard
								</Link>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</header>

			<main className="flex-1">
				<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
					{children}
				</div>
			</main>

			<footer className="border-t border-white/10 bg-bg/95">
				<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-[2fr,1fr]">
					<div>
						<h3 className="text-xl font-semibold mb-2">
							Ready to grow with us?
						</h3>
						<p className="text-text-soft mb-4 max-w-md">
							Join brands worldwide that turn experimentation and creativity
							into performance.
						</p>
						<form
							className="flex flex-col sm:flex-row gap-3"
							onSubmit={(e) => e.preventDefault()}
						>
							<input
								type="email"
								placeholder="Your best email"
								className="w-full px-4 py-2 rounded-full bg-bg-soft border border-white/10 text-sm outline-none focus:border-brand.primary"
							/>
							<button
								type="submit"
								className="px-5 py-2 rounded-full bg-brand.primary text-bg text-sm font-semibold shadow-soft hover:bg-brand.accent transition"
							>
								Get newsletter
							</button>
						</form>
					</div>
					<div className="flex flex-col gap-3 md:items-end text-sm text-text-soft">
						<p>© {new Date().getFullYear()} Terrific Agency.</p>
						<p>Performance marketing & creative experimentation studio.</p>
					</div>
				</div>
			</footer>
		</div>
	);
};

export default Layout;