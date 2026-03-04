import React, { useEffect, useState } from "react"
import toast from "react-hot-toast"

type Application = {
  id: number
  full_name: string
  email: string
  phone: string
  age: number
  gender: string
  position: string
  experience_level: string
  skills: string
  available_date: string
  expected_salary: string
  resume_url: string
  cover_letter?: string
}

export default function ApplicationsList() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selected, setSelected] = useState<Application | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState<Application | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState("")
  const [searchPosition, setSearchPosition] = useState("")
  const [search, setSearch] = useState("")
  const [filterYear, setFilterYear] = useState("")
  const [filterSkill, setFilterSkill] = useState("")

  useEffect(() => {
    if (selected) {
      document.body.classList.add("modal-open")
    } else {
      document.body.classList.remove("modal-open")
      setIsEditing(false)
      setEditData(null)
      setSaveError("")
    }
  }, [selected])

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = () => {
    fetch("/api/application")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch")
        return res.json()
      })
      .then((json) => {
        setApplications(json.data)
        setLoading(false)
      })
      .catch(() => {
        setError("Could not load applications.")
        setLoading(false)
      })
  }

    const filtered = applications.filter((app) => {
    const matchName = app.full_name.toLowerCase().includes(search.toLowerCase())
    const matchPosition = app.position.toLowerCase().includes(searchPosition.toLowerCase())
    const matchYear = filterYear ? app.experience_level === filterYear : true
    const matchSkill = filterSkill ? app.skills.toLowerCase().includes(filterSkill.toLowerCase()) : true

    return matchName && matchPosition && matchYear && matchSkill
    })

//   const handleEditClick = () => {
//     setSelected(applications.find((a) => a.id === selected?.id) || null)
//     setEditData({ ...selected! })
//     setIsEditing(true)
//     setSaveError("")
//   }

    const handleCardEditClick = (app: Application) => {
    setSelected(app)
    setEditData({ ...app })
    setIsEditing(true)
    setSaveError("")
    }

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this application?")) return

    try {
        const res = await fetch(`/api/application/${id}`, {
        method: "DELETE",
        })
        if (!res.ok) throw new Error("Failed to delete")

        // remove from list and close modal
        setApplications((prev) => prev.filter((app) => app.id !== id))
        setSelected(null)
        toast.success("Application deleted!")
    } catch (err) {
        toast.error("Failed to delete application")
    }
    }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditData(null)
    setSaveError("")
  }

  const handleChange = (field: keyof Application, value: string) => {
    setEditData((prev) => prev ? { ...prev, [field]: value } : prev)
  }

  const handleSave = async () => {
    if (!editData) return
    setSaving(true)
    setSaveError("")
    try {
      const res = await fetch(`/api/application/${editData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: editData.full_name,
          email: editData.email,
          phone: editData.phone,
          age: Number(editData.age),
          gender: editData.gender,
          position: editData.position,
          experienceLevel: editData.experience_level,
          skills: editData.skills.split(",").map((s) => s.trim()),
          availableDate: editData.available_date,
          expectedSalary: Number(editData.expected_salary),
          resumeUrl: editData.resume_url,
          coverLetter: editData.cover_letter,
        }),
      })

      if (!res.ok) throw new Error("Failed to update")
      const result = await res.json()

      // update local state
      setApplications((prev) =>
        prev.map((app) => (app.id === editData.id ? result.data : app))
      )
      setSelected(result.data)
      setIsEditing(false)
      setEditData(null)
    } catch (err) {
      toast.error("Failed to save changes. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const skillOptions = ["React", "TypeScript", "PostgreSQL", "Node.js"]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #e0e0e0;
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
        }

        .page-wrapper {
          min-height: 100vh;
          background: #e0e0e0;
          padding: 24px 24px;
        }

        .page-header {
          max-width: 1200px;
          margin: 0 auto 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }

        .page-title {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: #1a1a2e;
          letter-spacing: -0.02em;
        }

        .page-title span { color: #ff8c32; }

        .count-badge {
          background: rgba(255,140,50,0.12);
          border: 1px solid rgba(255,140,50,0.25);
          color: #ff8c32;
          font-size: 12px;
          font-weight: 600;
          padding: 5px 14px;
          border-radius: 100px;
          letter-spacing: 0.05em;
        }

        .cards-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }

        .app-card {
          background: #464658;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .app-card:hover {
          background: #52526a;
          border-color: rgba(255,140,50,0.3);
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.3);
        }

        .card-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }

        .avatar {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: linear-gradient(135deg, #ff8c32, #ff5a7e);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          flex-shrink: 0;
        }

        .card-name {
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: #f5f5f5;
          margin-bottom: 2px;
        }

        .card-position {
          font-size: 12px;
          color: #ff8c32;
          font-weight: 500;
        }

        .card-divider {
          height: 1px;
          background: #948b8b;
          margin-bottom: 14px;
        }

        .card-info {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin-bottom: 14px;
        }

        .info-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: #ffffff;
        }

        .info-row .info-icon {
          width: 16px;
          text-align: center;
          opacity: 0.6;
          flex-shrink: 0;
        }

        .skills-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 4px;
        }

        .skill-tag {
          background: rgba(255,140,50,0.1);
          border: 1px solid rgba(255,140,50,0.2);
          color: #ff8c32;
          font-size: 10px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 6px;
          letter-spacing: 0.04em;
        }

        .view-btn {
            flex: 1;
            padding: 9px;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 8px;
            color: #ffffff;
            font-family: 'DM Sans', sans-serif;
            font-size: 12px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.18s;
        }

        .view-btn:hover {
            background: rgba(255,140,50,0.1);
            border-color: rgba(255,140,50,0.3);
            color: #ff8c32;
        }

        .icon-btn {
            width: 34px;
            height: 34px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            border: 1px solid rgba(255,255,255,0.08);
            background: rgba(255,255,255,0.05);
            cursor: pointer;
            font-size: 14px;
            transition: all 0.18s;
            flex-shrink: 0;
        }

        /* Edit icon */
        .edit-icon:hover {
            background: rgba(255,140,50,0.15);
            border-color: rgba(255,140,50,0.4);
        }

        /* Delete icon */
        .delete-icon:hover {
            background: rgba(255,90,126,0.15);
            border-color: rgba(255,90,126,0.4);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          padding: 24px;
        }

        .modal {
          background: #fff;
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: 20px;
          width: 100%;
          max-width: 580px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 40px 80px rgba(0,0,0,0.2);
          color: #1a1a1a;
        }

        .modal-header {
          padding: 24px 28px 20px;
          border-bottom: 1px solid #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          background: #1c1c2e;
          z-index: 1;
          border-radius: 20px 20px 0 0;
        }

        .modal-header-left { display: flex; flex-direction: column; gap: 2px; }

        .modal-name {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 800;
          color: #f5f5f5;
        }

        .modal-position {
          font-size: 13px;
          color: #ff8c32;
        }

        .modal-header-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .edit-btn {
          padding: 7px 16px;
          background: rgba(255,140,50,0.15);
          border: 1px solid rgba(255,140,50,0.4);
          border-radius: 8px;
          color: #ff8c32;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s;
        }

        .edit-btn:hover {
          background: rgba(255,140,50,0.25);
        }

        .close-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.5);
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.18s;
          flex-shrink: 0;
        }

        .close-btn:hover {
          background: rgba(255,90,126,0.15);
          border-color: rgba(255,90,126,0.3);
          color: #ff5a7e;
        }

        .modal-body { padding: 24px 28px 28px; }

        .modal-section { margin-bottom: 20px; }

        .modal-section-title {
          font-family: 'Syne', sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #888888;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .modal-section-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e0e0e0;
        }

        .modal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        /* VIEW MODE */
        .modal-field {
          background: #f5f5f5;
          border: 1px solid #e0e0e0;
          border-radius: 10px;
          padding: 10px 14px;
        }

        .modal-field-label {
          font-size: 10px;
          color: #666666;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .modal-field-value {
          font-size: 13px;
          color: #1a1a2e;
          font-weight: 400;
        }

        .modal-field.full { grid-column: 1 / -1; }

        /* EDIT MODE */
        .edit-field {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .edit-field label {
          font-size: 10px;
          color: #666666;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .edit-field input,
        .edit-field select,
        .edit-field textarea {
          background: #f9f9f9;
          border: 1.5px solid #e0e0e0;
          border-radius: 8px;
          color: #1a1a2e;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          padding: 9px 12px;
          outline: none;
          width: 100%;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .edit-field input:focus,
        .edit-field select:focus,
        .edit-field textarea:focus {
          border-color: #ff8c32;
          box-shadow: 0 0 0 3px rgba(255,140,50,0.1);
        }

        .edit-field textarea {
          resize: vertical;
          min-height: 80px;
          line-height: 1.5;
        }

        .edit-field.full { grid-column: 1 / -1; }

        /* Skills checkboxes in edit mode */
        .skills-edit-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          grid-column: 1 / -1;
        }

        .skill-check-label {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f5f5f5;
          border: 1.5px solid #e0e0e0;
          border-radius: 8px;
          padding: 8px 12px;
          cursor: pointer;
          font-size: 13px;
          color: #444;
          transition: all 0.15s;
          user-select: none;
        }

        .skill-check-label:has(input:checked) {
          background: rgba(255,140,50,0.08);
          border-color: rgba(255,140,50,0.4);
          color: #ff8c32;
        }

        .skill-check-label input {
          accent-color: #ff8c32;
          width: 14px;
          height: 14px;
        }

        /* Action buttons */
        .edit-actions {
          display: flex;
          gap: 10px;
          margin-top: 8px;
          grid-column: 1 / -1;
        }

        .save-btn {
          flex: 1;
          padding: 12px;
          background: linear-gradient(135deg, #ff8c32, #ff5a7e);
          color: #fff;
          border: none;
          border-radius: 10px;
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
          box-shadow: 0 4px 16px rgba(255,140,50,0.3);
        }

        .save-btn:hover { opacity: 0.9; transform: translateY(-1px); }
        .save-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        .cancel-btn {
          flex: 1;
          padding: 12px;
          background: #f0f0f0;
          color: #666;
          border: 1px solid #e0e0e0;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s;
        }

        .cancel-btn:hover { background: #e8e8e8; color: #333; }

        .save-error {
          grid-column: 1 / -1;
          color: #ff5a7e;
          font-size: 12px;
          padding: 8px 12px;
          background: rgba(255,90,126,0.08);
          border: 1px solid rgba(255,90,126,0.2);
          border-radius: 8px;
        }

        .cover-letter-box {
          background: #f5f5f5;
          border: 1px solid #e0e0e0;
          border-radius: 10px;
          padding: 14px;
          font-size: 13px;
          color: #333333;
          line-height: 1.7;
        }

        .resume-link {
          color: #ff8c32;
          text-decoration: none;
          font-size: 13px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .resume-link:hover { text-decoration: underline; }

        .state-box {
          max-width: 960px;
          margin: 80px auto;
          text-align: center;
          color: rgba(0,0,0,0.4);
          font-size: 15px;
        }

        .state-icon { font-size: 40px; margin-bottom: 12px; }

        .state-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: rgba(0,0,0,0.5);
          margin-bottom: 6px;
        }

        .filter-bar {
        max-width: 1200px;
        margin: 0 auto 24px;
        background: #f7f6f6;
        border: 1px solid #e0e0e0;
        border-radius: 14px;
        padding: 9px 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        }

        .search-box {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        min-width: 180px;
        background: #f5f5f5;
        border: 1px solid #e0e0e0;
        border-radius: 10px;
        padding: 9px 14px;
        }

        .search-box input {
        border: none;
        background: transparent;
        outline: none;
        font-size: 13px;
        color: #1a1a2e;
        font-family: 'DM Sans', sans-serif;
        width: 100%;
        }

        .search-box input::placeholder {
        color: #888;
        }

        .filter-select {
        background: #f5f5f5;
        border: 1px solid #e0e0e0;
        border-radius: 10px;
        padding: 9px 32px 9px 14px;
        font-size: 13px;
        color: #888;
        outline: none;
        cursor: pointer;
        font-family: 'DM Sans', sans-serif;
        min-width: 150px;
        appearance: none;
        -webkit-appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 12px center;
        }

        .filter-select.active {
        color: #1a1a2e;   /* ← darker text when value selected */
        }

        .filter-divider {
        width: 1px;
        height: 32px;
        background: #e0e0e0;
        flex-shrink: 0;
        }

        .clear-btn {
        padding: 9px 14px;
        background: rgba(255,90,126,0.08);
        border: 1px solid rgba(255,90,126,0.3);
        border-radius: 10px;
        color: #ff8c32;
        font-size: 13px;
        cursor: pointer;
        font-family: 'DM Sans', sans-serif;
        font-weight: 600;
        white-space: nowrap;
        }

        .clear-btn:hover {
        background: rgba(255,90,126,0.15);
        }
      `}</style>

      <div className="page-wrapper">
        <div className="page-header">
          <h1 className="page-title">All <span>Applications</span></h1>
          {!loading && !error && (
            <span className="count-badge">{applications.length} total</span>
          )}
        </div>
        <div className="filter-bar">

            {/* Search by name */}
            <div className="search-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                </svg>
                <input
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Search by position */}
            <div className="search-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round">
                <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
                </svg>
                <input
                type="text"
                placeholder="Search by position..."
                value={searchPosition}
                onChange={(e) => setSearchPosition(e.target.value)}
                />
            </div>

            {/* Filter by experience */}
            <select
                className={`filter-select ${filterYear ? "active" : ""}`}
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
            >
                <option value="">All Experience</option>
                <option value="0-1 Years">0-1 Years</option>
                <option value="1-3 Years">1-3 Years</option>
                <option value="3-5 Years">3-5 Years</option>
                <option value="5+ Years">5+ Years</option>
            </select>

            {/* Filter by skill */}
            <select
                className={`filter-select ${filterSkill ? "active" : ""}`}
                value={filterSkill}
                onChange={(e) => setFilterSkill(e.target.value)}
            >
                <option value="">All Skills</option>
                <option value="React">React</option>
                <option value="TypeScript">TypeScript</option>
                <option value="Node.js">Node.js</option>
                <option value="PostgreSQL">PostgreSQL</option>
            </select>

            {/* Clear button */}
            {(search || searchPosition || filterYear || filterSkill) && (
                <button
                className="clear-btn"
                onClick={() => { setSearch(""); setSearchPosition(""); setFilterYear(""); setFilterSkill("") }}
                >
                ✕ Clear
                </button>
            )}

        </div>

        {loading && (
          <div className="state-box">
            <div className="state-icon">⏳</div>
            <div className="state-title">Loading applications…</div>
          </div>
        )}

        {error && (
          <div className="state-box">
            <div className="state-icon">⚠️</div>
            <div className="state-title">Failed to load</div>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && applications.length === 0 && (
          <div className="state-box">
            <div className="state-icon">📭</div>
            <div className="state-title">No applications yet</div>
            <p>Submitted applications will appear here.</p>
          </div>
        )}

        {!loading && !error && applications.length > 0 && (
          <div className="cards-grid">
            {filtered.map((app) => (
              <div className="app-card" key={app.id} onClick={() => setSelected(app)}>
                <div className="card-top">
                  <div className="avatar">{app.full_name.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="card-name">{app.full_name}</div>
                    <div className="card-position">{app.position}</div>
                  </div>
                </div>
                <div className="card-divider" />
                <div className="card-info">
                  <div className="info-row"><span className="info-icon">✉</span>{app.email}</div>
                  <div className="info-row"><span className="info-icon">📅</span>{app.experience_level} experience</div>
                  <div className="info-row"><span className="info-icon">💰</span>${Number(app.expected_salary).toLocaleString()} / yr</div>
                </div>
                <div className="skills-row">
                  {app.skills.split(",").map((s) => (
                    <span className="skill-tag" key={s}>{s.trim()}</span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "8px", marginTop: "12px", alignItems: "center" }}>
                <button className="view-btn" onClick={(e) => { e.stopPropagation(); setSelected(app) }}>
                    View Details →
                </button>
                <button className="icon-btn edit-icon" onClick={(e) => { e.stopPropagation(); handleCardEditClick(app) }}
                    title="Edit">
                    ✏️
                </button>
                {/* <button className="icon-btn delete-icon" onClick={(e) => { e.stopPropagation(); handleDelete(app.id) }}
                    title="Delete">
                    🗑️
                </button> */}
                <button className="icon-btn delete-icon" onClick={(e) => { e.stopPropagation(); handleDelete(app.id) }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                    <path d="M10 11v6M14 11v6"/>
                    <path d="M9 6V4h6v2"/>
                </svg>
                </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <div className="modal-header">
              <div className="modal-header-left">
                <div className="modal-name">{isEditing ? "Edit Application" : selected.full_name}</div>
                <div className="modal-position">{isEditing ? `` : selected.position}</div>
              </div>
              <div className="modal-header-right">
                <button className="close-btn" onClick={() => setSelected(null)}>✕</button>
                </div>
            </div>

            <div className="modal-body">

              {/* ── VIEW MODE ── */}
              {!isEditing && (
                <>
                  <div className="modal-section">
                    <div className="modal-section-title">Personal Info</div>
                    <div className="modal-grid">
                      <div className="modal-field">
                        <div className="modal-field-label">Full Name</div>
                        <div className="modal-field-value">{selected.full_name}</div>
                      </div>
                      <div className="modal-field">
                        <div className="modal-field-label">Age</div>
                        <div className="modal-field-value">{selected.age}</div>
                      </div>
                      <div className="modal-field">
                        <div className="modal-field-label">Email</div>
                        <div className="modal-field-value">{selected.email}</div>
                      </div>
                      <div className="modal-field">
                        <div className="modal-field-label">Phone</div>
                        <div className="modal-field-value">{selected.phone}</div>
                      </div>
                      <div className="modal-field">
                        <div className="modal-field-label">Gender</div>
                        <div className="modal-field-value">{selected.gender}</div>
                      </div>
                    </div>
                  </div>

                  <div className="modal-section">
                    <div className="modal-section-title">Professional Details</div>
                    <div className="modal-grid">
                      <div className="modal-field">
                        <div className="modal-field-label">Position</div>
                        <div className="modal-field-value">{selected.position}</div>
                      </div>
                      <div className="modal-field">
                        <div className="modal-field-label">Experience</div>
                        <div className="modal-field-value">{selected.experience_level}</div>
                      </div>
                      <div className="modal-field">
                        <div className="modal-field-label">Expected Salary</div>
                        <div className="modal-field-value">${Number(selected.expected_salary).toLocaleString()}</div>
                      </div>
                      <div className="modal-field">
                        <div className="modal-field-label">Available From</div>
                        <div className="modal-field-value">{new Date(selected.available_date).toLocaleDateString()}</div>
                      </div>
                      <div className="modal-field full">
                        <div className="modal-field-label">Skills</div>
                        <div className="skills-row" style={{ marginTop: 4 }}>
                          {selected.skills.split(",").map((s) => (
                            <span className="skill-tag" key={s}>{s.trim()}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="modal-section">
                    <div className="modal-section-title">Documents</div>
                    <div className="modal-grid">
                      <div className="modal-field full">
                        <div className="modal-field-label">Resume</div>
                        <a className="resume-link" href={selected.resume_url} target="_blank" rel="noreferrer">
                          🔗 View Resume
                        </a>
                      </div>
                    </div>
                  </div>

                  {selected.cover_letter && (
                    <div className="modal-section">
                      <div className="modal-section-title">Cover Letter</div>
                      <div className="cover-letter-box">{selected.cover_letter}</div>
                    </div>
                  )}
                </>
              )}

              {/* ── EDIT MODE ── */}
              {isEditing && editData && (
                <>
                  <div className="modal-section">
                    <div className="modal-section-title">Personal Info</div>
                    <div className="modal-grid">
                      <div className="edit-field">
                        <label>Full Name</label>
                        <input value={editData.full_name} onChange={(e) => handleChange("full_name", e.target.value)} />
                      </div>
                      <div className="edit-field">
                        <label>Age</label>
                        <input type="number" value={editData.age} onChange={(e) => handleChange("age", e.target.value)} />
                      </div>
                      <div className="edit-field">
                        <label>Email</label>
                        <input value={editData.email} onChange={(e) => handleChange("email", e.target.value)} />
                      </div>
                      <div className="edit-field">
                        <label>Phone</label>
                        <input value={editData.phone} onChange={(e) => handleChange("phone", e.target.value)} />
                      </div>
                      <div className="edit-field">
                        <label>Gender</label>
                        <select value={editData.gender} onChange={(e) => handleChange("gender", e.target.value)}>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="modal-section">
                    <div className="modal-section-title">Professional Details</div>
                    <div className="modal-grid">
                      <div className="edit-field">
                        <label>Position</label>
                        <input value={editData.position} onChange={(e) => handleChange("position", e.target.value)} />
                      </div>
                      <div className="edit-field">
                        <label>Experience Level</label>
                        <select value={editData.experience_level} onChange={(e) => handleChange("experience_level", e.target.value)}>
                          <option value="0-1 Years">0-1 Years</option>
                          <option value="1-3 Years">1-3 Years</option>
                          <option value="3-5 Years">3-5 Years</option>
                          <option value="5+ Years">5+ Years</option>
                        </select>
                      </div>
                      <div className="edit-field">
                        <label>Expected Salary</label>
                        <input type="number" value={editData.expected_salary} onChange={(e) => handleChange("expected_salary", e.target.value)} />
                      </div>
                      <div className="edit-field">
                        <label>Available From</label>
                        <input type="date" value={editData.available_date?.split("T")[0]} onChange={(e) => handleChange("available_date", e.target.value)} />
                      </div>

                      {/* Skills checkboxes */}
                      <div className="skills-edit-grid">
                        <div className="modal-section-title" style={{ gridColumn: "1/-1" }}>Skills</div>
                        {skillOptions.map((skill) => (
                          <label className="skill-check-label" key={skill}>
                            <input
                              type="checkbox"
                              checked={editData.skills.split(",").map((s) => s.trim()).includes(skill)}
                              onChange={(e) => {
                                const current = editData.skills.split(",").map((s) => s.trim()).filter(Boolean)
                                const updated = e.target.checked
                                  ? [...current, skill]
                                  : current.filter((s) => s !== skill)
                                handleChange("skills", updated.join(", "))
                              }}
                            />
                            {skill}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="modal-section">
                    <div className="modal-section-title">Documents</div>
                    <div className="modal-grid">
                      <div className="edit-field full">
                        <label>Resume URL</label>
                        <input value={editData.resume_url} onChange={(e) => handleChange("resume_url", e.target.value)} />
                      </div>
                      <div className="edit-field full">
                        <label>Cover Letter (optional)</label>
                        <textarea value={editData.cover_letter || ""} onChange={(e) => handleChange("cover_letter", e.target.value)} />
                      </div>
                    </div>
                  </div>

                  {/* Save / Cancel */}
                  <div className="modal-grid">
                    {saveError && <div className="save-error">{saveError}</div>}
                    <div className="edit-actions">
                      <button className="cancel-btn" onClick={handleCancelEdit} disabled={saving}>
                        Cancel
                      </button>
                      <button className="save-btn" onClick={handleSave} disabled={saving}>
                        {saving ? "Saving…" : "Save Changes"}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
