"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { DmcCta } from "@/components/dmc/dmc-cta";
import { DmcScorePanel } from "@/components/dmc/dmc-score-panel";
import { hero, heroLegacy } from "@/lib/site-config";

type HeroPhase = "legacy" | "transition" | "dmc";

const PARTICLES = [
	{ left: "8%", top: "22%", delay: "0s", size: "size-1.5" },
	{ left: "18%", top: "68%", delay: "0.6s", size: "size-1" },
	{ left: "32%", top: "14%", delay: "1.1s", size: "size-1" },
	{ left: "47%", top: "78%", delay: "0.3s", size: "size-1.5" },
	{ left: "61%", top: "18%", delay: "1.4s", size: "size-1" },
	{ left: "74%", top: "62%", delay: "0.9s", size: "size-1.5" },
	{ left: "86%", top: "28%", delay: "0.2s", size: "size-1" },
	{ left: "91%", top: "74%", delay: "1.7s", size: "size-1" },
] as const;

export function HeroSection() {
	const [phase, setPhase] = useState<HeroPhase>("legacy");
	const timersRef = useRef<number[]>([]);

	const clearIntroTimers = () => {
		for (const timer of timersRef.current) {
			window.clearTimeout(timer);
		}
		timersRef.current = [];
	};

	useEffect(() => {
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (reduceMotion) {
			setPhase("dmc");
			return;
		}

		timersRef.current = [
			window.setTimeout(() => setPhase("transition"), 3600),
			window.setTimeout(() => setPhase("dmc"), 5200),
		];
		return () => {
			clearIntroTimers();
		};
	}, []);

	const dmcLive = phase !== "legacy";
	const introActive = phase !== "dmc";

	return (
		<section
			id="home"
			className={`hero-cinematic relative overflow-hidden ${
				phase === "legacy"
					? "is-legacy"
					: phase === "transition"
						? "is-transition"
						: "is-dmc"
			}`}
			aria-labelledby={introActive ? "hero-legacy-heading" : "hero-heading"}
		>
			<div
				className="hero-legacy absolute inset-0"
				aria-hidden={!introActive}
			>
				<Image
					src="/images/background1.png"
					alt="Parque industrial com turbinas eólicas, painéis solares e infraestrutura sustentável"
					fill
					priority
					sizes="100vw"
					className="hero-legacy-photo object-cover"
				/>
				<div className="hero-legacy-overlay absolute inset-0" />
				<div className="hero-legacy-grain absolute inset-0" />
				<div className="hero-legacy-scan absolute inset-0" />
				<div className="hero-hud hero-hud-tl" />
				<div className="hero-hud hero-hud-tr" />
				<div className="hero-hud hero-hud-bl" />
				<div className="hero-hud hero-hud-br" />

				<div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
					<div className="hero-legacy-copy max-w-2xl">
						{introActive ? (
							<h1
								id="hero-legacy-heading"
								className="font-display font-extrabold text-white text-[clamp(1.75rem,5vw,3rem)] uppercase leading-tight tracking-wide"
							>
								{heroLegacy.title}
							</h1>
						) : (
							<p className="font-display font-extrabold text-white text-[clamp(1.75rem,5vw,3rem)] uppercase leading-tight tracking-wide">
								{heroLegacy.title}
							</p>
						)}
						<p className="mt-3 font-display font-bold text-econ-orange text-[clamp(0.875rem,2.5vw,1.125rem)] uppercase tracking-wide">
							{heroLegacy.subtitle}
						</p>
						<p className="mt-5 max-w-xl text-base text-white/95 leading-relaxed sm:text-lg">
							{heroLegacy.description}
						</p>
					</div>
				</div>
			</div>

			<div className="hero-transition-layer absolute inset-0" aria-hidden="true">
				<div className="hero-wipe-ring" />
				<div className="hero-light-sweep" />
			</div>

			<div
				className="hero-dmc relative z-10"
				aria-hidden={phase === "legacy"}
			>
				<div className="hero-stage absolute inset-0" aria-hidden="true" />
				<div className="hero-grid hero-grid-drift absolute inset-0" aria-hidden="true" />
				<div className="hero-dmc-scan absolute inset-0" aria-hidden="true" />
				<div
					className="hero-orb top-10 right-[8%] size-56 bg-econ-green/20"
					aria-hidden="true"
				/>
				<div
					className="hero-orb bottom-0 left-[4%] size-64 bg-econ-dark/10"
					aria-hidden="true"
				/>
				<div className="hero-particles absolute inset-0" aria-hidden="true">
					{PARTICLES.map((particle) => (
						<span
							key={`${particle.left}-${particle.top}`}
							className={`hero-particle ${particle.size}`}
							style={{
								left: particle.left,
								top: particle.top,
								animationDelay: particle.delay,
							}}
						/>
					))}
				</div>
				<div className="hero-hud hero-hud-tl" aria-hidden="true" />
				<div className="hero-hud hero-hud-tr" aria-hidden="true" />
				<div className="hero-hud hero-hud-bl" aria-hidden="true" />
				<div className="hero-hud hero-hud-br" aria-hidden="true" />

				<div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:py-14">
					<div className="hero-dmc-copy max-w-2xl">
						<p className="inline-flex items-center gap-2 rounded-full border border-econ-green/15 bg-white/80 px-3 py-1.5 font-display font-semibold text-econ-green text-xs uppercase tracking-[0.16em] shadow-sm">
							<span
								className="hero-live-dot size-1.5 rounded-full bg-econ-green"
								aria-hidden="true"
							/>
							{hero.eyebrow}
						</p>
						{introActive ? (
							<p className="mt-4 font-display font-extrabold text-[clamp(1.75rem,4.4vw,3rem)] text-econ-dark leading-[1.08] tracking-tight">
								{hero.headline}
							</p>
						) : (
							<h1
								id="hero-heading"
								className="mt-4 font-display font-extrabold text-[clamp(1.75rem,4.4vw,3rem)] text-econ-dark leading-[1.08] tracking-tight"
							>
								{hero.headline}
							</h1>
						)}
						<p className="mt-4 max-w-xl text-base text-econ-dark/75 leading-relaxed sm:text-lg">
							{hero.description}
						</p>
						<div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
							<DmcCta label={hero.primaryCta} className="sm:max-w-md" />
							<Link
								href="/#solucao-plataforma"
								className="inline-flex min-h-12 items-center justify-center rounded-full border border-econ-dark/15 bg-white/80 px-6 font-display font-semibold text-econ-dark text-sm tracking-wide transition-colors hover:border-econ-green/40 hover:text-econ-green focus-visible:outline-2 focus-visible:outline-econ-green focus-visible:outline-offset-2"
							>
								{hero.secondaryCta}
							</Link>
						</div>
						<ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-econ-dark/70 text-sm">
							{hero.trust.map((item) => (
								<li key={item} className="inline-flex items-center gap-2">
									<Check className="size-4 text-econ-green" aria-hidden="true" />
									{item}
								</li>
							))}
						</ul>
					</div>

					<div className="hero-dmc-panel">
						<DmcScorePanel key={dmcLive ? "live" : "idle"} active={dmcLive} />
					</div>
				</div>
			</div>

			<noscript>
				<style>{`
					.hero-legacy, .hero-transition-layer { display: none !important; }
					.hero-dmc { opacity: 1 !important; visibility: visible !important; clip-path: none !important; }
				`}</style>
			</noscript>
		</section>
	);
}
