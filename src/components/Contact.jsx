import { useState } from 'react'
import { ArrowUpRight, CodeXml, Link, Mail, Send } from 'lucide-react'
import '../contact.css'

const socialOptions = [
  { id: 'github', name: 'GitHub', icon: CodeXml },
  { id: 'linkedin', name: 'LinkedIn', icon: Link },
]

function SocialLink({ href, icon: Icon, children, onClick }) {
  return (
    <a className="contact-link" href={href} onClick={onClick}>
      <Icon size={17} aria-hidden="true" />
      <span>{children}</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

export default function Contact({ profile, onEvent }) {
  const [feedback, setFeedback] = useState('')
  const [sending, setSending] = useState(false)
  const email = profile.email?.trim()
  const endpoint = profile.formEndpoint?.trim()
  const canEmail = email && !/@(?:example\.(?:com|net|org)|[^@]+\.example)$/i.test(email)
  const socialLinks = socialOptions.filter(({ id }) => profile.socials?.[id])

  async function submit(event) {
    event.preventDefault()
    if (sending) return

    const form = event.currentTarget
    const data = new FormData(form)

    for (const field of ['name', 'email', 'message']) {
      const value = String(data.get(field) ?? '').trim()
      const input = form.elements.namedItem(field)
      if (!value) {
        input.setCustomValidity('Please fill in this field.')
        input.reportValidity()
        return
      }
      data.set(field, value)
    }

    if (endpoint) {
      setSending(true)
      setFeedback('Sending your message…')
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        })
        if (!response.ok) throw new Error('Contact endpoint rejected the message')
        form.reset()
        setFeedback('Your message was sent.')
        onEvent?.('contact_send')
      } catch {
        setFeedback('The message couldn’t be sent. Please try again.')
      } finally {
        setSending(false)
      }
      return
    }

    if (!canEmail) {
      setFeedback('Sample form ready. Set a contact email to open a draft.')
      return
    }

    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nFrom ${data.get('name')}\nReply to ${data.get('email')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setFeedback('Your email app can open the draft. Send it from there.')
    onEvent?.('contact_draft')
  }

  function clearValidation(event) {
    event.target.setCustomValidity('')
  }

  return (
    <div className="contact-panel">
      <div className="contact-details">
        <div className="contact-symbol"><Mail size={23} aria-hidden="true" /></div>
        <h3>Get in touch</h3>
        <p>Tell me what you’re working on and how I might help.</p>
        <div className="contact-links">
          {canEmail && (
            <SocialLink href={`mailto:${email}`} icon={Mail} onClick={() => onEvent?.('contact_link', { destination: 'email' })}>
              {email}
            </SocialLink>
          )}
          {socialLinks.map(({ id, name, icon }) => (
            <SocialLink key={id} href={profile.socials[id]} icon={icon} onClick={() => onEvent?.('contact_link', { destination: id })}>
              {name}
            </SocialLink>
          ))}
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <div className="contact-fields">
          <label>
            <span>Name</span>
            <input name="name" autoComplete="name" required maxLength={100} onInput={clearValidation} />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required maxLength={254} onInput={clearValidation} />
          </label>
        </div>
        <label>
          <span>Message</span>
          <textarea name="message" rows="4" required maxLength={endpoint ? 5000 : 1200} onInput={clearValidation} />
        </label>
        <div className="contact-submit">
          <button className="primary-button" type="submit" disabled={sending}>
            {endpoint ? 'Send message' : canEmail ? 'Open email draft' : 'Preview message'} <Send size={16} aria-hidden="true" />
          </button>
          {!endpoint && <p>{canEmail ? 'Opens your email app.' : 'Sample form. Add a contact email to enable delivery.'}</p>}
        </div>
        <p className="contact-status" role="status">{feedback}</p>
      </form>
    </div>
  )
}
