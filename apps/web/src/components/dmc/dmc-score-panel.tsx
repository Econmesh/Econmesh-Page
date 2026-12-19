"use client";

import { useEffect, useState } from "react";

type DmcScorePanelProps = {
	active?: boolean;
};

export function DmcScorePanel({ active = true }: DmcScorePanelProps) {
	const [offset, setOffset] = useState({ x: 0, y: 0 });

	useEffect(() => {
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		const desktop = window.matchMedia("(min-width: 1024px)").matches;
		if (reduceMotion || !desktop) return;

		const onMove = (event: MouseEvent) => {
			const x = (event.clientX / window.innerWidth - 0.5) * 16;
			const y = (event.clientY / window.innerHeight - 0.5) * 12;
			setOffset({ x, y });
		};

		window.addEventListener("mousemove", onMove, { passive: true });
		return () => window.removeEventListener("mousemove", onMove);
	}, []);

	return (
		<div
			className="relative mx-auto w-full max-w-xl"
			style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
		>
			<svg
				className="pointer-events-none absolute inset-0 h-full w-full text-econ-green/25"
				viewBox="0 0 520 460"
				aria-hidden="true"
			>
				<circle
					cx="260"
					cy="220"
					r="168"
					fill="none"
					stroke="currentColor"
					strokeWidth="1"
				/>
				<circle
					cx="260"
					cy="220"
					r="118"
					fill="none"
					stroke="currentColor"
					strokeWidth="1"
				/>
				<path
					d="M92 168 C150 92, 370 78, 438 176"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.2"
				/>
				<path
					d="M78 292 C160 368, 372 372, 452 286"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.2"
				/>
				<circle className="mesh-pulse" cx="92" cy="168" r="5" fill="#2e7d32" />
				<circle className="mesh-pulse" cx="438" cy="176" r="5" fill="#2e7d32" />
				<circle className="mesh-pulse" cx="78" cy="292" r="5" fill="#004d40" />
				<circle className="mesh-pulse" cx="452" cy="286" r="5" fill="#004d40" />
			</svg>

			<div className="relative z-10 grid gap-4 pt-6 sm:grid-cols-[1.15fr_0.85fr] sm:pt-10">
				<article className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-[0_24px_60px_rgba(0,77,64,0.12)] backdrop-blur-md">
					<p className="font-display font-semibold text-econ-green text-xs uppercase tracking-[0.18em]">
						Econmesh Score DMC
					</p>
					<div className="relative mx-auto mt-5 size-44">
						<svg
							viewBox="0 0 120 120"
							className="size-full -rotate-90"
							aria-hidden="true"
						>
							<circle
								cx="60"
								cy="60"
								r="52"
								fill="none"
								stroke="#e4efe8"
								strokeWidth="10"
							/>
							<circle
								className={active ? "score-ring-progress" : "score-ring-idle"}
								cx="60"
								cy="60"
								r="52"
								fill="none"
								stroke="url(#dmcScoreGradient)"
								strokeWidth="10"
								strokeLinecap="round"
							/>
							<defs>
								<linearGradient
									id="dmcScoreGradient"
									x1="0%"
									y1="0%"
									x2="100%"
									y2="0%"
								>
									<stop offset="0%" stopColor="#2e7d32" />
									<stop offset="100%" stopColor="#7cb342" />
								</linearGradient>
							</defs>
						</svg>
						<div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
							<p className="font-display font-extrabold text-4xl text-econ-dark leading-none">
								78
								<span className="text-econ-dark/45 text-lg">/100</span>
							</p>
							<p className="mt-1 max-w-[6.5rem] font-display font-semibold text-[10px] text-econ-green uppercase leading-tight tracking-wide">
								Maturidade avançada
							</p>
						</div>
					</div>
					<p className="mt-4 text-center text-econ-dark/55 text-xs">
						Exemplo ilustrativo do Score DMC
					</p>
				</article>

				<div className="flex flex-col gap-4">
					<article className="float-slow rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_16px_40px_rgba(0,77,64,0.1)] backdrop-blur-md">
						<p className="font-display font-semibold text-econ-dark/60 text-xs uppercase tracking-wide">
							ScoreMatch
						</p>
						<p className="mt-2 font-display font-extrabold text-2xl text-econ-green">
							92% compatível
						</p>
						<p className="mt-1 text-econ-dark/55 text-xs">
							Exemplo de conexão na plataforma
						</p>
					</article>
					<article className="float-slower rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_16px_40px_rgba(0,77,64,0.1)] backdrop-blur-md">
						<p className="font-display font-semibold text-econ-dark/60 text-xs uppercase tracking-wide">
							Potencial de economia
						</p>
						<p className="mt-2 font-display font-extrabold text-econ-dark text-xl">
							R$ 42.000 /mês
						</p>
						<p className="mt-1 text-econ-dark/55 text-xs">
							Exemplo ilustrativo de oportunidade
						</p>
					</article>
					<div className="grid grid-cols-2 gap-3">
						<article className="rounded-2xl border border-econ-green/10 bg-white/85 p-3 text-center shadow-sm">
							<p className="font-bold font-display text-econ-dark text-xs">
								Indústria A
							</p>
							<p className="mt-1 text-[11px] text-econ-dark/55">
								Fluxo mapeado
							</p>
						</article>
						<article className="rounded-2xl border border-econ-green/10 bg-white/85 p-3 text-center shadow-sm">
							<p className="font-bold font-display text-econ-dark text-xs">
								Indústria B
							</p>
							<p className="mt-1 text-[11px] text-econ-dark/55">
								Receptor potencial
							</p>
						</article>
					</div>
				</div>
			</div>
		</div>
	);
}
