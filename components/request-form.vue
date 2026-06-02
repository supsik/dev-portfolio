<template>
	<div class="contact-form container" id="contact">
		<h2 class="title">Свяжитесь со мной</h2>
		<p class="subtitle">Заполните форму, и я свяжусь с вами в ближайшее время</p>
		<form @submit.prevent="handleSubmit" class="form">
			<div class="form__group">
				<label for="name" class="form__label">Имя <span class="required">*</span></label>
				<input
					id="name"
					v-model="formData.name"
					type="text"
					class="form__input"
					:class="{ 'error': errors.name }"
					placeholder="Введите ваше имя"
					:disabled="pending"
					required
				/>
				<span v-if="errors.name" class="form__error">{{ errors.name }}</span>
			</div>
			<div class="form__group">
				<label for="phone" class="form__label">Телефон</label>
				<input
					id="phone"
					v-model="formData.phone"
					type="tel"
					class="form__input"
					:class="{ 'error': errors.phone }"
					placeholder="+7 (___) ___-__-__"
					:disabled="pending"
				/>
				<span v-if="errors.phone" class="form__error">{{ errors.phone }}</span>
			</div>
			<div class="form__group">
				<label for="email" class="form__label">Email <span class="required">*</span></label>
				<input
					id="email"
					v-model="formData.email"
					type="email"
					class="form__input"
					:class="{ 'error': errors.email }"
					placeholder="example@mail.com"
					:disabled="pending"
					required
				/>
				<span v-if="errors.email" class="form__error">{{ errors.email }}</span>
			</div>
			<div class="form__group">
				<label for="comment" class="form__label">Комментарий <span class="required">*</span></label>
				<textarea
					id="comment"
					v-model="formData.comment"
					class="form__textarea"
					:class="{ 'error': errors.comment }"
					placeholder="Расскажите о вашем проекте..."
					rows="5"
					:disabled="pending"
					required
				></textarea>
				<span v-if="errors.comment" class="form__error">{{ errors.comment }}</span>
			</div>
			<button type="submit" class="form__button" :disabled="pending">
				<span v-if="!pending">Отправить сообщение</span>
				<span v-else class="loader"></span>
			</button>
			<div v-if="notification.show" class="form__notification" :class="notification.type">
				{{ notification.message }}
			</div>
		</form>
	</div>
</template>

<script setup lang="ts">
interface FormData {
	name    : string
	phone   : string
	email   : string
	comment : string
}

interface Notification {
	show    : boolean
	type    : 'success' | 'error' | ''
	message : string
}

const formData = reactive<FormData>({
	name    : '',
	phone   : '',
	email   : '',
	comment : ''
})

const errors = reactive({
	name    : '',
	phone   : '',
	email   : '',
	comment : ''
})

const notification = reactive<Notification>({
	show    : false,
	type    : '',
	message : ''
})

const submitData = ref<any>(null)

const { pending, execute, status, data } = useAsyncData(
	'sendEmail',
	async () => {
		if (!submitData.value) return null
		
		const response = await $fetch('/api/send-email', {
			method : 'POST',
			body   : submitData.value
		})
		return response
	},
	{
		immediate: false,
		server: false,
		deep: false
	}
)

const validateForm = (): boolean => {
	let isValid = true
	
	Object.keys(errors).forEach(key => {
		errors[key as keyof typeof errors] = ''
	})
	
	if (!formData.name.trim()) {
		errors.name = 'Имя обязательно для заполнения'
		isValid = false
	} else if (formData.name.length < 2) {
		errors.name = 'Имя должно содержать минимум 2 символа'
		isValid = false
	}
	
	if (formData.phone && !/^[\d\s\+\(\)\-]+$/.test(formData.phone)) {
		errors.phone = 'Введите корректный номер телефона'
		isValid = false
	}
	
	const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/
	if (!formData.email.trim()) {
		errors.email = 'Email обязателен для заполнения'
		isValid = false
	} else if (!emailRegex.test(formData.email)) {
		errors.email = 'Введите корректный email адрес'
		isValid = false
	}
	
	if (!formData.comment.trim()) {
		errors.comment = 'Комментарий обязателен для заполнения'
		isValid = false
	} else if (formData.comment.length < 10) {
		errors.comment = 'Комментарий должен содержать минимум 10 символов'
		isValid = false
	}
	
	return isValid
}

const showNotification = (type: 'success' | 'error', message: string) => {
	notification.type = type
	notification.message = message
	notification.show = true
	
	setTimeout(() => {
		notification.show = false
	}, 5000)
}

const handleSubmit = async () => {
	if (!validateForm()) {
		return
	}
	
	submitData.value = {
		name    : formData.name,
		phone   : formData.phone || 'Не указан',
		email   : formData.email,
		comment : formData.comment
	}
	
	await execute()
	
	if (status.value === 'success' && data.value?.success) {
		showNotification('success', 'Сообщение успешно отправлено! Я свяжусь с вами в ближайшее время.')
		
		formData.name = ''
		formData.phone = ''
		formData.email = ''
		formData.comment = ''
	} else if (status.value === 'error') {
		showNotification('error', 'Произошла ошибка при отправке. Попробуйте позже.')
	}
}
</script>

<style lang="scss" scoped>
.contact-form {
	margin-bottom: 52px;

	.subtitle {
		text-align: center;
		color: #ADADAD;
		margin-top: 4px;
		font-size: 14px;
	}
}

.form {
	width: 100%;
	max-width: 420px;
	margin: 24px auto 0;
}

.form__group {
	margin-bottom: 24px;
}

.form__label {
	display: block;
	margin-bottom: 8px;
	font-weight: 500;
	color: #333;
	
	.required {
		color: #e74c3c;
	}
}

.form__input,
.form__textarea {
	width: 100%;
	padding: 12px 16px;
	border: 2px solid #e0e0e0;
	border-radius: 12px;
	font-size: 16px;
	transition: all 0.3s ease;
	font-family: inherit;
	
	&:focus {
		outline: none;
		border-color: #4a90e2;
		box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
	}
	
	&.error {
		border-color: #e74c3c;
	}
	
	&:disabled {
		background-color: #f5f5f5;
		cursor: not-allowed;
	}
}

.form__textarea {
	resize: none;
	min-height: 120px;
}

.form__error {
	display: block;
	margin-top: 6px;
	font-size: 13px;
	color: #e74c3c;
}

.form__button {
	width: 100%;
	padding: 14px;
	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	color: white;
	border: none;
	border-radius: 12px;
	font-size: 18px;
	font-weight: 600;
	cursor: pointer;
	transition: transform 0.2s ease, box-shadow 0.2s ease;
	
	&:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
	}
	
	&:active:not(:disabled) {
		transform: translateY(0);
	}
	
	&:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}
}

.form__notification {
	margin-top: 20px;
	padding: 12px 16px;
	border-radius: 12px;
	font-size: 14px;
	animation: slideIn 0.3s ease;
	
	&.success {
		background-color: #d4edda;
		color: #155724;
		border: 1px solid #c3e6cb;
	}
	
	&.error {
		background-color: #f8d7da;
		color: #721c24;
		border: 1px solid #f5c6cb;
	}
}

.loader {
	display: inline-block;
	width: 20px;
	height: 20px;
	border: 2px solid #ffffff;
	border-radius: 50%;
	border-top-color: transparent;
	animation: spin 0.6s linear infinite;
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}

@keyframes slideIn {
	from {
		transform: translateY(-10px);
		opacity: 0;
	}
	to {
		transform: translateY(0);
		opacity: 1;
	}
}

@media (max-width: 768px) {
	.contact-form {
		padding: 24px;
		margin-top: 40px;
		
		.subtitle { font-size: clamp(0.75rem, 0.5176rem + 1.005vw, 1rem) }
	}
}
</style>