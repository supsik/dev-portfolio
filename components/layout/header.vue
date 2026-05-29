<template>
	<div class="header">
		<div class="header-wr">
			<nuxt-link to="/">LabInt</nuxt-link>
		</div>
	</div>
</template>
<script setup lang="ts">

</script>
<style lang='scss'>
.header {
	width: 100%;
	padding: 16px 24px;
	position: fixed;
	top: 0;
	z-index: 99;
}

.header-wr {
	max-width: 720px;
	border-radius: 40px;
	padding: 16px 20px;
	display: flex;
	justify-content: center;
	background-image: linear-gradient( #ffffff0c 0%, #ffffff25 100%);
	backdrop-filter: blur(4px);
	margin: auto;
	box-shadow: 0 0 4px 0 #00000035;

	a {
		font-size: 28px;
		font-weight: 500;
		transition: .15s;

		&:hover { color: #1360dd }
	}
}
</style>