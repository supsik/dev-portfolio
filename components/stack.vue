<template>
	<div class="schedule-wr container">
		<h2>Стек технологий</h2>
		<div class="schedule__content schedule__content--linear">
			<div class="shedule__marking" />
			<div
				v-for="(item, itemIndex) in scheduleData"
				:key="`linear-${itemIndex}`"
				:style="getScheduleStyle(item, itemIndex)"
				class="shedule__item"
				@mouseenter="showLabel($event, item.name)"
				@mouseleave="removeLabel()"
			>
				<img :style="getImgStyle(itemIndex)" :src="`/icons/${item.imgSrc}.svg`" alt="">
			</div>
		</div>
		<div class="schedule__content schedule__content--circular">
			<div
				v-for="(item, itemIndex) in scheduleData"
				:key="`circular-${itemIndex}`"
				class="circular-progress"
				:class="{ 'active': activeIndex === itemIndex }"
				:style="getCircleStyle(itemIndex)"
				@mouseenter="showLabel($event, item.name)"
				@mouseleave="removeLabel()"
				@click="toggleScore(itemIndex)"
			>
				<svg viewBox="0 0 100 100" class="progress-ring">
					<circle
						cx="50"
						cy="50"
						r="45"
						fill="transparent"
						stroke="#1d7bed20"
						stroke-width="8"
					/>
					<circle
						cx="50"
						cy="50"
						r="45"
						fill="transparent"
						stroke="#1d7bed"
						stroke-width="8"
						stroke-linecap="round"
						:stroke-dasharray="circumference"
						:stroke-dashoffset="getDashOffset(item.score)"
						class="progress-ring__circle"
						:style="{ strokeDashoffset: getDashOffset(item.score) }"
					/>
				</svg>
				
				<!-- Иконка и цифра с переключением -->
				<transition name="switch-fade" mode="out-in">
					<img 
						v-if="activeIndex !== itemIndex"
						:key="`icon-${itemIndex}`"
						:style="getImgStyle(itemIndex)" 
						:src="`/icons/${item.imgSrc}.svg`" 
						:alt="item.name"
						class="tech-icon"
					>
					<div 
						v-else
						:key="`score-${itemIndex}`"
						class="score-badge"
						:style="getScoreBadgeStyle(itemIndex)"
					>
						{{ item.score }}
					</div>
				</transition>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
interface ScheduleItem {
	name   : string;
	score  : number;
	imgSrc : string;
};

const animated = ref(false);
const activeIndex = ref<number | null>(null);
const circumference = 2 * Math.PI * 45;

const scheduleData = ref<ScheduleItem[]>([
	{ name: "vue", score: 10, imgSrc: "vue" },
	{ name: "nuxt", score: 9, imgSrc: "nuxt" },
	{ name: "js", score: 9, imgSrc: "js" },
	{ name: "figma", score: 9, imgSrc: "figma" },
	{ name: "html", score: 10, imgSrc: "html" },
	{ name: "css", score: 10, imgSrc: "css" },
	{ name: "ts", score: 8, imgSrc: "ts" },
	{ name: "scss", score: 10, imgSrc: "scss" },
	{ name: "pinia", score: 10, imgSrc: "pinia" },
]);

const toggleScore = (index: number) => {
	activeIndex.value = activeIndex.value === index ? null : index;
};

const getDashOffset = (score: number) => {
	const progress = score / 10;
	const offset = circumference * (1 - progress);
	return animated.value ? offset : circumference;
};

const showLabel = (event: any, name: string) => {
	const el = document.createElement("div");
	el.className  = "schedule__label";
	el.innerText  = name;
	el.style.left = event?.clientX + 12 + "px";
	el.style.top  = event?.clientY - 28 + "px";
	document.body.appendChild(el);
};

const removeLabel = () => {
	const label = document.querySelector(".schedule__label");
	if (label) document.body.removeChild(label as HTMLElement);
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
	const delay = index * 160;
	return {
		transitionDelay: delay + "ms",
		maxHeight: animated.value ? targetHeight : "0px",
	};
};

const getCircleStyle = (index: number) => {
	const delay = index * 160;
	return {
		transitionDelay: delay + "ms",
		transform: animated.value ? "scale(1)" : "scale(0)",
	}
};

const getScoreBadgeStyle = (index: number) => {
	const delay = index * 100;
	return {
		transitionDelay: delay + 'ms',
	}
};

onMounted(() => {
	setTimeout(() => animated.value = true, 450);
});
</script>

<style lang="scss" scoped>
.schedule-wr {
	width: 100%;
	padding: 20px;
	
	h2 {
		text-align: center;
		margin-bottom: 52px;
	}

	@media (max-width: 520px) {
		h2 {
			margin-bottom: 0;
		}
	}
}

.schedule__content--linear {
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

	.shedule__marking {
		position: absolute;
		z-index: 1;
		width: 100%;
		height: 100px;
		background-image: url('/images/shedule-bg.png');
		opacity: .5;
	}
}

.schedule__content--circular {
	display: none;
	width: 100%;
	grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
	gap: 30px;
	justify-items: center;
	align-items: center;
	padding: 20px;
	position: relative;
	margin-top: 32px;
}

.circular-progress {
	position: relative;
	width: 100px;
	height: 100px;
	cursor: pointer;
	transition: transform 0.8s cubic-bezier(0.34, 1.2, 0.64, 1);
	transform: scale(0);
	
	&:hover {
		transform: scale(1.05) !important;
	}
}

.progress-ring {
	width: 100%;
	height: 100%;
	transform: rotate(-90deg);
}

.progress-ring__circle {
	transition: stroke-dashoffset 1s ease-in-out;
	transition-delay: inherit;
}

.tech-icon {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 32px;
	height: 32px;
	object-fit: contain;
	z-index: 2;
	pointer-events: none;
}

.score-badge {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 48px;
	height: 48px;
	background: linear-gradient(135deg, #1d7bed, #0e5bb3);
	color: white;
	font-size: 20px;
	font-weight: bold;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 2;
	pointer-events: none;
	box-shadow: 0 4px 15px rgba(29, 123, 237, 0.3);
	animation: pulse 0.5s ease;
}

.switch-fade-enter-active,
.switch-fade-leave-active {
	transition: all 0.3s cubic-bezier(0.34, 1.2, 0.64, 1);
}

.switch-fade-enter-from {
	opacity: 0;
	transform: translate(-50%, -50%) scale(0.5);
}

.switch-fade-leave-to {
	opacity: 0;
	transform: translate(-50%, -50%) scale(0.5);
}

@keyframes pulse {
	0% {
		transform: translate(-50%, -50%) scale(0.8);
		opacity: 0;
	}
	50% {
		transform: translate(-50%, -50%) scale(1.1);
	}
	100% {
		transform: translate(-50%, -50%) scale(1);
		opacity: 1;
	}
}

.schedule__label {
	position: fixed;
	padding: 8px 14px;
	background-color: #1d7bedcf;
	backdrop-filter: blur(8px);
	color: white;
	border-radius: 8px;
	font-size: 14px;
	font-weight: 500;
	pointer-events: none;
	z-index: 1000;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
	white-space: nowrap;
	
	&::before {
		content: '';
		position: absolute;
		left: -6px;
		top: 50%;
		transform: translateY(-50%);
		width: 0;
		height: 0;
		border-right: 6px solid #1d7bedcf;
		border-top: 6px solid transparent;
		border-bottom: 6px solid transparent;
	}
}

@media (max-width: 520px) {
	.schedule__content--linear {
		display: none;
	}
	
	.schedule__content--circular {
		display: grid;
	}
}

@media (max-width: 480px) {
	.schedule__content--circular {
		grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
		gap: 20px;
	}
	
	.circular-progress {
		width: 80px;
		height: 80px;
	}
	
	.tech-icon {
		width: 28px;
		height: 28px;
	}
	
	.score-badge {
		width: 40px;
		height: 40px;
		font-size: 16px;
	}
}

@media (max-width: 400px) {
	.schedule__content--circular {
		grid-template-columns: repeat(auto-fill, minmax(70px, 1fr));
		gap: 15px;
	}
	
	.circular-progress {
		width: 70px;
		height: 70px;
	}
	
	.tech-icon {
		width: 24px;
		height: 24px;
	}
	
	.score-badge {
		width: 36px;
		height: 36px;
		font-size: 14px;
	}
}
</style>