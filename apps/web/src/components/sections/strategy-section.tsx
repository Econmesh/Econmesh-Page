import { Leaf, ShieldCheck, Sparkles, Users } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { strategy } from "@/lib/site-config";

const valueIconMap = {
	sparkles: Sparkles,
	leaf: Leaf,
	"shield-check": ShieldCheck,
	users: Users,
} as const;

export function StrategySection() {
	return (
		<section
			className="bg-econ-cream px-4 pt-4 pb-16 sm:px-6 sm:pt-6 sm:pb-20 lg:px-8 lg:pt-8 lg:pb-24"
			aria-labelledby="estrategia-heading"
		>
			<div className="mx-auto max-w-7xl">
				<Reveal>
					<h2
						id="estrategia-heading"
						className="text-center font-display font-extrabold text-2xl text-econ-dark uppercase tracking-wide sm:text-3xl"
					>
						{strategy.heading}
					</h2>
				</Reveal>

				<div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
					<Reveal>
						<article className="h-full rounded-2xl border-econ-green/10 border-t-4 border-t-econ-green bg-white p-6 shadow-lg sm:p-8">
							<h3 className="font-bold font-display text-econ-green text-sm uppercase tracking-wide sm:text-base">
								{strategy.mission.title}
							</h3>
							<p className="mt-4 text-base text-econ-dark/85 leading-relaxed">
								{strategy.mission.description}
							</p>
						</article>
					</Reveal>

					<Reveal delay={1}>
						<article className="h-full rounded-2xl border-econ-green/10 border-t-4 border-t-econ-orange bg-white p-6 shadow-lg sm:p-8">
							<h3 className="font-bold font-display text-econ-green text-sm uppercase tracking-wide sm:text-base">
								{strategy.vision.title}
							</h3>
							<p className="mt-4 text-base text-econ-dark/85 leading-relaxed">
								{strategy.vision.description}
							</p>
						</article>
					</Reveal>
				</div>

				<h3
					id="valores-heading"
					className="mt-16 text-center font-display font-extrabold text-econ-dark text-xl uppercase tracking-wide sm:text-2xl"
				>
					{strategy.valuesHeading}
				</h3>

				<ul
					className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
					aria-labelledby="valores-heading"
				>
					{strategy.values.map((value) => {
						const Icon = valueIconMap[value.icon];
						return (
							<li key={value.title}>
								<Reveal>
									<article className="flex h-full flex-col items-center gap-4 rounded-2xl bg-white px-5 py-8 text-center shadow-lg transition-shadow hover:shadow-xl">
										<div className="flex size-14 items-center justify-center rounded-full border-2 border-econ-green/50 border-dashed">
											<Icon
												className="size-7 text-econ-green"
												strokeWidth={1.75}
												aria-hidden="true"
											/>
										</div>
										<div className="space-y-2">
											<h4 className="font-bold font-display text-econ-green text-sm uppercase leading-snug tracking-wide">
												{value.title}
											</h4>
											<p className="text-econ-dark/80 text-sm leading-relaxed">
												{value.description}
											</p>
										</div>
									</article>
								</Reveal>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
