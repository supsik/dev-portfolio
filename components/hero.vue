<template>
	<div class="hero container">
		<div class="hero__pfp">
			<img src="/images/pfp.jpg" alt="">
		</div>
		<h1>- Evan You -</h1>
		<ul class="hero__soc-section">
			<li>Телеграм: <a href="https://t.me/un_partisano">@un_partisano</a></li>
			<li>Почта: <a href="mailto:hasboliev@gmail.com">hasboliev@gmail.com</a></li>
			<li>Телефон: <a href="tel:+79094765069">+7 909 476-50-69</a></li>
		</ul>
	</div>
</template>
<script setup lang="ts">

</script>
<style lang='scss'>
.hero {
	display: flex;
	flex-direction: column;
	align-items: center;

	h1 {
		font-size: clamp(1.25rem, 0.8257rem + 1.8349vw, 2rem);
		margin-top: 24px;
	}
}

.hero__pfp {
	width: 30%;
	max-width: 240px;
	aspect-ratio: 1;
	border-radius: 100%;
	overflow: hidden;

	img {
		width: 100%;
		height: 100%;
	}
}

.hero__soc-section {
	margin-top: 18px;
	display: flex;
	flex-direction: column;
	gap: 16px;

	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	a {
		color: #1d7bed;
		position: relative;
		margin-left: 12px;

		&::before {
			transform-origin: 100% 50%;
			transform: scale3d(0, 1, 1);
			transition:
				transform 0.4s,
				-webkit-transform 0.4s;
			content: "";
			height: 1px;
			width: 100%;
			background-color: #1d7bed;
			position: absolute;
			left: 0;
			bottom: -2px;
			pointer-events: none;
		}

		&:hover::before {
			transform-origin: 0% 50%;
			transform: scale3d(1, 1, 1);
		}
	}
}
</style>