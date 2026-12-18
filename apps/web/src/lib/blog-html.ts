import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { TextStyle } from "@tiptap/extension-text-style";
import { generateHTML } from "@tiptap/html/server";
import StarterKit from "@tiptap/starter-kit";
import DOMPurify from "isomorphic-dompurify";

const SAFE_COLOR = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const extensions = [
	StarterKit,
	TextStyle,
	Color,
	Highlight.configure({ multicolor: true }),
	Link.configure({
		openOnClick: false,
		HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" },
	}),
	Image,
];

let styleHookReady = false;

function sanitizeStyle(value: string): string | null {
	const kept: string[] = [];
	for (const part of value.split(";")) {
		const match = part.trim().match(/^(color|background-color)\s*:\s*(.+)$/i);
		if (!match) continue;
		const property = match[1].toLowerCase();
		const raw = match[2].trim();
		if (property === "background-color" && SAFE_COLOR.test(raw)) {
			kept.push(`${property}: ${raw}`);
			continue;
		}
		if (
			property === "color" &&
			(SAFE_COLOR.test(raw) || raw.toLowerCase() === "inherit")
		) {
			kept.push(
				`${property}: ${raw.toLowerCase() === "inherit" ? "inherit" : raw}`,
			);
		}
	}
	return kept.length > 0 ? kept.join("; ") : null;
}

function ensureStyleHook() {
	if (styleHookReady) return;
	styleHookReady = true;
	DOMPurify.addHook("uponSanitizeAttribute", (_node, data) => {
		if (data.attrName === "data-color") {
			if (!SAFE_COLOR.test(data.attrValue)) data.keepAttr = false;
			return;
		}
		if (data.attrName !== "style") return;
		const cleaned = sanitizeStyle(data.attrValue);
		if (!cleaned) {
			data.keepAttr = false;
			return;
		}
		data.attrValue = cleaned;
	});
}

export function renderBlogHtml(content: Record<string, unknown>): string {
	try {
		ensureStyleHook();
		const html = generateHTML(content, extensions);
		return DOMPurify.sanitize(html, {
			USE_PROFILES: { html: true },
			ADD_ATTR: ["target", "rel", "style", "data-color"],
		});
	} catch {
		return "";
	}
}
