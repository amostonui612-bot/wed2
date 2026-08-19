import { useState } from 'react'
import { submitVendorApplication } from '@/lib/supabase'

const boothZones = [
  { value: 'Yellow Zone', price: '$1,500', size: '10x10 ft' },
  { value: 'Red Zone', price: '$3,000', size: '20x20 ft' },
  { value: 'Blue Zone', price: '$5,000', size: '30x30 ft' },
  { value: 'Gold Zone', price: '$7,000', size: '40x40 ft' },
]

const initialState = {
  business_name: '',
  first_name: '',
  last_name: '',
  mobile: '',
  email: '',
  address: '',
  website: '',
  social_handles: '',
  primary_items: '',
  industry_category: '',
  years_in_business: '',
  ethnicity: '',
  booth_zone: 'Yellow Zone',
  terms_accepted: false,
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^\+?[0-9][0-9\s\-().]{6,17}$/
const ADDRESS_REGEX = /^\d+\s+.+/ // must start with a street number, e.g. "123 Main St"

export default function VendorApplicationPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState(initialState)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    let msg = ''
    if (name === 'email' && value.trim() && !EMAIL_REGEX.test(value.trim())) {
      msg = 'Enter a valid email address, e.g. name@example.com'
    }
    if (name === 'mobile' && value.trim() && !PHONE_REGEX.test(value.trim())) {
      msg = 'Enter a valid phone number, e.g. +1 555-123-4567'
    }
    if (name === 'address' && value.trim() && !ADDRESS_REGEX.test(value.trim())) {
      msg = 'Include a street number, e.g. 123 Main St, City, State'
    }
    setFieldErrors((prev) => ({ ...prev, [name]: msg }))
  }

  const validateStep1 = () => {
    if (!formData.business_name.trim()) return 'Business name is required'
    if (!formData.first_name.trim()) return 'First name is required'
    if (!formData.last_name.trim()) return 'Last name is required'
    if (!formData.mobile.trim()) return 'Mobile number is required'
    if (!PHONE_REGEX.test(formData.mobile.trim())) return 'Please enter a valid phone number (e.g. +1 555-123-4567)'
    if (!formData.email.trim()) return 'Email is required'
    if (!EMAIL_REGEX.test(formData.email.trim())) return 'Please enter a valid email address (e.g. name@example.com)'
    if (!formData.address.trim()) return 'Address is required'
    if (!ADDRESS_REGEX.test(formData.address.trim())) return 'Please enter a complete address including a street number'
    return ''
  }

  const validateStep2 = () => {
    if (!formData.website.trim()) return 'Website is required'
    if (!formData.industry_category.trim()) return 'Industry category is required'
    if (!formData.years_in_business.trim()) return 'Years in business is required'
    return ''
  }

  const handleNext = () => {
    const err = step === 1 ? validateStep1() : validateStep2()
    if (err) {
      setError(err)
      return
    }
    setError('')
    setStep((s) => s + 1)
  }

  const handleBack = () => {
    setError('')
    setStep((s) => s - 1)
  }

  const handleSubmit = async () => {
    if (!formData.terms_accepted) {
      setError('You must accept the terms to continue')
      return
    }
    setSubmitting(true)
    setError('')
    const { error: submitError } = await submitVendorApplication(formData)
    setSubmitting(false)
    if (submitError) {
      setError('Something went wrong submitting your application. Please try again.')
      return
    }
    setSuccess(true)
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-primary-navy mb-4">Application Submitted!</h1>
        <p className="text-gray-600 mb-8">
          Thank you for applying to Invest Fest. We'll review your application and get back to you within 5-7
          business days. You can check your status anytime using your email on the Check Status page.
        </p>
        <a href="/" className="btn-primary">Back to Home</a>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="section-title text-center mb-2">Vendor Application</h1>
      <p className="text-center text-gray-600 mb-8">Step {step} of 3</p>

      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map((n) => (
          <div key={n} className={`h-2 flex-1 rounded-full ${n <= step ? 'bg-primary-orange' : 'bg-gray-200'}`} />
        ))}
      </div>

      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">{error}</div>}

      <div className="bg-primary-navy text-white rounded-xl p-6 md:p-8 space-y-4">
        {step === 1 && (
          <>
            <h2 className="text-xl font-bold mb-2">Contact Information</h2>
            <input name="business_name" value={formData.business_name} onChange={handleInputChange} placeholder="Business Name *" className="input-field text-primary-navy" />
            <div className="grid sm:grid-cols-2 gap-4">
              <input name="first_name" value={formData.first_name} onChange={handleInputChange} placeholder="First Name *" className="input-field text-primary-navy" />
              <input name="last_name" value={formData.last_name} onChange={handleInputChange} placeholder="Last Name *" className="input-field text-primary-navy" />
            </div>
            <div>
              <input name="mobile" value={formData.mobile} onChange={handleInputChange} onBlur={handleBlur} placeholder="Mobile Number *" className="input-field text-primary-navy" />
              {fieldErrors.mobile && <p className="text-accent-yellow text-xs mt-1">{fieldErrors.mobile}</p>}
            </div>
            <div>
              <input name="email" type="email" value={formData.email} onChange={handleInputChange} onBlur={handleBlur} placeholder="Email *" className="input-field text-primary-navy" />
              {fieldErrors.email && <p className="text-accent-yellow text-xs mt-1">{fieldErrors.email}</p>}
            </div>
            <div>
              <textarea name="address" value={formData.address} onChange={handleInputChange} onBlur={handleBlur} placeholder="Business Address * (e.g. 123 Main St, City, State)" className="input-field text-primary-navy" rows={2} />
              {fieldErrors.address && <p className="text-accent-yellow text-xs mt-1">{fieldErrors.address}</p>}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-xl font-bold mb-2">Business Details</h2>
            <input name="website" value={formData.website} onChange={handleInputChange} placeholder="Website *" className="input-field text-primary-navy" />
            <input name="social_handles" value={formData.social_handles} onChange={handleInputChange} placeholder="Social Handles" className="input-field text-primary-navy" />
            <input name="industry_category" value={formData.industry_category} onChange={handleInputChange} placeholder="Industry Category *" className="input-field text-primary-navy" />
            <input name="years_in_business" value={formData.years_in_business} onChange={handleInputChange} placeholder="Years in Business *" className="input-field text-primary-navy" />
            <textarea name="primary_items" value={formData.primary_items} onChange={handleInputChange} placeholder="Primary Items / Services" className="input-field text-primary-navy" rows={2} />
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="text-xl font-bold mb-2">Booth Selection & Terms</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {boothZones.map((zone) => (
                <label
                  key={zone.value}
                  className={`p-4 rounded-lg cursor-pointer border-2 ${
                    formData.booth_zone === zone.value ? 'border-primary-orange bg-white/10' : 'border-transparent bg-white/5'
                  }`}
                >
                  <input
                    type="radio"
                    name="booth_zone"
                    value={zone.value}
                    checked={formData.booth_zone === zone.value}
                    onChange={handleInputChange}
                    className="hidden"
                  />
                  <div className="font-bold">{zone.value}</div>
                  <div className="text-sm text-gray-300">{zone.price} — {zone.size}</div>
                </label>
              ))}
            </div>
            <label className="flex items-start gap-2 pt-4 text-sm">
              <input type="checkbox" name="terms_accepted" checked={formData.terms_accepted} onChange={handleInputChange} className="mt-1" />
              I agree to the terms and conditions and confirm my business does not sell any prohibited items.
            </label>
          </>
        )}

        <div className="flex justify-between pt-4">
          {step > 1 ? (
            <button onClick={handleBack} className="btn-outline bg-transparent border-white text-white">Back</button>
          ) : <span />}
          {step < 3 ? (
            <button onClick={handleNext} className="btn-primary">Next</button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting} className="btn-primary disabled:opacity-50">
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
