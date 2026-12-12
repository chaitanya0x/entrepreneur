import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ENTREPRENEUR_STATUSES,
  IDEA_STAGES,
  INDUSTRY_CATEGORIES,
  LOOKING_FOR_OPTIONS,
} from '../types/submission.ts';
import { submissionFormSchema, type SubmissionFormValues } from '../lib/validation.ts';
import { submitEntrepreneurIdea } from '../lib/api.ts';

const INPUT_CLASS =
  'w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-blue-500 dark:focus:ring-blue-500/20';

const LABEL_CLASS =
  'block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1.5';

const ERROR_CLASS = 'mt-1.5 text-xs font-medium text-red-600 dark:text-red-400';

export function IdeaForm() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SubmissionFormValues>({
    resolver: zodResolver(submissionFormSchema),
    defaultValues: {
      full_name: '',
      age: '',
      email: '',
      phone: '',
      location: 'Eluru',
      instagram_username: '',
      entrepreneur_status: undefined,
      business_name: '',
      industry: undefined,
      business_idea: '',
      problem_solved: '',
      idea_stage: undefined,
      looking_for: [],
      additional_information: '',
      consent_confirmed: false,
    },
  });

  const onSubmit = async (values: SubmissionFormValues) => {
    if (isSubmitting) return;
    setSubmitError(null);
    try {
      await submitEntrepreneurIdea(values);
      setSubmittedSuccess(true);
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while submitting your idea. Please try again.'
      );
    }
  };

  return (
    <section
      id="submit-idea"
      className="border-b border-neutral-200 bg-neutral-50 py-20 transition-colors duration-200 dark:border-neutral-800/80 dark:bg-[#09090B] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
            Entrepreneur Application &amp; Idea Submission
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
            Your Idea Deserves a Platform.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Have a business idea? Already running a business? Tell us about yourself. Let&apos;s
            build something meaningful together.
          </p>
        </motion.div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#111216] sm:p-10">
          <AnimatePresence mode="wait">
            {submittedSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center py-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.08, type: 'spring', stiffness: 260, damping: 20 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400"
                >
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </motion.div>

                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
                  YOUR IDEA IS NOW PART OF THE MOVEMENT!
                </h3>

                <p className="mt-3 max-w-lg text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                  Thank you for sharing your vision with Eluru Entrepreneur Club. Every great
                  business starts with an idea.
                </p>

                <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
                  Our team reviews every submission privately before approved ideas appear in the
                  public showcase.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmittedSuccess(false)}
                  className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Another Idea</span>
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-10"
              >
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Section 1: Personal Details */}
                <div>
                  <h3 className="font-display text-base font-bold text-neutral-950 dark:text-white">
                    01. Personal Details
                  </h3>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Your email and phone number remain private and are never published publicly.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="full_name" className={LABEL_CLASS}>
                        Full Name <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <input
                        id="full_name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Karthikeya Rao"
                        aria-invalid={Boolean(errors.full_name)}
                        className={INPUT_CLASS}
                        {...register('full_name')}
                      />
                      {errors.full_name && (
                        <p className={ERROR_CLASS}>{errors.full_name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="age" className={LABEL_CLASS}>
                        Age <span className="text-xs font-normal text-neutral-500">(Optional)</span>
                      </label>
                      <input
                        id="age"
                        type="number"
                        min={13}
                        max={100}
                        placeholder="e.g. 24"
                        aria-invalid={Boolean(errors.age)}
                        className={`${INPUT_CLASS} tabular-nums`}
                        {...register('age')}
                      />
                      {errors.age && <p className={ERROR_CLASS}>{errors.age.message}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className={LABEL_CLASS}>
                        Email Address <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={INPUT_CLASS}
                        {...register('email')}
                      />
                      {errors.email && <p className={ERROR_CLASS}>{errors.email.message}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className={LABEL_CLASS}>
                        Phone Number <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        className={`${INPUT_CLASS} tabular-nums`}
                        {...register('phone')}
                      />
                      {errors.phone && <p className={ERROR_CLASS}>{errors.phone.message}</p>}
                    </div>

                    <div>
                      <label htmlFor="location" className={LABEL_CLASS}>
                        City / Location <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <input
                        id="location"
                        type="text"
                        placeholder="Eluru"
                        aria-invalid={Boolean(errors.location)}
                        className={INPUT_CLASS}
                        {...register('location')}
                      />
                      {errors.location && (
                        <p className={ERROR_CLASS}>{errors.location.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="instagram_username" className={LABEL_CLASS}>
                        Instagram Username{' '}
                        <span className="text-xs font-normal text-neutral-500">(Optional)</span>
                      </label>
                      <input
                        id="instagram_username"
                        type="text"
                        placeholder="@your_handle"
                        aria-invalid={Boolean(errors.instagram_username)}
                        className={INPUT_CLASS}
                        {...register('instagram_username')}
                      />
                      {errors.instagram_username && (
                        <p className={ERROR_CLASS}>{errors.instagram_username.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section 2: Entrepreneurship Details */}
                <div className="border-t border-neutral-200 pt-8 dark:border-neutral-800">
                  <h3 className="font-display text-base font-bold text-neutral-950 dark:text-white">
                    02. Entrepreneurship Details
                  </h3>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Tell us about your venture, stage, and how the Eluru community can support you.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="entrepreneur_status" className={LABEL_CLASS}>
                        Current Status <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <select
                        id="entrepreneur_status"
                        defaultValue=""
                        aria-invalid={Boolean(errors.entrepreneur_status)}
                        className={INPUT_CLASS}
                        {...register('entrepreneur_status')}
                      >
                        <option value="" disabled>
                          Select your current status
                        </option>
                        {ENTREPRENEUR_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      {errors.entrepreneur_status && (
                        <p className={ERROR_CLASS}>{errors.entrepreneur_status.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="business_name" className={LABEL_CLASS}>
                        Business / Startup Name{' '}
                        <span className="text-xs font-normal text-neutral-500">(Optional)</span>
                      </label>
                      <input
                        id="business_name"
                        type="text"
                        placeholder="e.g. Godavari Fresh Logistics"
                        aria-invalid={Boolean(errors.business_name)}
                        className={INPUT_CLASS}
                        {...register('business_name')}
                      />
                      {errors.business_name && (
                        <p className={ERROR_CLASS}>{errors.business_name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="industry" className={LABEL_CLASS}>
                        Industry / Category <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <select
                        id="industry"
                        defaultValue=""
                        aria-invalid={Boolean(errors.industry)}
                        className={INPUT_CLASS}
                        {...register('industry')}
                      >
                        <option value="" disabled>
                          Select an industry
                        </option>
                        {INDUSTRY_CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                      {errors.industry && (
                        <p className={ERROR_CLASS}>{errors.industry.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="idea_stage" className={LABEL_CLASS}>
                        What Stage Is Your Idea Currently In?{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <select
                        id="idea_stage"
                        defaultValue=""
                        aria-invalid={Boolean(errors.idea_stage)}
                        className={INPUT_CLASS}
                        {...register('idea_stage')}
                      >
                        <option value="" disabled>
                          Select current stage
                        </option>
                        {IDEA_STAGES.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                      {errors.idea_stage && (
                        <p className={ERROR_CLASS}>{errors.idea_stage.message}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="business_idea" className={LABEL_CLASS}>
                        Tell Us About Your Business Idea{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <textarea
                        id="business_idea"
                        rows={4}
                        placeholder="Describe your product, service, or business concept, who it serves, and how it creates value..."
                        aria-invalid={Boolean(errors.business_idea)}
                        className={INPUT_CLASS}
                        {...register('business_idea')}
                      />
                      {errors.business_idea && (
                        <p className={ERROR_CLASS}>{errors.business_idea.message}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="problem_solved" className={LABEL_CLASS}>
                        What Problem Does Your Idea Solve?{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <textarea
                        id="problem_solved"
                        rows={3}
                        placeholder="What gap, bottleneck, or local challenge are you addressing?"
                        aria-invalid={Boolean(errors.problem_solved)}
                        className={INPUT_CLASS}
                        {...register('problem_solved')}
                      />
                      {errors.problem_solved && (
                        <p className={ERROR_CLASS}>{errors.problem_solved.message}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <span className={LABEL_CLASS}>
                        What Are You Looking For?{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </span>
                      <Controller
                        control={control}
                        name="looking_for"
                        render={({ field }) => {
                          const selected = field.value || [];
                          const toggleOption = (option: (typeof LOOKING_FOR_OPTIONS)[number]) => {
                            if (selected.includes(option)) {
                              field.onChange(selected.filter((item) => item !== option));
                            } else {
                              field.onChange([...selected, option]);
                            }
                          };

                          return (
                            <div className="mt-2 flex flex-wrap gap-2.5">
                              {LOOKING_FOR_OPTIONS.map((option) => {
                                const isSelected = selected.includes(option);
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => toggleOption(option)}
                                    className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 ${
                                      isSelected
                                        ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-600'
                                        : 'border-neutral-300 bg-neutral-50 text-neutral-700 hover:border-neutral-400 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-800'
                                    }`}
                                  >
                                    {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                                    <span>{option}</span>
                                  </button>
                                );
                              })}
                            </div>
                          );
                        }}
                      />
                      {errors.looking_for && (
                        <p className={ERROR_CLASS}>{errors.looking_for.message}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="additional_information" className={LABEL_CLASS}>
                        Additional Information{' '}
                        <span className="text-xs font-normal text-neutral-500">(Optional)</span>
                      </label>
                      <textarea
                        id="additional_information"
                        rows={2}
                        placeholder="Share any links, milestones, team background, or questions for EEC..."
                        aria-invalid={Boolean(errors.additional_information)}
                        className={INPUT_CLASS}
                        {...register('additional_information')}
                      />
                      {errors.additional_information && (
                        <p className={ERROR_CLASS}>{errors.additional_information.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Consent & Submit */}
                <div className="border-t border-neutral-200 pt-6 dark:border-neutral-800">
                  <div className="flex items-start gap-3">
                    <input
                      id="consent_confirmed"
                      type="checkbox"
                      aria-invalid={Boolean(errors.consent_confirmed)}
                      className="mt-1 h-4 w-4 rounded border-neutral-300 text-blue-600 focus:ring-blue-600 dark:border-neutral-700 dark:bg-neutral-900"
                      {...register('consent_confirmed')}
                    />
                    <label
                      htmlFor="consent_confirmed"
                      className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                    >
                      I confirm that the information provided is accurate and agree to be contacted
                      by Eluru Entrepreneur Club regarding my submission.
                    </label>
                  </div>
                  {errors.consent_confirmed && (
                    <p className={`${ERROR_CLASS} pl-7`}>{errors.consent_confirmed.message}</p>
                  )}

                  <div className="mt-8">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 sm:w-auto whitespace-nowrap shrink-0"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Submitting Your Idea...</span>
                        </>
                      ) : (
                        <>
                          <span>SUBMIT MY IDEA</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
