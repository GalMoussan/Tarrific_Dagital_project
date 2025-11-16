import React, { useState } from 'react';
import SectionShell from '../components/SectionShell';

const ContactPage = () => {
	const [status, setStatus] = useState<'idle' | 'submitted'>('idle');

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setStatus('submitted');
	};

	return (
		<div>
			<SectionShell
				eyebrow="Contact"
				title="Tell us about your growth puzzle."
				description="Share a bit about your current situation and we’ll come back with ideas—and honest expectations."
			>
				<div className="grid gap-8 md:grid-cols-[1.3fr,0.9fr] items-start">
					<form
						onSubmit={handleSubmit}
						className="glass-panel p-6 space-y-4"
						aria-label="Contact form"
					>
						<div>
							<label
								htmlFor="name"
								className="block text-xs font-medium text-text-soft mb-1"
							>
								Name
							</label>
							<input
								id="name"
								name="name"
								required
								className="w-full px-3 py-2 rounded-xl bg-bg-soft border border-white/10 text-sm outline-none focus:border-brand.primary"
								placeholder="Who are we speaking with?"
							/>
						</div>

						<div>
							<label
								htmlFor="email"
								className="block text-xs font-medium text-text-soft mb-1"
							>
								Work email
							</label>
							<input
								id="email"
								name="email"
								type="email"
								required
								className="w-full px-3 py-2 rounded-xl bg-bg-soft border border-white/10 text-sm outline-none focus:border-brand.primary"
								placeholder="you@company.com"
							/>
						</div>

						<div>
							<label
								htmlFor="message"
								className="block text-xs font-medium text-text-soft mb-1"
							>
								What’s going on?
							</label>
							<textarea
								id="message"
								name="message"
								required
								rows={4}
								className="w-full px-3 py-2 rounded-xl bg-bg-soft border border-white/10 text-sm outline-none focus:border-brand.primary resize-none"
								placeholder="Tell us about your growth challenges, goals, and current stack."
							/>
						</div>

						<button
							type="submit"
							className="w-full px-4 py-2 rounded-full bg-brand.primary text-bg text-sm font-semibold shadow-soft hover:bg-brand.accent transition"
						>
							Send message
						</button>

						{status === 'submitted' && (
							<p className="text-xs text-brand.primary mt-1">
								Thanks! We’ll get back to you shortly.
							</p>
						)}
					</form>

					<aside className="space-y-6 text-sm text-text-soft">
						<div className="glass-panel p-5">
							<h3 className="text-base font-semibold mb-2">How we respond</h3>
							<p>
								We review every message and usually respond within 2 business
								days with:
							</p>
							<ul className="list-disc list-inside mt-2 space-y-1">
								<li>Clarifying questions</li>
								<li>Initial thoughts on opportunities</li>
								<li>Suggested next steps</li>
							</ul>
						</div>

						<div className="glass-panel p-5">
							<h3 className="text-base font-semibold mb-2">Find us online</h3>
							<div className="flex gap-3 text-sm">
								<a
									href="#"
									aria-label="LinkedIn"
									className="px-3 py-2 rounded-full bg-bg-soft border border-white/10 hover:border-brand.primary transition"
								>
									LinkedIn
								</a>
								<a
									href="#"
									aria-label="Instagram"
									className="px-3 py-2 rounded-full bg-bg-soft border border-white/10 hover:border-brand.primary transition"
								>
									Instagram
								</a>
								<a
									href="#"
									aria-label="Dribbble"
									className="px-3 py-2 rounded-full bg-bg-soft border border-white/10 hover:border-brand.primary transition"
								>
									Dribbble
								</a>
							</div>
						</div>
					</aside>
				</div>
			</SectionShell>
		</div>
	);
};

export default ContactPage;