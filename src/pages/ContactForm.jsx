import { useState } from 'react'

const INITIAL = { fullName: '', email: '', phone: '', password: '' }

function validate(fields) {
  const errors = {}

  if (!fields.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  } else if (fields.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.'
  }

  if (!fields.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!fields.phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else if (!/^\+?[\d\s\-().]{7,15}$/.test(fields.phone)) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (!fields.password) {
    errors.password = 'Password is required.'
  } else if (fields.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

export default function ContactForm() {
  const [fields, setFields] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    // Validate live once field was touched
    if (touched[name]) {
      const newErrors = validate({ ...fields, [name]: value })
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }))
    }
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const newErrors = validate(fields)
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const allTouched = { fullName: true, email: true, phone: true, password: true }
    setTouched(allTouched)
    const newErrors = validate(fields)
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
    }
  }

  function handleReset() {
    setFields(INITIAL)
    setErrors({})
    setTouched({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <section className="form-page">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2 className="success-title">Submission Successful!</h2>
          <p className="success-body">
            Thanks, <strong>{fields.fullName}</strong>! We received your details and will be
            in touch at <strong>{fields.email}</strong>.
          </p>
          <button className="btn btn-primary" onClick={handleReset}>
            Submit Another Response
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="form-page">
      <div className="form-card">
        <h1 className="form-title">Contact Us</h1>
        <p className="form-subtitle">Fill in the details below and we'll get back to you.</p>

        <form onSubmit={handleSubmit} noValidate className="form">
          {/* Full Name */}
          <div className={`form-group ${errors.fullName && touched.fullName ? 'has-error' : ''}`}>
            <label htmlFor="fullName" className="form-label">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className="form-input"
              placeholder="John Doe"
              value={fields.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby={errors.fullName ? 'fullName-err' : undefined}
              aria-invalid={!!errors.fullName}
            />
            {errors.fullName && touched.fullName && (
              <span id="fullName-err" className="form-error" role="alert">
                {errors.fullName}
              </span>
            )}
          </div>

          {/* Email */}
          <div className={`form-group ${errors.email && touched.email ? 'has-error' : ''}`}>
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              placeholder="john@example.com"
              value={fields.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby={errors.email ? 'email-err' : undefined}
              aria-invalid={!!errors.email}
            />
            {errors.email && touched.email && (
              <span id="email-err" className="form-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          {/* Phone */}
          <div className={`form-group ${errors.phone && touched.phone ? 'has-error' : ''}`}>
            <label htmlFor="phone" className="form-label">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className="form-input"
              placeholder="+1 (555) 000-0000"
              value={fields.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby={errors.phone ? 'phone-err' : undefined}
              aria-invalid={!!errors.phone}
            />
            {errors.phone && touched.phone && (
              <span id="phone-err" className="form-error" role="alert">
                {errors.phone}
              </span>
            )}
          </div>

          {/* Password */}
          <div className={`form-group ${errors.password && touched.password ? 'has-error' : ''}`}>
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              placeholder="Min. 6 characters"
              value={fields.password}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby={errors.password ? 'password-err' : undefined}
              aria-invalid={!!errors.password}
            />
            {errors.password && touched.password && (
              <span id="password-err" className="form-error" role="alert">
                {errors.password}
              </span>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Submit
          </button>
        </form>
      </div>
    </section>
  )
}
