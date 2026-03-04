import React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import toast from "react-hot-toast"

const schema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(3, "Full name must be at least 3 characters")
    .regex(/^[a-zA-Z\s]+$/, "Full name cannot contain numbers or special characters"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .min(1, "Phone number is required")
    .min(10, "Phone number must have at least 10 digits")
    .max(10, "Phone number must not exceed 10 digits")
    .regex(/^[0-9]+$/, "Phone number must contain only digits"),

  age: z
    .number({ message: "Age is required" })
    .min(18, "You must be at least 18 years old")
    .max(60, "Age must be under 60"),

  gender: z.enum(["Male", "Female", "Other"] as const, {
    message: "Please select a gender",
  }),

  position: z
    .string()
    .min(1, "Position is required"),

  experienceLevel: z.enum(["0-1 Years", "1-3 Years", "3-5 Years", "5+ Years"] as const, {
    message: "Please select your experience level",
  }),

  skills: z
    .array(z.string())
    .min(1, "Please select at least one skill"),

  availableDate: z
    .string()
    .min(1, "Available date is required"),

  expectedSalary: z
    .number({ message: "Expected salary is required" })
    .min(0, "Salary cannot be negative"),

  resumeUrl: z
    .string()
    .min(1, "Resume URL is required")
    .url("Please enter a valid URL (e.g. https://drive.google.com/...)"),

  coverLetter: z.string().optional(),
})

type FormData = z.infer<typeof schema>

type Props = {
  onSuccess: () => void
}

const skillOptions = ["React", "TypeScript", "PostgreSQL", "Node.js"]

export default function JobApplicationForm({ onSuccess }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "", email: "", phone: "", age: 18,
      gender: undefined, position: "", experienceLevel: undefined,
      skills: [], availableDate: "", expectedSalary: 0,
      resumeUrl: "", coverLetter: "",
    },
  })

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/application/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (res.ok) {
        toast.success("Application submitted successfully!")
        onSuccess() 
      } 
      else toast.error("Failed to submit. Please try again.")
    } catch (err) {
      toast.error("Unexpected error occurred")
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #f5f5f5;
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
        }

        .page-wrapper {
        min-height: 100vh;
        background: #E0E0E0;
        background-image:
            radial-gradient(ellipse 80% 50% at 20% -10%, rgba(255,140,50,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 110%, rgba(255,80,120,0.08) 0%, transparent 60%);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: 48px 16px;
        }

        .form-card {
        width: 100%;
        max-width: 680px;
        background: #5a5a5e;        /* ← darker card color */
        border: 1px solid rgba(148, 133, 133, 0.12);
        border-radius: 24px;
        overflow: hidden;
        backdrop-filter: blur(20px);
        //box-shadow: 0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04);
        }

        .form-header {
          padding: 40px 48px 32px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: linear-gradient(135deg, rgba(255,140,50,0.06) 0%, transparent 60%);
          position: relative;
          overflow: hidden;
        }

        .form-header::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 200px; height: 200px;
          background: radial-gradient(circle, rgba(255,140,50,0.15) 0%, transparent 70%);
          border-radius: 50%;
        }

        .header-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,140,50,0.12);
          border: 1px solid rgba(255,140,50,0.25);
          color: #f5f5f5;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 100px;
          margin-bottom: 16px;
        }

        .header-tag::before {
          content: '';
          width: 6px; height: 6px;
          background: #ff8c32;
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        .form-title {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          color: #f5f5f5;
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .form-title span { color: #ff8c32; }

        .form-subtitle {
          color: #f5f5f5;
          font-size: 14px;
          font-weight: 300;
          line-height: 1.5;
        }

        .form-body {
          padding: 40px 48px;
        }

        .section-label {
          font-family: 'Syne', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #ff8c32;
          margin-bottom: 20px;
          margin-top: 36px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .section-label:first-of-type { margin-top: 0; }

        .section-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.06);
        }

        .field-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }

        .field-grid.single { grid-template-columns: 1fr; }

        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .field label {
          font-size: 12px;
          font-weight: 500;
          //color: rgba(255,255,255,0.5);
          color: #f5f5f5;
          letter-spacing: 0.03em;
        }

        .field input,
        .field select,
        .field textarea {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 400;
          padding: 11px 14px;
          outline: none;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
          width: 100%;
          appearance: none;
          -webkit-appearance: none;
        }

        .field select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,0.3)' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          padding-right: 36px;
          cursor: pointer;
        }

        .field select option { background: #1a1a2e; color: #fff; }

        .field input:focus,
        .field select:focus,
        .field textarea:focus {
          border-color: rgba(255,140,50,0.5);
          background: rgba(255,140,50,0.04);
          box-shadow: 0 0 0 3px rgba(255,140,50,0.08);
        }

        .field input::placeholder,
        .field textarea::placeholder {
          color: rgba(255,255,255,0.2);
        }

        .field input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.4);
          cursor: pointer;
        }

        .field textarea {
          resize: vertical;
          min-height: 100px;
          line-height: 1.6;
        }

        .error-msg {
          font-size: 11px;
          color: #ff5a7e;
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 2px;
        }

        .error-msg::before {
          content: '!';
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 14px;
          height: 14px;
          background: rgba(255,90,126,0.15);
          border-radius: 50%;
          font-size: 9px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-bottom: 4px;
        }

        .skill-option {
          position: relative;
        }

        .skill-option input[type="checkbox"] {
          position: absolute;
          opacity: 0;
          width: 0; height: 0;
        }

        .skill-option label {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 10px 14px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 400;
          color: rgba(255,255,255,0.5);
          transition: all 0.18s;
          user-select: none;
        }

        .skill-option label::before {
          content: '';
          width: 16px; height: 16px;
          border-radius: 5px;
          border: 1.5px solid rgba(255,255,255,0.15);
          flex-shrink: 0;
          transition: all 0.18s;
          background: transparent;
        }

        .skill-option input:checked + label {
          background: rgba(255,140,50,0.08);
          border-color: rgba(255,140,50,0.35);
          color: #fff;
        }

        .skill-option input:checked + label::before {
          background: #ff8c32;
          border-color: #ff8c32;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='8' viewBox='0 0 10 8'%3E%3Cpath d='M1 4l3 3 5-6' stroke='white' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: center;
        }

        .submit-btn {
          width: 100%;
          padding: 15px 24px;
          background: linear-gradient(135deg, #ff8c32 0%, #ff5a7e 100%);
          color: #fff;
          border: none;
          border-radius: 12px;
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.03em;
          cursor: pointer;
          margin-top: 36px;
          position: relative;
          overflow: hidden;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 8px 24px rgba(255,140,50,0.25);
        }

        .submit-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.2s;
        }

        .submit-btn:hover::before { opacity: 1; }
        .submit-btn:hover { box-shadow: 0 12px 32px rgba(255,140,50,0.35); transform: translateY(-1px); }
        .submit-btn:active { transform: translateY(0); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        .form-footer {
          text-align: center;
          margin-top: 16px;
          font-size: 12px;
          color: #f5f5f5;
        }
        .field input[type="date"] {
        background: rgba(255,255,255,0.04);   /* background color */
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 10px;
        color: #fff;                          /* text color */
        padding: 11px 14px;
        width: 100%;
        }

        @media (max-width: 580px) {
          .form-header, .form-body { padding: 28px 24px; }
          .field-grid { grid-template-columns: 1fr; }
          .form-title { font-size: 26px; }
        }

        .field input[type="date"]::-webkit-calendar-picker-indicator {
        filter: invert(1);
        cursor: pointer;
        opacity: 0.8;
        }
      `}</style>

      <div className="page-wrapper">
        <div className="form-card">
          <div className="form-header">
            <div className="header-tag">Now Hiring</div>
            <h1 className="form-title">Join Our <span>Team</span></h1>
            <p className="form-subtitle">Fill out the form below and we'll get back to you within 3 business days.</p>
          </div>

          <div className="form-body">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

              {/* Personal Info */}
              <div className="section-label">Personal Information</div>
              <div className="field-grid">
                <div className="field">
                  <label>Full Name</label>
                  <input {...register("fullName")} placeholder="Jane Smith" />
                  {errors.fullName && <span className="error-msg">{errors.fullName.message}</span>}
                </div>
                <div className="field">
                  <label>Age</label>
                  <input type="number" {...register("age", { valueAsNumber: true })} placeholder="25" />
                  {errors.age && <span className="error-msg">{errors.age.message}</span>}
                </div>
              </div>

              <div className="field-grid">
                <div className="field">
                  <label>Email Address</label>
                  <input {...register("email")} placeholder="jane@example.com" />
                  {errors.email && <span className="error-msg">{errors.email.message}</span>}
                </div>
                <div className="field">
                  <label>Phone Number</label>
                  <input {...register("phone")} placeholder="+1 234 567 8900" />
                  {errors.phone && <span className="error-msg">{errors.phone.message}</span>}
                </div>
              </div>

              <div className="field-grid single">
                <div className="field">
                  <label>Gender</label>
                  <select {...register("gender")}>
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && <span className="error-msg">{errors.gender.message}</span>}
                </div>
              </div>

              {/* Professional Info */}
              <div className="section-label">Professional Details</div>
              <div className="field-grid">
                <div className="field">
                  <label>Position Applying For</label>
                  <input {...register("position")} placeholder="e.g. Frontend Engineer" />
                  {errors.position && <span className="error-msg">{errors.position.message}</span>}
                </div>
                <div className="field">
                  <label>Experience Level</label>
                  <select {...register("experienceLevel")}>
                    <option value="">Select level</option>
                    <option value="0-1 Years">0–1 Years</option>
                    <option value="1-3 Years">1–3 Years</option>
                    <option value="3-5 Years">3–5 Years</option>
                    <option value="5+ Years">5+ Years</option>
                  </select>
                  {errors.experienceLevel && <span className="error-msg">{errors.experienceLevel.message}</span>}
                </div>
              </div>

              <div className="field-grid">
                <div className="field">
                  <label>Available From</label>
                  <input type="date" {...register("availableDate")} />
                  {errors.availableDate && <span className="error-msg">{errors.availableDate.message}</span>}
                </div>
                <div className="field">
                  <label>Expected Salary (USD/yr)</label>
                  <input type="number" {...register("expectedSalary", { valueAsNumber: true })} placeholder="60000" />
                  {errors.expectedSalary && <span className="error-msg">{errors.expectedSalary.message}</span>}
                </div>
              </div>

              {/* Skills */}
              <div className="section-label">Technical Skills</div>
              <div className="skills-grid">
                {skillOptions.map((skill) => (
                  <div className="skill-option" key={skill}>
                    <input type="checkbox" id={`skill-${skill}`} value={skill} {...register("skills")} />
                    <label htmlFor={`skill-${skill}`}>{skill}</label>
                  </div>
                ))}
              </div>
              {errors.skills && <span className="error-msg" style={{ marginTop: "8px", display: "flex" }}>{errors.skills.message}</span>}

              {/* Documents */}
              <div className="section-label">Documents</div>
              <div className="field-grid single">
                <div className="field">
                  <label>Resume URL</label>
                  <input {...register("resumeUrl")} placeholder="https://drive.google.com/your-resume" />
                  {errors.resumeUrl && <span className="error-msg">{errors.resumeUrl.message}</span>}
                </div>
              </div>

              <div className="field-grid single">
                <div className="field">
                  <label>Cover Letter <span style={{ color: "#f5f5f5", fontWeight: 300 }}>(optional)</span></label>
                  <textarea {...register("coverLetter")} placeholder="Tell us why you're a great fit for this role..." />
                  {errors.coverLetter && <span className="error-msg">{errors.coverLetter.message}</span>}
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? "Submitting…" : "Submit Application"}
              </button>

              <p className="form-footer">Your information is kept confidential and secure.</p>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
