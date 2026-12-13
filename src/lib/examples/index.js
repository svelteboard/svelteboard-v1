import tickets from './tickets.txt?raw';
import search from './search.txt?raw';
import rating from './rating.txt?raw';
import child from './child.txt?raw';

export function component(source, name = 'App') {
	return { name, type: 'svelte', source };
}

export const examples = [
	{
		slug: 'ticket-total',
		title: 'Calculate a ticket total',
		description:
			'Bind a slider to $state and use $derived to update the total as the ticket count changes.',
		tryIt:
			'Change the ticket price to $30. Can you keep the label and the calculation in sync with one variable?',
		components: [component(tickets)]
	},
	{
		slug: 'filter-list',
		title: 'Filter a list as you type',
		description: 'Combine bind:value with $derived to search a list and show a useful empty state.',
		tryIt:
			'Search for DUNE, then try a title that isn’t in the list. Add it to the books array and watch the results change.',
		components: [component(search)]
	},
	{
		slug: 'rating-input',
		title: 'Build a reusable rating input',
		description:
			'Pass a score and a callback through $props so a parent component can respond to a child’s button clicks.',
		tryIt: 'Open Rating.svelte and add a sixth button. What else in App.svelte needs to change?',
		components: [component(rating), component(child, 'Rating')]
	}
];
