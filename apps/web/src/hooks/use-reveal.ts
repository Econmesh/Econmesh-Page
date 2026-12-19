"use client";

import { useEffect, useRef } from "react";

export function useReveal<T extends HTMLElement>() {
	const ref = useRef<T>(null);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;

		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (reduceMotion) {
			node.classList.add("is-visible");
			return;
		}

		const rect = node.getBoundingClientRect();
		const alreadyVisible =
			rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
		if (alreadyVisible) {
			node.classList.add("is-visible");
			return;
		}

		node.classList.add("reveal-pending");

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry?.isIntersecting) {
					node.classList.add("is-visible");
					node.classList.remove("reveal-pending");
					observer.disconnect();
				}
			},
			{ threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return ref;
}
