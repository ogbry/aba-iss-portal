import { useState } from 'react'
import { Card, Button, ProgressBar } from '../../shared'
import { ChevronRight, ChevronLeft, Save, Send, Upload, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'

function IntakeForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const steps = [
    { id: 'basic', title: 'Basic Information', description: 'Child and family details' },
    { id: 'insurance', title: 'Insurance Information', description: 'Coverage and billing details' },
    { id: 'medical', title: 'Medical History', description: 'Diagnosis and medical information' },
    { id: 'documents', title: 'Documents', description: 'Upload required documents' },
    { id: 'consent', title: 'Consent Forms', description: 'Review and sign consent forms' },
  ]

  const onSubmit = (data) => {
    console.log('Form submitted:', data)
    setIsSubmitted(true)
  }

  const saveDraft = () => {
    alert('Draft saved successfully!')
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const progress = ((currentStep + 1) / steps.length) * 100

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto"
      >
        <Card padding="xl" className="text-center">
          <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-success-600" />
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
            Intake Form Submitted!
          </h2>
          <p className="text-slate-600 mb-6">
            Thank you for completing the intake form. Our team will review your information and contact you within 2-3 business days.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="primary" onClick={() => window.location.href = '/portal/dashboard'}>
              Return to Dashboard
            </Button>
            <Button variant="outline" onClick={() => setIsSubmitted(false)}>
              View Submission
            </Button>
          </div>
        </Card>
      </motion.div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Pre-Intake Registration
        </h1>
        <p className="text-slate-600">
          Complete all steps to begin the enrollment process
        </p>
      </div>

      {/* Progress Bar */}
      <Card padding="lg" className="mb-6">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm font-medium text-slate-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <ProgressBar progress={progress} max={100} size="md" />
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`flex-1 ${index !== steps.length - 1 ? 'relative' : ''}`}
            >
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold mb-2 transition-all ${
                    index < currentStep
                      ? 'bg-success-500 text-white'
                      : index === currentStep
                      ? 'bg-primary-500 text-white ring-4 ring-primary-100'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {index < currentStep ? <CheckCircle className="w-5 h-5" /> : index + 1}
                </div>
                <p className={`text-xs text-center font-medium ${
                  index <= currentStep ? 'text-slate-900' : 'text-slate-500'
                }`}>
                  {step.title}
                </p>
              </div>
              {index !== steps.length - 1 && (
                <div className={`absolute top-5 left-1/2 w-full h-0.5 -z-10 ${
                  index < currentStep ? 'bg-success-500' : 'bg-slate-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Form Content */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Card padding="lg" className="mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="font-display text-xl font-semibold text-slate-900 mb-1">
                {steps[currentStep].title}
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                {steps[currentStep].description}
              </p>

              {/* Step Content */}
              {currentStep === 0 && <BasicInformationStep register={register} errors={errors} />}
              {currentStep === 1 && <InsuranceInformationStep register={register} errors={errors} />}
              {currentStep === 2 && <MedicalHistoryStep register={register} errors={errors} />}
              {currentStep === 3 && <DocumentsStep />}
              {currentStep === 4 && <ConsentFormsStep register={register} errors={errors} />}
            </motion.div>
          </AnimatePresence>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <div>
            {currentStep > 0 && (
              <Button
                type="button"
                variant="outline"
                icon={ChevronLeft}
                onClick={prevStep}
              >
                Previous
              </Button>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              icon={Save}
              onClick={saveDraft}
            >
              Save Draft
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button
                type="button"
                variant="primary"
                icon={ChevronRight}
                iconPosition="right"
                onClick={nextStep}
              >
                Next Step
              </Button>
            ) : (
              <Button
                type="submit"
                variant="accent"
                icon={Send}
                iconPosition="right"
              >
                Submit Form
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}

// Step Components
function BasicInformationStep({ register, errors }) {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Child's First Name *
          </label>
          <input
            {...register('childFirstName', { required: 'This field is required' })}
            className="input"
            placeholder="Enter first name"
          />
          {errors.childFirstName && (
            <p className="text-sm text-danger-600 mt-1">{errors.childFirstName.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Child's Last Name *
          </label>
          <input
            {...register('childLastName', { required: 'This field is required' })}
            className="input"
            placeholder="Enter last name"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Date of Birth *
          </label>
          <input
            type="date"
            {...register('childDOB', { required: 'This field is required' })}
            className="input"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Gender
          </label>
          <select {...register('gender')} className="input">
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Parent/Guardian Name *
        </label>
        <input
          {...register('parentName', { required: 'This field is required' })}
          className="input"
          placeholder="Enter full name"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            {...register('email', { required: 'This field is required' })}
            className="input"
            placeholder="your.email@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            {...register('phone', { required: 'This field is required' })}
            className="input"
            placeholder="(555) 555-5555"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Home Address *
        </label>
        <input
          {...register('address', { required: 'This field is required' })}
          className="input"
          placeholder="Street address"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            City *
          </label>
          <input {...register('city')} className="input" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            State *
          </label>
          <input {...register('state')} className="input" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            ZIP Code *
          </label>
          <input {...register('zip')} className="input" />
        </div>
      </div>
    </div>
  )
}

function InsuranceInformationStep({ register, errors }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Insurance Carrier *
        </label>
        <select {...register('insuranceCarrier', { required: 'This field is required' })} className="input">
          <option value="">Select insurance carrier</option>
          <option value="bcbs">Blue Cross Blue Shield</option>
          <option value="aetna">Aetna</option>
          <option value="uhc">United Healthcare</option>
          <option value="cigna">Cigna</option>
          <option value="humana">Humana</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Policy Number *
          </label>
          <input
            {...register('policyNumber', { required: 'This field is required' })}
            className="input"
            placeholder="Enter policy number"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Group Number
          </label>
          <input
            {...register('groupNumber')}
            className="input"
            placeholder="Enter group number"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Primary Policyholder Name *
        </label>
        <input
          {...register('policyholderName', { required: 'This field is required' })}
          className="input"
          placeholder="Enter policyholder name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Relationship to Child *
        </label>
        <select {...register('relationship')} className="input">
          <option value="">Select relationship</option>
          <option value="parent">Parent</option>
          <option value="guardian">Legal Guardian</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
        <p className="text-sm text-primary-800">
          <strong>Note:</strong> Please have your insurance card ready. You'll be able to upload photos of the front and back in the Documents step.
        </p>
      </div>
    </div>
  )
}

function MedicalHistoryStep({ register, errors }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Primary Diagnosis *
        </label>
        <select {...register('diagnosis', { required: 'This field is required' })} className="input">
          <option value="">Select diagnosis</option>
          <option value="asd">Autism Spectrum Disorder</option>
          <option value="adhd">ADHD</option>
          <option value="odd">Oppositional Defiant Disorder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Date of Diagnosis
        </label>
        <input
          type="date"
          {...register('diagnosisDate')}
          className="input"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Diagnosing Provider
        </label>
        <input
          {...register('diagnosingProvider')}
          className="input"
          placeholder="Dr. Name, Clinic Name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Current Medications
        </label>
        <textarea
          {...register('medications')}
          className="input"
          rows="3"
          placeholder="List any current medications and dosages"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Allergies
        </label>
        <textarea
          {...register('allergies')}
          className="input"
          rows="2"
          placeholder="List any known allergies"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Previous ABA Services
        </label>
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input type="radio" {...register('previousABA')} value="yes" />
            <span className="text-sm text-slate-700">Yes, my child has received ABA services before</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" {...register('previousABA')} value="no" defaultChecked />
            <span className="text-sm text-slate-700">No, this is our first time</span>
          </label>
        </div>
      </div>
    </div>
  )
}

function DocumentsStep() {
  return (
    <div className="space-y-4">
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
        <p className="text-sm text-slate-700 mb-3">
          Please upload the following documents to complete your registration:
        </p>
        <ul className="text-sm text-slate-600 space-y-1 ml-4 list-disc">
          <li>Insurance card (front and back)</li>
          <li>Photo ID of parent/guardian</li>
          <li>Recent diagnostic evaluation (if available)</li>
          <li>Current IEP or treatment plan (if applicable)</li>
        </ul>
      </div>

      {['Insurance Card - Front', 'Insurance Card - Back', 'Photo ID', 'Diagnostic Evaluation (Optional)', 'IEP/Treatment Plan (Optional)'].map((doc, index) => (
        <div key={index} className="border border-slate-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="font-medium text-slate-900">{doc}</p>
              <p className="text-sm text-slate-500">PDF, JPG, or PNG • Max 10MB</p>
            </div>
            <Button variant="outline" size="sm" icon={Upload}>
              Upload
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}

function ConsentFormsStep({ register }) {
  return (
    <div className="space-y-4">
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
        <p className="text-sm text-slate-700">
          Please review and acknowledge the following consent forms to complete your registration.
        </p>
      </div>

      <div className="space-y-4">
        <div className="border border-slate-200 rounded-lg p-4">
          <h3 className="font-semibold text-slate-900 mb-2">
            Consent for Treatment
          </h3>
          <div className="bg-white border border-slate-200 rounded p-3 max-h-40 overflow-y-auto mb-3">
            <p className="text-sm text-slate-600">
              I hereby consent to Applied Behavior Analysis (ABA) services for my child. I understand that services will be provided by qualified professionals including Board Certified Behavior Analysts (BCBAs) and Registered Behavior Technicians (RBTs)...
            </p>
          </div>
          <label className="flex items-start gap-2">
            <input type="checkbox" {...register('consentTreatment')} className="mt-1" />
            <span className="text-sm text-slate-700">I have read and agree to the Consent for Treatment</span>
          </label>
        </div>

        <div className="border border-slate-200 rounded-lg p-4">
          <h3 className="font-semibold text-slate-900 mb-2">
            HIPAA Authorization
          </h3>
          <div className="bg-white border border-slate-200 rounded p-3 max-h-40 overflow-y-auto mb-3">
            <p className="text-sm text-slate-600">
              I authorize the use and disclosure of my child's protected health information for treatment, payment, and healthcare operations as outlined in the HIPAA Privacy Notice...
            </p>
          </div>
          <label className="flex items-start gap-2">
            <input type="checkbox" {...register('consentHIPAA')} className="mt-1" />
            <span className="text-sm text-slate-700">I have read and agree to the HIPAA Authorization</span>
          </label>
        </div>

        <div className="border border-slate-200 rounded-lg p-4">
          <h3 className="font-semibold text-slate-900 mb-2">
            Financial Responsibility
          </h3>
          <div className="bg-white border border-slate-200 rounded p-3 max-h-40 overflow-y-auto mb-3">
            <p className="text-sm text-slate-600">
              I understand that I am financially responsible for any copayments, deductibles, or services not covered by my insurance. I agree to pay any outstanding balances within 30 days...
            </p>
          </div>
          <label className="flex items-start gap-2">
            <input type="checkbox" {...register('consentFinancial')} className="mt-1" />
            <span className="text-sm text-slate-700">I have read and agree to the Financial Responsibility</span>
          </label>
        </div>

        <div className="border border-slate-200 rounded-lg p-4">
          <h3 className="font-semibold text-slate-900 mb-2">
            Digital Signature
          </h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Type your full name to sign *
              </label>
              <input
                {...register('signature', { required: 'Signature is required' })}
                className="input font-serif text-lg"
                placeholder="Your Full Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Date
              </label>
              <input
                type="date"
                {...register('signatureDate')}
                className="input"
                defaultValue={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IntakeForm
