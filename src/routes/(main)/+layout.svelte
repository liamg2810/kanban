<script lang="ts">
	import Navbar from '$lib/Components/Navbar.svelte';
	import type { Snippet } from 'svelte';
	import '../../app.css';
	import type { LayoutData } from './$types';
	
	let { data, children }: { data: LayoutData; children: Snippet } = $props();
</script>

<Navbar username={data.user.username}></Navbar>

<div class="m-2">
	{@render children()}
</div>
