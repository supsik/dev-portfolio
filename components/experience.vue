<template>
	<div class="experience container">
		<h2 class="title">Опыт работы</h2>
		<p>Я имею опыт работы в области разработки программного обеспечения, где успешно применял свои навыки для решения различных задач.</p>
		<p>Мой опыт включает в себя разработку веб-приложений и UI/UX дизайна.</p>
		<div class="experience__wr">
			<h3>Несколько реальных проектов примеров:</h3>
			<div class="experience__content">
				<div
					class="experience__item"
					v-for="(item, index) in projects"
					:key="index"
					@mousemove="handleMouseMove($event, index)"
					@mouseleave="handleMouseLeave(index)"
				>
					<a
						target="_blank"
						:href="item.link"
						class="experience__link"
						:style="imageTransforms[index]"
					>
						<img :src="item.img" :alt="item.title" loading="lazy">
						<div class="experience__description">
							<div>{{ item.title }}</div>
							<span>{{ item.description }}</span>
						</div>
					</a>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const { width } = useWindowSize();

const projects = ref([
	{
		title       : 'Serenity Agency',
		description : 'Разрабатывал сайт для маркетингового агентства',
		link        : 'https://serenity.agency/',
		img         : '/images/projects/serenity.webp',
	},
	{
		title       : 'Zvet',
		description : 'Разрабатывал интернет-магазин мебели',
		link        : 'https://zvet.ru/',
		img         : '/images/projects/zvet.webp',
	},
	{
		title       : 'Vkusno I Bistro',
		description : 'Разрабатывал сайт доставки еды',
		link        : 'https://vkusnoibistro.com/',
		img         : '/images/projects/vib.webp',
	},
])

const imageTransforms = ref<Record<number, any>>({})

const handleMouseMove = (event: MouseEvent, index: number) => {
	if (width.value < 1024)
		return

	const target = event.currentTarget as HTMLElement;
	const rect = target.getBoundingClientRect();
	
	const mouseX = (event.clientX - rect.left) / rect.width;
	const mouseY = (event.clientY - rect.top) / rect.height;
	
	const rotateY = (mouseX - 0.5) * 15;
	const rotateX = (mouseY - 0.5) * -15;

	const translateX = (mouseX - 0.5) * 20;
	const translateY = (mouseY - 0.5) * 20;
	
	imageTransforms.value[index] = {
		transform  : `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateX(${translateX}px) translateY(${translateY}px) scale3d(1.05, 1.05, 1.05)`,
		transition : 'transform 0.1s ease-out'
	};
};

const handleMouseLeave = (index: number) => {
	imageTransforms.value[index] = {
		transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateX(0px) translateY(0px) scale3d(1, 1, 1)',
		transition: 'transform 0.3s ease-out'
	};
};
</script>

<style lang='scss'>
.experience {
	font-size: clamp(0.75rem, 0.5176rem + 1.005vw, 1rem);

	p { margin-top: 12px }
}

.experience__wr {
	width: 100%;
	margin-top: 16px;
}

.experience__content {
	margin-top: 20px;
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 20px;

	@media (max-width: 768px) {
		grid-template-columns: 1fr;
	}
}

.experience__item {
	position: relative;
	aspect-ratio: 8 / 5;
	transition: .3s;

	@media (max-width: 768px) {
		overflow: hidden;
		border-radius: 8px;
	}
}

.experience__link {
	position: relative;
	display: block;
	width: 100%;
	height: 100%;
	text-decoration: none;
	will-change: transform;
	
	img {
		position: absolute;
		width: 100%;
		height: 100%;
		object-fit: cover;
		top: 0;
		left: 0;
	}
}

.experience__description {
	width: 100%;
	height: 110px;
	padding: 16px;
	color: #FFF;
	background-image: linear-gradient(#00000097, #000);
	position: absolute;
	bottom: 0;
	pointer-events: none;

	div {
		font-size: 24px;
		font-weight: 500;
	}

	span {
		display: block;
		margin-top: 10px;
		font-size: 14px;
	}
}
</style>