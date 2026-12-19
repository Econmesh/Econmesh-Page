import { Recycle, RefreshCw, Zap } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { featureCards } from "@/lib/site-config";

const iconMap = {
	refresh: RefreshCw,
	zap: Zap,
	recycle: Recycle,
} as const;

export function FeatureCards() {
	return (
		<section
			id="solucoes"
			className="bg-[#f7fbf8] px-4 py-8 sm:px-6 lg:px-8"
			aria-labelledby="solucoes-heading"
		>
			<div className="mx-auto max-w-7xl">
				<h2 id="solucoes-heading" className="sr-only">
					Nossas soluções
				</h2>
				<ul className="grid gap-4 md:grid-cols-3 md:gap-6">
					{featureCards.map((card, index) => {
						const Icon = iconMap[card.icon];
						const featured = card.id === "dmc";
						return (
							<li key={card.title}>
								<Reveal
									delay={
										index > 0 ? (Math.min(index, 3) as 1 | 2 | 3) : undefined
									}
								>
									<Link
										href={card.href}
										className={`group flex h-full flex-col items-center gap-4 rounded-2xl px-6 py-8 text-center shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-econ-green focus-visible:outline-offset-2 ${
											featured
												? "border border-econ-orange/30 bg-white ring-2 ring-econ-orange/20"
												: "bg-white"
										}`}
									>
										<div className="flex size-16 items-center justify-center rounded-full border-2 border-econ-green/50 border-dashed transition-colors group-hover:border-econ-green">
											<Icon
												className="size-8 text-econ-green"
												strokeWidth={1.75}
												aria-hidden="true"
											/>
										</div>
										{featured ? (
											<p className="font-display font-semibold text-[11px] text-econ-orange uppercase tracking-[0.16em]">
												Comece por aqui
											</p>
										) : null}
										<h3 className="font-bold font-display text-econ-green text-sm uppercase leading-snug tracking-wide sm:text-base">
											{card.title}
										</h3>
										<p className="text-econ-dark/70 text-sm leading-relaxed">
											{card.description}
										</p>
									</Link>
								</Reveal>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
