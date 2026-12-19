import { Check } from "lucide-react";
import type { Metadata } from "next";

import { DmcCapturePanel } from "@/components/dmc/dmc-capture-panel";
import { DmcScorePanel } from "@/components/dmc/dmc-score-panel";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/motion/reveal";
import { dmcLanding, siteConfig, solutions } from "@/lib/site-config";

const dmcSolution = solutions.items.find((item) => item.id === "dmc");

export const metadata: Metadata = {
	title: "Diagnóstico de Maturidade Circular (DMC)",
	description:
		"Faça gratuitamente o Diagnóstico de Maturidade Circular da Econmesh, receba o Score DMC e identifique oportunidades para evoluir na economia circular.",
	alternates: {
		canonical: "/dmc",
	},
	openGraph: {
		title: "Diagnóstico de Maturidade Circular (DMC) | ECONMESH",
		description:
			"Avalie gratuitamente a maturidade circular da sua empresa e receba o Score DMC com um especialista Econmesh.",
		url: `${siteConfig.url}/dmc`,
		type: "website",
	},
};

export default function DmcPage() {
	return (
		<>
			<SiteHeader />
			<main id="main-content">
				<section className="hero-stage relative overflow-hidden">
					<div className="hero-grid absolute inset-0" aria-hidden="true" />
					<div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
						<div>
							<p className="font-display font-semibold text-econ-green text-xs uppercase tracking-[0.18em]">
								{dmcLanding.eyebrow}
							</p>
							<h1 className="mt-4 font-display font-extrabold text-[clamp(2rem,4.5vw,3.2rem)] text-econ-dark leading-tight tracking-tight">
								{dmcLanding.title}
							</h1>
							<p className="mt-5 max-w-xl text-base text-econ-dark/75 leading-relaxed sm:text-lg">
								{dmcLanding.description}
							</p>
							<ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-econ-dark/70 text-sm">
								<li className="inline-flex items-center gap-2">
									<Check
										className="size-4 text-econ-green"
										aria-hidden="true"
									/>
									Avaliação gratuita
								</li>
								<li className="inline-flex items-center gap-2">
									<Check
										className="size-4 text-econ-green"
										aria-hidden="true"
									/>
									Entrega do Score DMC
								</li>
								<li className="inline-flex items-center gap-2">
									<Check
										className="size-4 text-econ-green"
										aria-hidden="true"
									/>
									Conduzido com especialista
								</li>
							</ul>
						</div>
						<DmcScorePanel />
					</div>
				</section>

				<section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
					<div className="mx-auto max-w-7xl">
						<Reveal className="max-w-3xl">
							<h2 className="font-display font-extrabold text-2xl text-econ-dark sm:text-3xl">
								{dmcLanding.benefitsHeading}
							</h2>
						</Reveal>
						<ul className="mt-8 grid gap-4 md:grid-cols-2">
							{dmcLanding.benefits.map((benefit, index) => (
								<li key={benefit.title}>
									<Reveal
										delay={
											index > 0 ? (Math.min(index, 3) as 1 | 2 | 3) : undefined
										}
									>
										<article className="h-full rounded-2xl border border-econ-green/10 bg-econ-cream p-6">
											<h3 className="font-bold font-display text-econ-dark text-lg">
												{benefit.title}
											</h3>
											<p className="mt-3 text-econ-dark/75 text-sm leading-relaxed">
												{benefit.description}
											</p>
										</article>
									</Reveal>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section className="bg-econ-cream px-4 py-16 sm:px-6 lg:px-8">
					<div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
						<div>
							<Reveal>
								<h2 className="font-display font-extrabold text-2xl text-econ-dark sm:text-3xl">
									{dmcLanding.resultsHeading}
								</h2>
								<ul className="mt-6 space-y-3">
									{dmcLanding.results.map((result) => (
										<li
											key={result}
											className="flex items-start gap-3 text-econ-dark/80 leading-relaxed"
										>
											<Check
												className="mt-1 size-4 shrink-0 text-econ-green"
												aria-hidden="true"
											/>
											{result}
										</li>
									))}
								</ul>
								{dmcSolution && "dimensions" in dmcSolution ? (
									<div className="mt-8">
										<h3 className="font-bold font-display text-econ-green text-sm uppercase tracking-wide">
											Dimensões avaliadas
										</h3>
										<ul className="mt-4 grid gap-3 sm:grid-cols-2">
											{dmcSolution.dimensions.map((dimension) => (
												<li
													key={dimension}
													className="rounded-xl bg-white px-4 py-3 text-center font-display font-semibold text-econ-dark text-xs uppercase tracking-wide shadow-sm"
												>
													{dimension}
												</li>
											))}
										</ul>
									</div>
								) : null}
							</Reveal>
						</div>
						<DmcCapturePanel />
					</div>
				</section>
			</main>
			<SiteFooter />
		</>
	);
}
