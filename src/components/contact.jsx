import { useState } from 'react'
import emailjs from '@emailjs/browser'
import Freelance from './freelance'

const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? 'template_vacnqyl'
const inbox = 'ifecodigitalservices@gmail.com'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [draft, setDraft] = useState('')
  const sending = status === 'sending'

  async function sendEmail(event) {
    event.preventDefault()
    if (sending) return

    const form = event.currentTarget
    const data = new FormData(form)
    const name = data.get('from_name').trim()
    const email = data.get('from_email').trim()
    const message = data.get('message').trim()
    if (!name || !message) {
      setStatus('invalid')
      return
    }

    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    const mailto = `mailto:${inbox}?subject=Portfolio%20enquiry&body=${body}`
    if (!templateId) {
      setStatus('draft')
      window.location.href = mailto
      return
    }

    setStatus('sending')
    try {
      // EmailJS routes submissions to the fixed recipient in the template.
      await emailjs.send('service_a0putky', templateId, {
        name,
        email,
        from_name: name,
        from_email: email,
        reply_to: email,
        title: 'Portfolio enquiry',
        message,
      }, { publicKey: 'VKZbfOKBqBLgiCSy3' })
      form.reset()
      setStatus('success')
    } catch {
      setDraft(mailto)
      setStatus('error')
    }
  }

  return (
    <section data-aos="rise" className="wrap block grid" id="contactSection">
      <Freelance/>
      <form onSubmit={sendEmail} onChange={() => setStatus('idle')}>
        <label>Name<input name="from_name" autoComplete="name" required readOnly={sending} /></label>
        <label>Email<input type="email" name="from_email" autoComplete="email" required readOnly={sending} /></label>
        <label>Message<textarea name="message" rows={5} required readOnly={sending} /></label>
        <button className="button" disabled={sending}>
          {sending ? 'Sending…' : templateId ? 'Send message' : 'Open email draft'}
        </button>
        {!templateId && <div>Send from your email app to <strong>{inbox}</strong></div>}
        <div role="status">
          {status === 'draft' && 'Finish sending in your email app. If it didn’t open, copy the address above.'}
          {status === 'invalid' && 'Please enter your name and message.'}
          {status === 'success' && 'Message sent! I’ll get back to you soon.'}
          {status === 'error' && (
            <>Message failed to send. Try again or email <a href={draft}><u>{inbox}</u></a>.</>
          )}
        </div>
      </form>
    </section>
  )
}
