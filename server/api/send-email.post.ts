// server/api/send-email.post.ts
import { Resend } from 'resend'

interface EmailBody {
	name    : string
	phone   : string
	email   : string
	comment : string
}

export default defineEventHandler(async (event) => {
	try {
		const body = await readBody<EmailBody>(event)

		if (!body.name || !body.name.trim()) {
			throw createError({
				statusCode: 400,
				message: 'Имя обязательно для заполнения'
			})
		}

		if (!body.email || !body.email.trim()) {
			throw createError({
				statusCode: 400,
				message: 'Email обязателен для заполнения'
			})
		}
		
		const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/
		if (!emailRegex.test(body.email)) {
			throw createError({
				statusCode: 400,
				message: 'Введите корректный email адрес'
			})
		}
		
		if (!body.comment || !body.comment.trim()) {
			throw createError({
				statusCode: 400,
				message: 'Комментарий обязателен для заполнения'
			})
		}
		
		if (body.comment.length < 10) {
			throw createError({
				statusCode: 400,
				message: 'Комментарий должен содержать минимум 10 символов'
			})
		}
		
		const resend = new Resend('re_VbDKYf99_LcQewsUeeLbievb9PAmtpqAh');
		
		await resend.emails.send({
			from    : 'onboarding@resend.dev',
			to      : 'hasboliev@gmail.com',
			subject : `Новое сообщение от ${body.name}`,
			replyTo : body.email,
			html: `
				<!DOCTYPE html>
				<html>
				<head>
					<style>
						body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
						.container { max-width: 600px; margin: 0 auto; padding: 20px; }
						.header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; }
						.content { padding: 20px; background: #f9f9f9; }
						.field { margin-bottom: 15px; }
						.label { font-weight: bold; color: #555; }
						.value { margin-top: 5px; padding: 10px; background: white; border-radius: 5px; }
						.footer { text-align: center; padding: 20px; font-size: 12px; color: #999; }
					</style>
				</head>
				<body>
					<div class="container">
						<div class="header">
							<h2>📬 Новое сообщение с портфолио</h2>
						</div>
						<div class="content">
							<div class="field">
								<div class="label">👤 Имя:</div>
								<div class="value">${body.name}</div>
							</div>
							<div class="field">
								<div class="label">📞 Телефон:</div>
								<div class="value">${body.phone || 'Не указан'}</div>
							</div>
							<div class="field">
								<div class="label">✉️ Email:</div>
								<div class="value">${body.email}</div>
							</div>
							<div class="field">
								<div class="label">💬 Комментарий:</div>
								<div class="value">${body.comment.replace(/\n/g, '<br>')}</div>
							</div>
						</div>
						<div class="footer">
							<p>Отправлено через форму обратной связи</p>
						</div>
					</div>
				</body>
				</html>
			`,
			text: `
				Новое сообщение с портфолио
				
				Имя: ${body.name}
				Телефон: ${body.phone || 'Не указан'}
				Email: ${body.email}
				Комментарий: ${body.comment}
				
				Отправлено через форму обратной связи
			`
		});

		await resend.emails.send({
			from    : 'onboarding@resend.dev',
			to      : body.email,
			subject : 'Копия вашего сообщения',
			html: `
				<!DOCTYPE html>
				<html>
				<head>
					<style>
						body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
						.container { max-width: 600px; margin: 0 auto; padding: 20px; }
						.header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; }
						.content { padding: 20px; background: #f9f9f9; }
						.message { background: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
						.footer { text-align: center; padding: 20px; font-size: 12px; color: #999; }
					</style>
				</head>
				<body>
					<div class="container">
						<div class="header">
							<h2>🙏 Спасибо за ваше сообщение!</h2>
						</div>
						<div class="content">
							<p>Здравствуйте, <strong>${body.name}</strong>!</p>
							<p>Я получил ваше сообщение и свяжусь с вами в ближайшее время.</p>
							<h3>📝 Копия вашего сообщения:</h3>
							<div class="message">
								<p><strong>Телефон:</strong> ${body.phone || 'Не указан'}</p>
								<p><strong>Email:</strong> ${body.email}</p>
								<p><strong>Комментарий:</strong></p>
								<p>${body.comment.replace(/\n/g, '<br>')}</p>
							</div>
							<p>С уважением,<br>Evan You</p>
						</div>
						<div class="footer">
							<p>Это автоматическое сообщение, пожалуйста, не отвечайте на него</p>
						</div>
					</div>
				</body>
				</html>
			`,
			text: `
				Спасибо за ваше сообщение!
				
				Здравствуйте, ${body.name}!
				
				Я получил ваше сообщение и свяжусь с вами в ближайшее время.
				
				Копия вашего сообщения:
				
				Телефон: ${body.phone || 'Не указан'}
				Email: ${body.email}
				Комментарий: ${body.comment}
				
				С уважением,
				Разработчик
			`
		})
		
		return {
			success: true,
			message: 'Сообщение успешно отправлено! Я свяжусь с вами в ближайшее время.'
		}
		
	} catch (error: any) {
		console.error('Ошибка отправки email:', error)

		if (error.statusCode) {
			throw createError({
				statusCode: error.statusCode,
				message: error.message || 'Ошибка при отправке сообщения'
			})
		}
		
		throw createError({
			statusCode: 500,
			message: error.message || 'Ошибка при отправке сообщения. Попробуйте позже.'
		})
	}
})