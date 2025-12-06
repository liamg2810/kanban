<script lang="ts">
	import { enhance } from "$app/forms";

	let {username}: {username: string} = $props()
</script>

<div class="flex h-12 justify-between bg-slate-200 p-4 items-center mb-4">
	<nav>
		<a href="/">Home</a>
	</nav>

	<div class="flex gap-4">
		<span>Hello, {username}</span>
		<form action="/?/logout" method="post" use:enhance>
			<button>Logout</button>
		</form>
	</div>
</div>