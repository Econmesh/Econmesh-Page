const SAFE_COLOR = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const SAFE_HREF = /^(https?:\/\/|mailto:|\/)/i;
const SAFE_SRC = /^(https?:\/\/|\/)/i;

type TipTapMark = {
	type?: unknown;
	attrs?: Record<string, unknown>;
};

type TipTapNode = {
	type?: unknown;
	text?: unknown;
	attrs?: Record<string, unknown>;
	marks?: unknown;
	content?: unknown;
};

function escapeHtml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

function asRecord(value: unknown): Record<string, unknown> | null {
	if (!value || typeof value !== "object" || Array.isArray(value)) return null;
	return value as Record<string, unknown>;
}

function asNodes(value: unknown): TipTapNode[] {
	if (!Array.isArray(value)) return [];
	return value.filter((item): item is TipTapNode => Boolean(asRecord(item)));
}

function safeColor(value: unknown): string | null {
	return typeof value === "string" && SAFE_COLOR.test(value) ? value : null;
}

function safeHref(value: unknown): string | null {
	if (typeof value !== "string") return null;
	const href = value.trim();
	return SAFE_HREF.test(href) ? href : null;
}

function safeSrc(value: unknown): string | null {
	if (typeof value !== "string") return null;
	const src = value.trim();
	return SAFE_SRC.test(src) ? src : null;
}

function headingLevel(value: unknown): number {
	if (
		typeof value === "number" &&
		Number.isInteger(value) &&
		value >= 1 &&
		value <= 6
	) {
		return value;
	}
	return 2;
}

function renderMarks(text: string, marks: unknown): string {
	if (!Array.isArray(marks) || marks.length === 0) return text;

	let html = text;
	for (let index = marks.length - 1; index >= 0; index -= 1) {
		const mark = asRecord(marks[index]) as TipTapMark | null;
		if (!mark || typeof mark.type !== "string") continue;
		const attrs = asRecord(mark.attrs) ?? {};

		switch (mark.type) {
			case "bold":
				html = `<strong>${html}</strong>`;
				break;
			case "italic":
				html = `<em>${html}</em>`;
				break;
			case "underline":
				html = `<u>${html}</u>`;
				break;
			case "strike":
				html = `<s>${html}</s>`;
				break;
			case "code":
				html = `<code>${html}</code>`;
				break;
			case "link": {
				const href = safeHref(attrs.href);
				if (!href) break;
				html = `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${html}</a>`;
				break;
			}
			case "textStyle": {
				const color = safeColor(attrs.color);
				if (!color) break;
				html = `<span style="color: ${color}">${html}</span>`;
				break;
			}
			case "highlight": {
				const color = safeColor(attrs.color);
				html = color
					? `<mark data-color="${color}" style="background-color: ${color}">${html}</mark>`
					: `<mark>${html}</mark>`;
				break;
			}
			default:
				break;
		}
	}

	return html;
}

function renderChildren(content: unknown): string {
	return asNodes(content).map(renderNode).join("");
}

function renderNode(node: TipTapNode): string {
	if (typeof node.type !== "string") return "";

	switch (node.type) {
		case "doc":
			return renderChildren(node.content);
		case "text":
			return typeof node.text === "string"
				? renderMarks(escapeHtml(node.text), node.marks)
				: "";
		case "paragraph": {
			const inner = renderChildren(node.content);
			return `<p>${inner || "<br>"}</p>`;
		}
		case "heading": {
			const level = headingLevel(node.attrs?.level);
			return `<h${level}>${renderChildren(node.content)}</h${level}>`;
		}
		case "bulletList":
			return `<ul>${renderChildren(node.content)}</ul>`;
		case "orderedList":
			return `<ol>${renderChildren(node.content)}</ol>`;
		case "listItem":
			return `<li>${renderChildren(node.content)}</li>`;
		case "blockquote":
			return `<blockquote>${renderChildren(node.content)}</blockquote>`;
		case "codeBlock": {
			const language =
				typeof node.attrs?.language === "string" ? node.attrs.language : "";
			const classAttr = language
				? ` class="language-${escapeHtml(language)}"`
				: "";
			return `<pre><code${classAttr}>${renderChildren(node.content)}</code></pre>`;
		}
		case "hardBreak":
			return "<br>";
		case "horizontalRule":
			return "<hr>";
		case "image": {
			const src = safeSrc(node.attrs?.src);
			if (!src) return "";
			const alt =
				typeof node.attrs?.alt === "string" ? escapeHtml(node.attrs.alt) : "";
			const title =
				typeof node.attrs?.title === "string"
					? ` title="${escapeHtml(node.attrs.title)}"`
					: "";
			return `<img src="${escapeHtml(src)}" alt="${alt}"${title}>`;
		}
		case "table":
			return `<table><tbody>${renderChildren(node.content)}</tbody></table>`;
		case "tableRow":
			return `<tr>${renderChildren(node.content)}</tr>`;
		case "tableHeader":
			return `<th>${renderChildren(node.content)}</th>`;
		case "tableCell":
			return `<td>${renderChildren(node.content)}</td>`;
		default:
			return "";
	}
}

export function renderBlogHtml(content: Record<string, unknown>): string {
	try {
		const root = asRecord(content) as TipTapNode | null;
		if (!root || root.type !== "doc") return "";
		return renderNode(root);
	} catch {
		return "";
	}
}
