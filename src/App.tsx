// import JobApplicationForm from "./jobApplicationForm"
// import ApplicationsList from "./applicationList"
// import { useState } from "react"

// function App() {
//   const [tab, setTab] = useState<"form" | "list">("form")

//   return (
//     <div>
//       <div style={{ display: "flex", gap: 12, padding: "16px 24px", background: "#1c1c2e" }}>
//         <button onClick={() => setTab("form")}
//           style={{ padding: "8px 20px", borderRadius: 8, border: "none", cursor: "pointer",
//             background: tab === "form" ? "#ff8c32" : "rgba(255,255,255,0.08)", color: "#fff", fontWeight: 600 }}>
//           Apply
//         </button>
//         <button onClick={() => setTab("list")}
//           style={{ padding: "8px 20px", borderRadius: 8, border: "none", cursor: "pointer",
//             background: tab === "list" ? "#ff8c32" : "rgba(255,255,255,0.08)", color: "#fff", fontWeight: 600 }}>
//           Applications
//         </button>
//       </div>

//       {tab === "form" ? (
//         <JobApplicationForm onSuccess={() => setTab("list")} />
//       ) : (
//         <ApplicationsList />
//       )}
//     </div>
//   )
// }

// export default App

import JobApplicationForm from "./jobApplicationForm"
import ApplicationsList from "./applicationList"
import { useState } from "react"

function App() {
  const [tab, setTab] = useState<"form" | "list">("form")

  return (
    <div>

      {/* Navbar */}
      <nav style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 32px",
        background: "#1c1c2e",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}>

        {/* Logo */}
        <div style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "20px",
          color: "#fff",
          letterSpacing: "-0.02em",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}>
          <div style={{
            width: "30px", height: "30px",
            background: "linear-gradient(135deg, #ff8c32, #ff5a7e)",
            borderRadius: "8px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
          </svg>
          </div>
          Job<span style={{ color: "#ff8c32" }}>Portal</span>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex",
          gap: "4px",
          background: "rgba(255,255,255,0.05)",
          padding: "4px",
          borderRadius: "10px",
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <button
            onClick={() => setTab("form")}
            style={{
              padding: "8px 20px",
              borderRadius: "7px",
              border: "none",
              cursor: "pointer",
              background: tab === "form" ? "linear-gradient(135deg, #ff8c32, #ff5a7e)" : "#e0e0e0",
              color: tab === "form" ? "#fff" : "#000000",
              fontWeight: 600,
              fontSize: "13px",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
              boxShadow: tab === "form" ? "0 2px 8px rgba(255,140,50,0.3)" : "none",
            }}>
             Apply
          </button>
          <button
            onClick={() => setTab("list")}
            style={{
              padding: "8px 20px",
              borderRadius: "7px",
              border: "none",
              cursor: "pointer",
              background: tab === "list" ? "linear-gradient(135deg, #ff8c32, #ff5a7e)" : "#e0e0e0",
              color: tab === "list" ? "#fff" : "#000000",
              fontWeight: 600,
              fontSize: "13px",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
              boxShadow: tab === "list" ? "0 2px 8px rgba(255,140,50,0.3)" : "none",
            }}>
            Applications
          </button>
        </div>

      </nav>

      {tab === "form" ? (
        <JobApplicationForm onSuccess={() => setTab("list")} />
      ) : (
        <ApplicationsList />
      )}
    </div>
  )
}

export default App