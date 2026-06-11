import { useState, type ComponentType } from 'react'
import * as Icons from 'lucide-react'
import loginSchema from '../../../../seed/login.json'

export default function Login() {
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const getIconComponent = (iconName?: string): ComponentType<any> | null => {
    if (!iconName) return null
    return (Icons as unknown as Record<string, ComponentType<any>>)[iconName] || null
  }

  const PageIcon = getIconComponent(loginSchema.page.icon)
  const SuccessIcon = getIconComponent(loginSchema.icons?.success)
  const SubmitIcon = getIconComponent(loginSchema.cta.icon || loginSchema.icons?.submit)
  const FloatingActionIcon = getIconComponent(loginSchema.icons?.floatingAction)
  const ErrorIcon = getIconComponent(loginSchema.icons?.error)

  const validateField = (field: typeof loginSchema.fields[0], value: string): string => {
    if (!value || value.trim() === '') {
      return `${field.label} is required`
    }
    return ''
  }

  // Handle Input Changes
  const handleInputChange = (fieldName: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: value }))

    // Clear validation error when user types
    if (errors[fieldName]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[fieldName]
        return copy
      })
    }
  }

  // Handle Form Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}

    loginSchema.fields.forEach((field) => {
      const value = formValues[field.name] || ''
      const errorMsg = validateField(field, value)
      if (errorMsg) {
        newErrors[field.name] = errorMsg
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)

    // Simulate API call authentication
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 1500)
  }

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-6 bg-slate-50 overflow-x-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-login-grid bg-cover bg-center bg-no-repeat z-0" />
      <div className="absolute inset-0 bg-slate-100/5 z-0" />

      {/* Main Split Layout Container */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 lg:gap-20 relative z-10">

        {/* Left Side: Illustration (Only wraps the image, floating on background) */}
        <div className="hidden md:flex md:w-1/2 items-center justify-center p-4">
          <img
            src="/src/assets/login_illustration.png"
            alt="Workspace Login Illustration"
            className="max-h-[380px] lg:max-h-[420px] w-auto object-contain select-none"
          />
        </div>

        {/* Right Side: Centered Login Card */}
        <div className="w-full md:w-1/2 flex justify-center p-4">
          <div className="w-full max-w-[420px] bg-white border border-slate-200/50 rounded-3xl shadow-xl shadow-slate-300/30 p-8 sm:p-10 flex flex-col items-center relative transition-all duration-300 hover:shadow-2xl">

            {/* Success Screen Overlay */}
            {isSuccess ? (
              <div className="w-full flex flex-col items-center justify-center py-10 text-center animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6 shadow-md">
                  {SuccessIcon ? <SuccessIcon className="w-8 h-8 text-emerald-600" /> : <Icons.Check className="w-8 h-8 text-emerald-600" />}
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Login Successful</h2>
                <p className="text-sm text-slate-500 mb-6">
                  Welcome back! Redirecting you to the office dashboard...
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all duration-200 text-sm"
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <div className="w-full flex flex-col items-center">
                {/* Top Rounded Login Badge */}
                <div className="w-16 h-16 bg-[#5f6e85] rounded-full flex items-center justify-center mb-4 text-white shadow-md shadow-slate-350">
                  {PageIcon ? <PageIcon className="w-7 h-7" /> : <Icons.LogIn className="w-7 h-7" />}
                </div>

                {/* Header Title & Subtitle */}
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight text-center mb-1">
                  {loginSchema.page.title}
                </h2>
                <p className="text-sm text-slate-500 text-center mb-8">
                  {loginSchema.page.subtitle}
                </p>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="w-full space-y-5">
                  {loginSchema.fields.map((field) => {
                    const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
                      username: Icons.User,
                      password: Icons.Lock,
                      email: Icons.Mail,
                    }
                    const FieldIcon = getIconComponent(field.icon) || iconMap[field.name] || null
                    const hasError = !!errors[field.name]
                    const isPasswordType = field.type === 'password'
                    const PasswordToggleIcon = getIconComponent(
                      showPassword ? loginSchema.icons?.passwordShow : loginSchema.icons?.passwordHide
                    )

                    return (
                      <div key={field.name} className="flex flex-col">
                        <label
                          htmlFor={field.name}
                          className="text-xs font-semibold text-slate-600 mb-1.5 text-left"
                        >
                          {field.label}
                        </label>
                        <div className="relative">
                          {FieldIcon && (
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                              <FieldIcon className="w-4 h-4 transition-colors duration-200" />
                            </div>
                          )}
                          <input
                            id={field.name}
                            name={field.name}
                            type={isPasswordType && showPassword ? 'text' : field.type}
                            placeholder={field.placeholder}
                            value={formValues[field.name] || ''}
                            onChange={(e) => handleInputChange(field.name, e.target.value)}
                            className={`w-full rounded-xl border py-3 pl-10 pr-10 text-sm bg-white text-slate-800 placeholder-slate-400 outline-none transition-all duration-200
                              ${hasError
                                ? 'border-rose-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10'
                                : 'border-slate-200 focus:border-slate-400'
                              }
                            `}
                          />
                          {/* Password eye toggle rendering */}
                          {isPasswordType && (
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                            >
                              {PasswordToggleIcon ? (
                                <PasswordToggleIcon className="w-4 h-4" />
                              ) : showPassword ? (
                                <Icons.EyeOff className="w-4 h-4" />
                              ) : (
                                <Icons.Eye className="w-4 h-4" />
                              )}
                            </button>
                          )}
                        </div>
                        {hasError && (
                          <span className="text-rose-500 text-xs mt-1.5 font-medium flex items-center gap-1">
                            {ErrorIcon ? (
                              <ErrorIcon className="w-3.5 h-3.5 inline" />
                            ) : (
                              <Icons.AlertCircle className="w-3.5 h-3.5 inline" />
                            )}
                            {errors[field.name]}
                          </span>
                        )}
                      </div>
                    )
                  })}

                  {/* Options Row: Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between pt-1">
                    {loginSchema.options?.rememberMe && (
                      <label className="flex items-center text-xs font-semibold text-slate-500 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          name={loginSchema.options.rememberMe.name}
                          checked={!!formValues[loginSchema.options.rememberMe.name]}
                          onChange={(e) => handleInputChange(loginSchema.options.rememberMe.name, e.target.checked ? 'true' : '')}
                          className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 mr-2 transition-all duration-200"
                        />
                        {loginSchema.options.rememberMe.label}
                      </label>
                    )}

                    {loginSchema.options?.forgotPassword && (
                      <a
                        href={loginSchema.options.forgotPassword.href}
                        className="text-xs font-semibold text-[#5f6e85] hover:text-[#4d5a6d] transition-colors"
                      >
                        {loginSchema.options.forgotPassword.text}
                      </a>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type={loginSchema.cta.action as 'submit' | 'button' | 'reset'}
                    disabled={isSubmitting}
                    className="w-full mt-3 py-3 px-4 bg-[#5f6e85] hover:bg-[#4d5a6d] text-white font-semibold rounded-xl shadow-md shadow-slate-150 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-slate-500/20 disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Authenticating...</span>
                      </>
                    ) : (
                      <>
                        {SubmitIcon ? <SubmitIcon className="w-4 h-4" /> : <Icons.LogIn className="w-4 h-4" />}
                        <span>{loginSchema.cta.text}</span>
                      </>
                    )}
                  </button>
                </form>

                {/* Footer copyright */}
                {loginSchema.footer?.text && (
                  <p className="mt-8 text-center text-xs text-slate-400">
                    {loginSchema.footer.text}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Calculator Button */}
      {/* <button
        onClick={() => alert('Launching Calculator widget...')}
        className="fixed bottom-6 right-6 w-12 h-12 bg-[#2ba3b6] hover:bg-[#238a9a] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 z-50"
      >
        {FloatingActionIcon ? <FloatingActionIcon className="w-5 h-5" /> : <Icons.Calculator className="w-5 h-5" />}
      </button> */}
    </div>
  )
}
