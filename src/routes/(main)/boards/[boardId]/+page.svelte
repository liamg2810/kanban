<script lang="ts">
	import { enhance } from "$app/forms";
	import type { PageProps } from "./$types";

	let {data}: PageProps = $props();
</script>

<h1 class="font-bold text-5xl mb-4">
	Board - {data.data}
</h1>

<div class="flex w-full gap-4 overflow-x-auto">
	{#each data.epics as e}
		<div class="grid grid-rows-[auto_1fr_auto]  min-w-64 bg-slate-200 p-4 rounded-lg h-fit">
			<span class="text-3xl font-bold">
				{e.name}
				<hr class="mt-2"/>
			</span>
		
			<div class="flex flex-col gap-4 pr-1 py-2 my-2 items-start max-h-96 overflow-x-hidden overflow-y-auto">
				{#each e.tasks as t}
					<span class="bg-white p-2 rounded-lg w-full">{t.name}</span>
				{/each}
			</div>
			
			<form method="post" action="?/createTask" use:enhance>
				<hr class="mb-2"/>
				<input type="hidden" name="epicId" value={e.id} />
				
				<div class="grid grid-cols-2 h-12 gap-2">
					<input class="rounded-lg" name="taskName" placeholder="Task" />
					<button class="bg-blue-500 rounded-lg text-white font-semibold hover:bg-blue-600 hover:cursor-pointer transition">Create</button>
				</div>
			</form>
		</div>
	{/each}

	<form action="?/createEpic" class="mb-6 flex h-12 gap-2" method="post" use:enhance>
		<input class="rounded-lg" placeholder="Epic" name="epicName"/>
		<button class="bg-blue-500 p-2 rounded-lg text-white font-semibold hover:bg-blue-600 hover:cursor-pointer transition">Create</button>
	</form>
</div>