<template>
	<div class="schedule-wr container">
		<h2>Стек технологий</h2>
		<div class="schedule__content">
			<div class="shedule__marking" />
			<div
				v-for="(item, itemIndex) in scheduleData"
				:key="itemIndex"
				:style="getScheduleStyle(item, itemIndex)"
				class="shedule__item"
				@mouseenter="showLabel($event, item.name)"
				@mouseleave="removeLabel()"
			>
				<img :style="getImgStyle(itemIndex)" :src="`/icons/${item.imgSrc}.svg`" alt="">
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
interface ScheduleItem {
	name: string;
	score: number;
	imgSrc: string;
};

const animated = ref(false);

const scheduleData = ref<ScheduleItem[]>([
	{
		name: "vue",
		score: 10,
		imgSrc: "vue",
	},
	{
		name: "nuxt",
		score: 9,
		imgSrc: "nuxt",
	},
	{
		name: "js",
		score: 9,
		imgSrc: "js",
	},
	{
		name: "figma",
		score: 9,
		imgSrc: "figma",
	},
	{
		name: "html",
		score: 10,
		imgSrc: "html",
	},
	{
		name: "css",
		score: 10,
		imgSrc: "css",
	},
	{
		name: "ts",
		score: 8,
		imgSrc: "ts",
	},
	{
		name: "scss",
		score: 10,
		imgSrc: "scss",
	},
	{
		name: "pinia",
		score: 10,
		imgSrc: "pinia",
	},
]);

const showLabel = (event: any, name: string) => {
	const el = document.createElement("div");

	el.className   = "schedule__label";
	el.innerText   = name;
	el.style.left  = event?.clientX + 12 + "px";
	el.style.top   = event?.clientY - 28 + "px";

	document.body.appendChild(el);
};

const removeLabel = () => {
	document.body.removeChild(document.querySelector(".schedule__label") as HTMLElement);
};

const getImgStyle = (index: number) => {
	const delay = index * 100;

	return {
		opacity: animated.value ? '1' : '0',
		transition: "opacity .8s ease",
		transitionDelay: delay + 'ms',
	}
};

const getScheduleStyle = (item: ScheduleItem, index: number) => {
	const targetHeight = item.score * 10 + "px";
	const delay        = index * 160;

	return {
		transitionDelay : delay + "ms",
		maxHeight       : animated.value ? targetHeight : "0px",
	};
};

onMounted(() => {
	setTimeout(() => animated.value = true, 450);
});
</script>
<style lang="scss">
.schedule-wr {
	width: 100%;
}

.schedule__content {
	width: 100%;
	height: 100px;
	margin-top: 52px;
	display: flex;
	position: relative;
	align-items: flex-end;
	justify-content: space-between;
	gap: 42px;
	background-image: linear-gradient(#0eadf700, #0eadf72e);
	border-bottom: 1px solid #1d7bed;

	.shedule__item {
		width: 4px;
		height: 100%;
		background-color: #1d7aed65;
		transition: max-height 0.8s ease;
		position: relative;
		z-index: 3;
		cursor: pointer;

		img {
			position: absolute;
			top: -23px;
			transform: translateX(-38%);
		}
	}
}

.shedule__marking {
	position: absolute;
	z-index: 1;
	width: 100%;
	height: 100px;
	background-image: url('/images/shedule-bg.png');
	opacity: .5;
}

.schedule__label {
	position: fixed;
	padding: 6px 12px;
	background-color: #1d7aedcf;
	color: white;
	border-radius: 4px;
	pointer-events: none;
}
</style>