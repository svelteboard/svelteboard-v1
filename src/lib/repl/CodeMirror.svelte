<script>
	import { EditorView, basicSetup } from 'codemirror';
	import { code_theme } from './theme';
	import { EditorState } from '@codemirror/state';
	import { svelte } from '@replit/codemirror-lang-svelte';

	import { tags } from '@lezer/highlight';
	import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';

	let { file, update } = $props();
	let editor;
	import { onMount } from 'svelte';
	import { javascript } from '@codemirror/lang-javascript';

	onMount(() => {
		const view = new EditorView({
			parent: editor,
			state: EditorState.create({ doc: file.source, extensions: get_extensions() })
		});
		return () => view.destroy();
	});
	const listen_updates = (change) => {
		if (change.docChanged) {
			update(change.state.doc.toString());
		}
	};

	function get_extensions() {
		let extensions = [
			basicSetup,
			file.type === 'js' ? javascript() : svelte(),
			EditorView.contentAttributes.of({ 'aria-label': 'Source code' }),
			EditorView.updateListener.of(listen_updates),
			EditorView.lineWrapping,
			EditorView.theme(code_theme, { dark: true }),
			syntaxHighlighting(
				HighlightStyle.define([
					{ tag: tags.keyword, color: '#fb923c' },
					{ tag: tags.comment, color: 'plum', fontStyle: 'italic' },
					{ tag: tags.meta, color: '#67e8f9' },
					{ tag: tags.strong, fontWeight: 'bold' },
					{ tag: tags.emphasis, fontStyle: 'italic' },
					{ tag: tags.strikethrough, textDecoration: 'line-through' },
					{ tag: tags.link, color: '#f3f4f6', textDecoration: 'underline' },
					{ tag: tags.heading, fontWeight: 'bold', color: 'black' },
					{ tag: [tags.atom, tags.bool], color: '#fdba74' },
					{
						tag: [tags.processingInstruction, tags.string, tags.inserted],
						color: '#a5f3fc'
					},
					{ tag: tags.invalid, color: 'pink' },
					{
						tag: [tags.name, tags.deleted, tags.character, tags.propertyName, tags.macroName],
						color: '#f3f4f6'
					},
					{
						tag: [tags.function(tags.variableName), tags.labelName],
						color: '#c4b5fd'
					},
					{
						tag: [tags.color, tags.constant(tags.name), tags.standard(tags.name)],
						color: '#f3f4f6'
					},
					{
						tag: [tags.definition(tags.name), tags.separator],
						color: '#f3f4f6'
					},
					{
						tag: [
							tags.typeName,
							tags.className,
							tags.number,
							tags.changed,
							tags.annotation,
							tags.modifier,
							tags.self,
							tags.namespace
						],
						color: '#67e8f9'
					},
					{
						tag: [
							tags.operator,
							tags.operatorKeyword,
							tags.url,
							tags.escape,
							tags.regexp,
							tags.special(tags.string)
						],
						color: '#f3f4f6'
					}
				])
			)
		];

		return extensions;
	}
</script>

<div bind:this={editor} class="min-h-0 grow overflow-auto text-base sm:text-sm"></div>

<style>
	div :global(.cm-editor) {
		height: 100%;
	}
</style>
