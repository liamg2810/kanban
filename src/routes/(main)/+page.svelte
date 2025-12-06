<script lang='ts'>
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<form method='post' action='?/CreateBoard' class="flex items-end gap-4" use:enhance>
	<div class="flex flex-col w-48">		
		<label for="boardName">Create a board</label>
		<input id="boardName" name="boardName" placeholder="Board Name">
	</div>
	<button class="bg-blue-500 p-2 px-4 rounded-lg hover:bg-blue-600 font-semibold text-white transition">Create</button>
	{#if form?.missing}<p class="text-red">Board name is required</p>{/if}
</form>

<div class="grid grid-cols-6 gap-2 mt-2">
	{#each data.boards as b}
		<div class="flex flex-col gap-4 p-4 bg-slate-200 rounded-lg">
			<h2 class="font-bold">{b.name}</h2>
			<a href={`/boards/${b.id}`}>Open</a>
		</div>	
	{/each}
</div>