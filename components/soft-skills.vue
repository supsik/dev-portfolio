<template>
	<div class="soft-skills container">
		<h2>Софт скиллы</h2>
		<ul>
			<li v-for="item in tagsData">
				{{ item }}
			</li>
		</ul>
	</div>
</template>
<script setup lang="ts">
const tagsData = ref([
  "Креативность",
  "Самомотивация",
  "Организованность",
  "Работа в команде",
  "Коммуникабельность",
  "Навыки работы с клиентами",
  "Адаптивность",
  "Стрессоустойчивость",
  "Управление проектами",
  "Работа с приоритетами",
]);
</script>
<style lang='scss'>
.soft-skills {
	ul {
		display: flex;
		gap: 12px;
		flex-wrap: wrap;
		margin-top: 24px;

		li {
			padding: 8px 16px;
			background-color: #1d7bed;
			border-radius: 30px;
			color: #FFF;
			cursor: pointer;
			transition: transform 0.3s ease, box-shadow 0.3s ease;

			&:hover {
				transform: translateY(-2px) scale(1.05);
				box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.4);
			}
		}
	}

	@media (max-width: 768px) {
		ul { gap: 8px }

		li {
			padding: 6px 12px;
			font-size: 14px;
		}
	}

	@media (max-width: 520px) {
		li {
			padding: 4px 8px;
			font-size: 12px;
		}
	}
}
</style>