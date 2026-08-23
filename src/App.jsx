/*
  Project: FitForge - Gym Management System
  Developed By: Aakash Verma
  Technology: React + Vite + Tailwind CSS
  Year: 2026
*/
import { useState, useEffect } from "react"
// ==================== DATA PERSISTENCE ====================

function usePersistentState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const savedData = localStorage.getItem(key)

      if (savedData !== null) {
        return JSON.parse(savedData)
      }

      return initialValue
    } catch (error) {
      console.error(`Error loading ${key}:`, error)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch (error) {
      console.error(`Error saving ${key}:`, error)
    }
  }, [key, state])

  return [state, setState]
}

function App() {
  const [page, setPage] = useState("dashboard")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

const [loginData, setLoginData] = useState({
  username: "",
  password: "",
})

const [loginError, setLoginError] = useState("")
const handleLogin = (e) => {
  e.preventDefault()

  if (
    loginData.username === "admin" &&
    loginData.password === "1234"
  ) {
    setIsLoggedIn(true)
    setLoginError("")
    setPage("dashboard")
  } else {
    setLoginError("Invalid username or password")
  }
}

  // ================= MEMBERS =================
  const [members, setMembers] = usePersistentState("fitforge_members", [
    { id: 1, name: "Rahul Sharma", plan: "Premium", status: "Active", phone: "9876543210" },
    { id: 2, name: "Priya Verma", plan: "Standard", status: "Active", phone: "9876543211" },
    { id: 3, name: "Arjun Singh", plan: "Basic", status: "Expiring", phone: "9876543212" },
    { id: 4, name: "Neha Kapoor", plan: "Premium", status: "Active", phone: "9876543213" },
  ])

  const [showMemberForm, setShowMemberForm] = useState(false)
  const [memberSearch, setMemberSearch] = useState("")
  const [newMember, setNewMember] = useState({
    name: "",
    phone: "",
    plan: "Standard",
  })

  const addMember = (e) => {
    e.preventDefault()
    if (!newMember.name.trim() || !newMember.phone.trim()) return

    setMembers((current) => [
      ...current,
      {
        id: Date.now(),
        name: newMember.name.trim(),
        phone: newMember.phone.trim(),
        plan: newMember.plan,
        status: "Active",
      },
    ])

    setNewMember({ name: "", phone: "", plan: "Standard" })
    setShowMemberForm(false)
  }

  // ================= WORKOUTS =================
  const [workouts, setWorkouts] = usePersistentState("fitforge_workouts", [
    { id: 1, title: "Muscle Builder", goal: "Muscle Gain", level: "Intermediate", duration: "8 Weeks", members: 24, icon: "💪" },
    { id: 2, title: "Fat Burn Pro", goal: "Fat Loss", level: "Beginner", duration: "6 Weeks", members: 31, icon: "🔥" },
    { id: 3, title: "Strength Forge", goal: "Strength", level: "Advanced", duration: "10 Weeks", members: 18, icon: "🏋️" },
    { id: 4, title: "Athletic Performance", goal: "Performance", level: "Advanced", duration: "12 Weeks", members: 9, icon: "⚡" },
    { id: 5, title: "Lean & Fit", goal: "Fitness", level: "Beginner", duration: "6 Weeks", members: 15, icon: "🏃" },
    { id: 6, title: "Core Master", goal: "Core Strength", level: "Intermediate", duration: "4 Weeks", members: 7, icon: "🎯" },
  ])

  const [showWorkoutForm, setShowWorkoutForm] = useState(false)
  const [newWorkout, setNewWorkout] = useState({
    title: "",
    goal: "Muscle Gain",
    level: "Beginner",
    duration: "4 Weeks",
    icon: "💪",
  })

  const addWorkout = (e) => {
    e.preventDefault()
    if (!newWorkout.title.trim()) return

    setWorkouts((current) => [
      ...current,
      {
        id: Date.now(),
        title: newWorkout.title.trim(),
        goal: newWorkout.goal,
        level: newWorkout.level,
        duration: newWorkout.duration,
        members: 0,
        icon: newWorkout.icon,
      },
    ])

    setNewWorkout({
      title: "",
      goal: "Muscle Gain",
      level: "Beginner",
      duration: "4 Weeks",
      icon: "💪",
    })
    setShowWorkoutForm(false)
  }

  // ================= TRAINERS =================
  const [trainers, setTrainers] = usePersistentState("fitforge_trainers", [
    { id: 1, name: "Aakash Verma", specialty: "Strength & Conditioning", experience: "6 Years", icon: "🏋️" },
    { id: 2, name: "Simran Kaur", specialty: "Yoga & Fitness", experience: "4 Years", icon: "🧘" },
  ])

  const [showTrainerForm, setShowTrainerForm] = useState(false)
  const [newTrainer, setNewTrainer] = useState({
    name: "",
    specialty: "",
    experience: "",
    icon: "🏋️",
  })

  const addTrainer = (e) => {
    e.preventDefault()
    if (!newTrainer.name.trim() || !newTrainer.specialty.trim() || !newTrainer.experience.trim()) return

    setTrainers((current) => [
      ...current,
      {
        id: Date.now(),
        name: newTrainer.name.trim(),
        specialty: newTrainer.specialty.trim(),
        experience: newTrainer.experience.trim(),
        icon: newTrainer.icon,
      },
    ])

    setNewTrainer({
      name: "",
      specialty: "",
      experience: "",
      icon: "🏋️",
    })
    setShowTrainerForm(false)
  }

  // ================= ATTENDANCE =================
  const [attendance, setAttendance] = usePersistentState("fitforge_attendance", [
    { memberId: 1, status: "Present", checkIn: "05:42 AM" },
    { memberId: 2, status: "Absent", checkIn: "-" },
    { memberId: 3, status: "Present", checkIn: "06:18 AM" },
    { memberId: 4, status: "Absent", checkIn: "-" },
  ])
  const [attendanceSearch, setAttendanceSearch] = useState("")

  const markAttendance = (memberId, status) => {
    setAttendance((current) =>
      current.map((item) =>
        item.memberId === memberId
          ? {
              ...item,
              status,
              checkIn:
                status === "Present"
                  ? item.checkIn === "-"
                    ? new Date().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : item.checkIn
                  : "-",
            }
          : item
      )
    )
  }

  // ================= PAYMENTS =================
  const [payments, setPayments] = usePersistentState("fitforge_payments", [
    {
      id: 1,
      memberId: 1,
      amount: 2500,
      method: "UPI",
      status: "Paid",
      date: "2026-08-22",
      note: "Premium monthly plan",
    },
    {
      id: 2,
      memberId: 2,
      amount: 1800,
      method: "Cash",
      status: "Paid",
      date: "2026-08-21",
      note: "Standard monthly plan",
    },
    {
      id: 3,
      memberId: 3,
      amount: 1200,
      method: "Card",
      status: "Pending",
      date: "2026-08-20",
      note: "Basic monthly plan",
    },
  ])

  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [paymentSearch, setPaymentSearch] = useState("")
  const [paymentFilter, setPaymentFilter] = useState("All")
  const [newPayment, setNewPayment] = useState({
    memberId: 1,
    amount: "",
    method: "UPI",
    status: "Paid",
    date: new Date().toISOString().slice(0, 10),
    note: "",
  })

  const addPayment = (e) => {
    e.preventDefault()
    if (!newPayment.memberId || !newPayment.amount || Number(newPayment.amount) <= 0) return

    setPayments((current) => [
      ...current,
      {
        id: Date.now(),
        memberId: Number(newPayment.memberId),
        amount: Number(newPayment.amount),
        method: newPayment.method,
        status: newPayment.status,
        date: newPayment.date,
        note: newPayment.note.trim(),
      },
    ])

    setNewPayment({
      memberId: members[0]?.id || "",
      amount: "",
      method: "UPI",
      status: "Paid",
      date: new Date().toISOString().slice(0, 10),
      note: "",
    })
    setShowPaymentForm(false)
  }

  const markPaymentPaid = (paymentId) => {
    setPayments((current) =>
      current.map((payment) =>
        payment.id === paymentId ? { ...payment, status: "Paid" } : payment
      )
    )
  }

  // ================= SETTINGS =================
  const [settings, setSettings] = useState({
    gymName: "FitForge",
    email: "admin@fitforge.com",
    phone: "9876543210",
    address: "Karnal, Haryana",
    currency: "INR (₹)",
    openingTime: "05:00",
    closingTime: "22:00",
    notifications: true,
  })
  const [settingsSaved, setSettingsSaved] = useState(false)

  const updateSetting = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }))
    setSettingsSaved(false)
  }

  const saveSettings = (e) => {
    e.preventDefault()
    setSettingsSaved(true)
  }

  const navItems = [
    ["dashboard", "📊", "Dashboard"],
    ["members", "👥", "Members"],
    ["memberships", "💳", "Memberships"],
    ["workouts", "🏋️", "Workouts"],
    ["trainers", "👨‍🏫", "Trainers"],
    ["attendance", "📅", "Attendance"],
    ["payments", "💰", "Payments"],
  ]

  const paidRevenue = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((total, payment) => total + Number(payment.amount), 0)

  const pendingAmount = payments
    .filter((payment) => payment.status === "Pending")
    .reduce((total, payment) => total + Number(payment.amount), 0)

  const presentCount = attendance.filter((item) => item.status === "Present").length
  const absentCount = attendance.filter((item) => item.status === "Absent").length

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(memberSearch.toLowerCase())
  )

  const filteredAttendanceMembers = members.filter((member) =>
    member.name.toLowerCase().includes(attendanceSearch.toLowerCase())
  )

  const filteredPayments = payments.filter((payment) => {
    const member = members.find((item) => item.id === payment.memberId)
    const name = member?.name || "Unknown Member"

    return (
      name.toLowerCase().includes(paymentSearch.toLowerCase()) &&
      (paymentFilter === "All" || payment.status === paymentFilter)
    )
  })

if (!isLoggedIn) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Fit<span className="text-cyan-400">Forge</span>
          </h1>

          <p className="mt-2 text-slate-400">
            GYM MANAGEMENT SYSTEM
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* USERNAME */}
          <div>
            <label className="block mb-2 text-sm font-medium text-slate-300">
              Username
            </label>

            <input
              type="text"
              value={loginData.username}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  username: e.target.value,
                })
              }
              placeholder="Enter username"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block mb-2 text-sm font-medium text-slate-300">
              Password
            </label>

            <input
              type="password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  password: e.target.value,
                })
              }
              placeholder="Enter password"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* ERROR */}
          {loginError && (
            <p className="rounded-lg bg-red-500/10 px-4 py-3 text-center text-sm text-red-400">
              {loginError}
            </p>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            🔐 Login
          </button>

        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          Developed by Aakash Verma © 2026
        </p>

      </div>
    </div>
  )
}

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* ================= SIDEBAR ================= */}
      <aside className="min-h-screen w-64 border-r border-slate-800 bg-slate-900 p-5">

        <div className="mb-10">
          <h1 className="text-2xl font-black">
            Fit<span className="text-cyan-400">Forge</span>
          </h1>
          <p className="mt-1 text-xs text-slate-500">GYM MANAGEMENT</p>
        </div>

        <nav className="space-y-2">
          {navItems.map(([key, icon, label]) => (
            <button
              key={key}
              onClick={() => setPage(key)}
              className={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${
                page === key
                  ? "bg-cyan-400 text-slate-950"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </nav>

        <div className="mt-10 border-t border-slate-800 pt-5">
          <button
            onClick={() => setPage("settings")}
            className={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${
              page === "settings"
                ? "bg-cyan-400 text-slate-950"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            ⚙️ Settings
          </button>

          <button
            onClick={() => setIsLoggedIn(false)}
            className="mt-2 w-full rounded-xl px-4 py-3 text-left text-red-400 hover:bg-red-500/10"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 p-8">

        {/* ================= DASHBOARD ================= */}
        {page === "dashboard" && (
          <>
            <header className="mb-8">
              <p className="text-sm text-cyan-400">FITNESS CONTROL CENTER</p>
              <h2 className="mt-1 text-3xl font-bold">Dashboard</h2>
              <p className="mt-1 text-slate-500">Welcome back, Admin 👋</p>
            </header>

            <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <StatCard title="Total Members" value={members.length} info="Registered members" />
              <StatCard title="Active Members" value={members.filter((m) => m.status === "Active").length} info="Currently active" />
              <StatCard title="Today's Attendance" value={presentCount} info={`${presentCount}/${members.length} present`} />
              <StatCard title="Monthly Revenue" value={`₹${paidRevenue.toLocaleString("en-IN")}`} info="Paid transactions" />
            </section>

            <section className="mt-6 rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
                FitForge Intelligence
              </p>
              <h3 className="mt-3 text-2xl font-bold">
                Everything your gym needs, in one place.
              </h3>
              <p className="mt-2 max-w-2xl text-slate-400">
                Manage members, memberships, workouts, trainers, attendance and payments from one dashboard.
              </p>
              <button
                onClick={() => {
                  setPage("members")
                  setShowMemberForm(true)
                }}
                className="mt-6 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-300"
              >
                + Add New Member
              </button>
            </section>
          </>
        )}

        {/* ================= MEMBERS ================= */}
        {page === "members" && (
          <>
            <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-cyan-400">MEMBER MANAGEMENT</p>
                <h2 className="mt-1 text-3xl font-bold">Members</h2>
                <p className="mt-1 text-slate-500">Manage your gym members and memberships.</p>
              </div>

              <button
                onClick={() => setShowMemberForm(true)}
                className="rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300"
              >
                + Add Member
              </button>
            </header>

            <section className="grid gap-5 md:grid-cols-3">
              <StatCard title="Total Members" value={members.length} info="All registered members" />
              <StatCard title="Active" value={members.filter((m) => m.status === "Active").length} info="Currently active" />
              <StatCard title="Expiring" value={members.filter((m) => m.status === "Expiring").length} info="Need attention" />
            </section>

            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-4">
              <input
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                placeholder="🔎 Search members..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-slate-800 text-sm text-slate-500">
                    <tr>
                      <th className="px-6 py-4">Member</th>
                      <th className="px-6 py-4">Phone</th>
                      <th className="px-6 py-4">Plan</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.map((member) => (
                      <tr key={member.id} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/50">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/10 font-bold text-cyan-400">
                              {member.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold">{member.name}</p>
                              <p className="text-xs text-slate-500">ID #{member.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-slate-400">{member.phone}</td>
                        <td className="px-6 py-5">{member.plan}</td>
                        <td className="px-6 py-5">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            member.status === "Active"
                              ? "bg-emerald-400/10 text-emerald-400"
                              : "bg-amber-400/10 text-amber-400"
                          }`}>
                            {member.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ================= MEMBERSHIPS ================= */}
        {page === "memberships" && (
          <>
            <header className="mb-8">
              <p className="text-sm text-cyan-400">MEMBERSHIP MANAGEMENT</p>
              <h2 className="mt-1 text-3xl font-bold">Membership Plans</h2>
              <p className="mt-1 text-slate-500">Manage gym plans, pricing and member subscriptions.</p>
            </header>

            <section className="grid gap-6 md:grid-cols-3">
              <PlanCard title="Basic" tag="STARTER" price="₹999" description="Perfect for beginners." features={["Gym floor access", "Basic workout plan", "Locker access", "Monthly fitness check"]} />
              <PlanCard title="Standard" tag="POPULAR" price="₹1,499" description="Best balance for regular members." featured features={["Everything in Basic", "Personal workout plan", "Trainer guidance", "Diet consultation"]} />
              <PlanCard title="Premium" tag="PRO" price="₹2,499" description="Complete fitness experience." features={["Everything in Standard", "Dedicated personal trainer", "Custom diet plan", "Body composition tracking"]} />
            </section>

            <section className="mt-8 grid gap-5 md:grid-cols-3">
              <StatCard title="Basic Members" value={members.filter((m) => m.plan === "Basic").length} info="Starter plan" />
              <StatCard title="Standard Members" value={members.filter((m) => m.plan === "Standard").length} info="Most popular plan" />
              <StatCard title="Premium Members" value={members.filter((m) => m.plan === "Premium").length} info="Premium plan" />
            </section>
          </>
        )}

        {/* ================= WORKOUTS ================= */}
        {page === "workouts" && (
          <>
            <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-wider text-cyan-400">TRAINING CENTER</p>
                <h2 className="mt-1 text-3xl font-bold">Workout Plans</h2>
                <p className="mt-1 text-slate-500">Create and manage personalized training programs.</p>
              </div>
              <button
                onClick={() => setShowWorkoutForm(true)}
                className="rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300"
              >
                + Create Workout
              </button>
            </header>

            <section className="grid gap-5 md:grid-cols-3">
              <StatCard title="Total Plans" value={workouts.length} info="Training programs" />
              <StatCard title="Active Plans" value={workouts.length} info="Currently available" />
              <StatCard title="Members Training" value={workouts.reduce((sum, w) => sum + w.members, 0)} info="Assigned trainees" />
            </section>

            <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {workouts.map((workout) => (
                <div key={workout.id} className="group rounded-3xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50">
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl">
                      {workout.icon}
                    </div>
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                      {workout.level}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{workout.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">Goal: {workout.goal}</p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-950 p-3">
                      <p className="text-xs text-slate-500">Duration</p>
                      <p className="mt-1 font-semibold">{workout.duration}</p>
                    </div>
                    <div className="rounded-xl bg-slate-950 p-3">
                      <p className="text-xs text-slate-500">Members</p>
                      <p className="mt-1 font-semibold">{workout.members}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => alert(`${workout.title} selected`)}
                    className="mt-5 w-full rounded-xl bg-slate-800 py-3 font-semibold hover:bg-cyan-400 hover:text-slate-950"
                  >
                    View Workout →
                  </button>
                </div>
              ))}
            </section>
          </>
        )}

        {/* ================= TRAINERS ================= */}
        {page === "trainers" && (
          <>
            <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold text-cyan-400">TRAINER MANAGEMENT</p>
                <h2 className="mt-1 text-3xl font-bold">Trainers</h2>
                <p className="mt-2 text-slate-500">Manage your gym trainers here.</p>
              </div>

              <button
                onClick={() => setShowTrainerForm(true)}
                className="rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300"
              >
                + Add Trainer
              </button>
            </header>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {trainers.map((trainer) => (
                <div key={trainer.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50">
                  <div className="text-4xl">{trainer.icon}</div>
                  <h3 className="mt-5 text-xl font-bold">{trainer.name}</h3>
                  <p className="mt-2 text-slate-500">{trainer.specialty}</p>
                  <p className="mt-4 text-sm text-slate-400">Experience: {trainer.experience}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ================= ATTENDANCE ================= */}
        {page === "attendance" && (
          <div>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-wider text-cyan-400">ATTENDANCE MANAGEMENT</p>
                <h2 className="mt-2 text-3xl font-bold">Attendance</h2>
                <p className="mt-2 text-slate-400">Mark and manage gym member attendance.</p>
              </div>

              <div className="w-full md:w-80">
                <input
                  value={attendanceSearch}
                  onChange={(e) => setAttendanceSearch(e.target.value)}
                  placeholder="Search member..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <StatCard title="Total Members" value={members.length} info="Registered members" />
              <StatCard title="Present Today" value={presentCount} info="Checked in" />
              <StatCard title="Absent Today" value={absentCount} info="Not checked in" />
            </div>

            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold">Today's Attendance</h3>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                  {presentCount}/{members.length} Present
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {filteredAttendanceMembers.map((member) => {
                  const record = attendance.find((item) => item.memberId === member.id)
                  const isPresent = record?.status === "Present"

                  return (
                    <div key={member.id} className="flex flex-col gap-4 rounded-xl bg-slate-950 p-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="font-semibold">{member.name}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {member.plan} Plan • Check-in: {record?.checkIn || "-"}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => markAttendance(member.id, "Present")}
                          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                            isPresent ? "bg-green-500 text-slate-950" : "bg-green-500/10 text-green-400 hover:bg-green-500/20"
                          }`}
                        >
                          ✓ Present
                        </button>
                        <button
                          onClick={() => markAttendance(member.id, "Absent")}
                          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                            !isPresent ? "bg-red-500 text-white" : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                          }`}
                        >
                          ✕ Absent
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= PAYMENTS ================= */}
        {page === "payments" && (
          <div>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-wider text-cyan-400">PAYMENT MANAGEMENT</p>
                <h2 className="mt-2 text-3xl font-bold">Payments</h2>
                <p className="mt-2 text-slate-400">Manage gym payments and transaction history.</p>
              </div>

              <button
                onClick={() => setShowPaymentForm(true)}
                className="rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300"
              >
                + Add Payment
              </button>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <StatCard title="Total Revenue" value={`₹${paidRevenue.toLocaleString("en-IN")}`} info="Successfully received" />
              <StatCard title="Pending Amount" value={`₹${pendingAmount.toLocaleString("en-IN")}`} info="Yet to be collected" />
              <StatCard title="Transactions" value={payments.length} info="All recorded payments" />
            </div>

            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <h3 className="text-xl font-bold">Transaction History</h3>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    value={paymentSearch}
                    onChange={(e) => setPaymentSearch(e.target.value)}
                    placeholder="Search member..."
                    className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                  />
                  <select
                    value={paymentFilter}
                    onChange={(e) => setPaymentFilter(e.target.value)}
                    className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:border-cyan-400"
                  >
                    <option>All</option>
                    <option>Paid</option>
                    <option>Pending</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {filteredPayments.map((payment) => {
                  const member = members.find((item) => item.id === payment.memberId)

                  return (
                    <div key={payment.id} className="flex flex-col gap-4 rounded-xl bg-slate-950 p-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-xl">
                          💰
                        </div>
                        <div>
                          <p className="font-semibold">{member?.name || "Unknown Member"}</p>
                          <p className="mt-1 text-xs text-slate-500">
                            {payment.method} • {payment.date}
                            {payment.note ? ` • ${payment.note}` : ""}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 md:justify-end">
                        <p className="text-lg font-bold">₹{Number(payment.amount).toLocaleString("en-IN")}</p>

                        {payment.status === "Paid" ? (
                          <span className="rounded-lg bg-green-500/10 px-3 py-2 text-sm font-semibold text-green-400">
                            ✓ Paid
                          </span>
                        ) : (
                          <button
                            onClick={() => markPaymentPaid(payment.id)}
                            className="rounded-lg bg-yellow-500/10 px-3 py-2 text-sm font-semibold text-yellow-400 hover:bg-yellow-500/20"
                          >
                            Mark Paid
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}

                {filteredPayments.length === 0 && (
                  <div className="rounded-xl bg-slate-950 p-8 text-center text-slate-500">
                    No payments found.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= SETTINGS ================= */}
        {page === "settings" && (
          <div>
            <header className="mb-8">
              <p className="text-sm font-semibold tracking-wider text-cyan-400">SYSTEM SETTINGS</p>
              <h2 className="mt-2 text-3xl font-bold">Settings</h2>
              <p className="mt-2 text-slate-400">Configure your FitForge gym details and preferences.</p>
            </header>

            <form onSubmit={saveSettings} className="max-w-4xl space-y-6">

              <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h3 className="text-xl font-bold">Gym Information</h3>
                <p className="mt-1 text-sm text-slate-500">Basic information shown across the management system.</p>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <SettingInput label="Gym Name" value={settings.gymName} onChange={(v) => updateSetting("gymName", v)} />
                  <SettingInput label="Email" type="email" value={settings.email} onChange={(v) => updateSetting("email", v)} />
                  <SettingInput label="Phone" value={settings.phone} onChange={(v) => updateSetting("phone", v)} />
                  <SettingInput label="Address" value={settings.address} onChange={(v) => updateSetting("address", v)} />
                </div>
              </section>

              <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h3 className="text-xl font-bold">Gym Timings</h3>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <SettingInput label="Opening Time" type="time" value={settings.openingTime} onChange={(v) => updateSetting("openingTime", v)} />
                  <SettingInput label="Closing Time" type="time" value={settings.closingTime} onChange={(v) => updateSetting("closingTime", v)} />
                </div>
              </section>

              <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h3 className="text-xl font-bold">Preferences</h3>

                <div className="mt-6">
                  <label className="text-sm text-slate-400">Currency</label>
                  <select
                    value={settings.currency}
                    onChange={(e) => updateSetting("currency", e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  >
                    <option>INR (₹)</option>
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                  </select>
                </div>

                <label className="mt-5 flex cursor-pointer items-center justify-between rounded-xl bg-slate-950 p-4">
                  <div>
                    <p className="font-semibold">Notifications</p>
                    <p className="mt-1 text-xs text-slate-500">Enable system notifications.</p>
                  </div>

                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(e) => updateSetting("notifications", e.target.checked)}
                    className="h-5 w-5 accent-cyan-400"
                  />
                </label>
              </section>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-300"
                >
                  Save Settings
                </button>

                {settingsSaved && (
                  <span className="font-semibold text-green-400">
                    ✓ Settings saved
                  </span>
                )}
              </div>
            </form>
          </div>
        )}

      </main>
      <main>
  {/* Tumhara Dashboard / Members / Payments / Settings etc. */}

  {/* YAHAN FOOTER */}
  <footer className="mt-10 border-t border-slate-800 bg-slate-950 px-6 py-5 text-center">
    <p className="text-sm text-slate-400">
      © 2026 <span className="font-semibold text-cyan-400">FitForge</span>
      {" "}— Gym Management System
    </p>

    <p className="mt-1 text-sm text-slate-500">
      Developed by{" "}
      <span className="font-semibold text-white">Aakash Verma</span>
    </p>
  </footer>
</main>

      {/* ================= ADD MEMBER MODAL ================= */}
      {showMemberForm && (
        <Modal title="Add New Member" subtitle="Create a new gym member profile." onClose={() => setShowMemberForm(false)}>
          <form onSubmit={addMember} className="space-y-4">
            <input
              value={newMember.name}
              onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
              placeholder="Full name"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
            <input
              value={newMember.phone}
              onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
              placeholder="Phone number"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
            <select
              value={newMember.plan}
              onChange={(e) => setNewMember({ ...newMember, plan: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            >
              <option>Basic</option>
              <option>Standard</option>
              <option>Premium</option>
            </select>
            <button type="submit" className="w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">Create Member</button>
          </form>
        </Modal>
      )}

      {/* ================= ADD PAYMENT MODAL ================= */}
      {showPaymentForm && (
        <Modal title="Add Payment" subtitle="Record a new member payment." onClose={() => setShowPaymentForm(false)}>
          <form onSubmit={addPayment} className="space-y-4">
            <select
              value={newPayment.memberId}
              onChange={(e) => setNewPayment({ ...newPayment, memberId: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            >
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} — {member.plan}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              value={newPayment.amount}
              onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
              placeholder="Amount (₹)"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <select
                value={newPayment.method}
                onChange={(e) => setNewPayment({ ...newPayment, method: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
              >
                <option>UPI</option>
                <option>Cash</option>
                <option>Card</option>
                <option>Bank Transfer</option>
              </select>

              <select
                value={newPayment.status}
                onChange={(e) => setNewPayment({ ...newPayment, status: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
              >
                <option>Paid</option>
                <option>Pending</option>
              </select>
            </div>

            <input
              type="date"
              value={newPayment.date}
              onChange={(e) => setNewPayment({ ...newPayment, date: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />

            <input
              value={newPayment.note}
              onChange={(e) => setNewPayment({ ...newPayment, note: e.target.value })}
              placeholder="Note (optional)"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />

            <button type="submit" className="w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">Save Payment</button>
          </form>
        </Modal>
      )}

      {/* ================= ADD TRAINER MODAL ================= */}
      {showTrainerForm && (
        <Modal title="Add New Trainer" subtitle="Create a new trainer profile." onClose={() => setShowTrainerForm(false)}>
          <form onSubmit={addTrainer} className="space-y-4">
            <input
              value={newTrainer.name}
              onChange={(e) => setNewTrainer({ ...newTrainer, name: e.target.value })}
              placeholder="Trainer name"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
            <input
              value={newTrainer.specialty}
              onChange={(e) => setNewTrainer({ ...newTrainer, specialty: e.target.value })}
              placeholder="Specialty"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
            <input
              value={newTrainer.experience}
              onChange={(e) => setNewTrainer({ ...newTrainer, experience: e.target.value })}
              placeholder="Experience (e.g. 5 Years)"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
            <select
              value={newTrainer.icon}
              onChange={(e) => setNewTrainer({ ...newTrainer, icon: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            >
              <option value="🏋️">🏋️ Strength</option>
              <option value="🧘">🧘 Yoga</option>
              <option value="🏃">🏃 Fitness</option>
              <option value="💪">💪 Personal Trainer</option>
            </select>
            <button type="submit" className="w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">Create Trainer</button>
          </form>
        </Modal>
      )}

      {/* ================= CREATE WORKOUT MODAL ================= */}
      {showWorkoutForm && (
        <Modal title="Create Workout" subtitle="Create a new training program." onClose={() => setShowWorkoutForm(false)}>
          <form onSubmit={addWorkout} className="space-y-4">
            <input
              value={newWorkout.title}
              onChange={(e) => setNewWorkout({ ...newWorkout, title: e.target.value })}
              placeholder="Workout title"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />

            <select
              value={newWorkout.goal}
              onChange={(e) => setNewWorkout({ ...newWorkout, goal: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            >
              <option>Muscle Gain</option>
              <option>Fat Loss</option>
              <option>Strength</option>
              <option>Performance</option>
              <option>Fitness</option>
              <option>Core Strength</option>
            </select>

            <select
              value={newWorkout.level}
              onChange={(e) => setNewWorkout({ ...newWorkout, level: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>

            <select
              value={newWorkout.duration}
              onChange={(e) => setNewWorkout({ ...newWorkout, duration: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            >
              <option>4 Weeks</option>
              <option>6 Weeks</option>
              <option>8 Weeks</option>
              <option>10 Weeks</option>
              <option>12 Weeks</option>
            </select>

            <select
              value={newWorkout.icon}
              onChange={(e) => setNewWorkout({ ...newWorkout, icon: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            >
              <option value="💪">💪 Muscle</option>
              <option value="🔥">🔥 Fat Burn</option>
              <option value="🏋️">🏋️ Strength</option>
              <option value="⚡">⚡ Performance</option>
              <option value="🏃">🏃 Fitness</option>
              <option value="🎯">🎯 Core</option>
            </select>

            <button type="submit" className="w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">Create Workout</button>
          </form>
        </Modal>
      )}
    </div>
  )
}

function StatCard({ title, value, info }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="mt-3 text-3xl font-bold">{value}</h3>
      <p className="mt-2 text-sm text-cyan-400">{info}</p>
    </div>
  )
}

function PlanCard({ title, tag, price, description, features, featured = false }) {
  return (
    <div className={`relative rounded-3xl border p-7 ${
      featured
        ? "border-cyan-400/50 bg-cyan-400/5"
        : "border-slate-800 bg-slate-900"
    }`}>
      {featured && (
        <span className="absolute right-5 top-5 rounded-full bg-cyan-400 px-3 py-1 text-xs font-bold text-slate-950">
          POPULAR
        </span>
      )}

      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
        featured ? "bg-cyan-400/10 text-cyan-400" : "bg-slate-700 text-slate-300"
      }`}>
        {tag}
      </span>

      <h3 className="mt-4 text-2xl font-bold">{title}</h3>
      <p className="mt-2 text-slate-500">{description}</p>

      <div className="mb-6 mt-6">
        <span className="text-4xl font-black">{price}</span>
        <span className="text-slate-500">/month</span>
      </div>

      <div className="space-y-3 text-sm text-slate-400">
        {features.map((feature) => (
          <p key={feature}>✓ {feature}</p>
        ))}
      </div>

      <button
        type="button"
        onClick={() => alert(`${title} plan selected`)}
        className={`mt-7 w-full rounded-xl py-3 font-semibold ${
          featured
            ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300"
            : "border border-slate-700 hover:bg-slate-800"
        }`}
      >
        Select {title}
      </button>
    </div>
  )
}

function SettingInput({ label, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <span className="text-sm text-slate-400">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
      />
    </label>
  )
}

function Modal({ title, subtitle, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5">
      <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-7 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-slate-500 hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="mt-6">{children}</div>
      </div>
    </div>
  )
}

export default App