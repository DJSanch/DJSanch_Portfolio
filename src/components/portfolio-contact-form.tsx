"use client"

import { FormEvent, useState } from "react"
import { ArrowUpRight } from "lucide-react"

export function PortfolioContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message.")
      }

      setFormData({ name: "", email: "", subject: "", message: "" })
      setStatus({ type: "success", message: "Message sent successfully." })
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Failed to send message.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="portfolio-contact-form" onSubmit={handleSubmit}>
      <div className="portfolio-contact-fields">
        <label>
          <span>Name</span>
          <input
            name="name"
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            required
          />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input
          name="subject"
          type="text"
          placeholder="What's this about?"
          value={formData.subject}
          onChange={(event) => setFormData({ ...formData, subject: event.target.value })}
          required
        />
      </label>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          placeholder="Tell me about your project or just say hello..."
          rows={5}
          value={formData.message}
          onChange={(event) => setFormData({ ...formData, message: event.target.value })}
          required
        />
      </label>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send message"}
        {!isSubmitting && <ArrowUpRight size={15} aria-hidden="true" />}
      </button>
      {status && (
        <p className={`portfolio-contact-status ${status.type}`} role="status">
          {status.message}
        </p>
      )}
      {status?.type === "error" && (
        <a
          className="portfolio-contact-direct"
          href={`mailto:danieljohnhenrickd.sanchez@gmail.com?subject=${encodeURIComponent(formData.subject || "Portfolio inquiry")}&body=${encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
          )}`}
        >
          Email directly instead
        </a>
      )}
    </form>
  )
}
