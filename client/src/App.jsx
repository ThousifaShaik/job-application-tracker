import { useEffect, useState } from "react";
import { api } from "./api.js";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];
const EMPTY = { company: "", role: "", status: "Applied" };

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // Run an API action, then reload the list
  async function run(action) {
    try {
      setError("");
      await action?.();
      setJobs(await api());
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { run(); }, []);

  function reset() {
    setForm(EMPTY);
    setEditId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    run(async () => {
      await api(editId ? `/${editId}` : "", editId ? "PUT" : "POST", form);
      reset();
    });
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const options = STATUSES.map((s) => <option key={s}>{s}</option>);
  const visible = jobs.filter(
    (j) =>
      (filter === "All" || j.status === filter) &&
      `${j.company} ${j.role}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <h1>Job Tracker</h1>
      <p>{STATUSES.map((s) => `${s}: ${jobs.filter((j) => j.status === s).length}`).join(", ")}</p>

      <form onSubmit={handleSubmit}>
        <input name="company" placeholder="Company" value={form.company} onChange={change} required />
        <input name="role" placeholder="Role" value={form.role} onChange={change} required />
        <select name="status" value={form.status} onChange={change}>{options}</select>
        <button>{editId ? "Save changes" : "Add job"}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      <div className="filters">
        <input placeholder="Search company or role" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>{options}
        </select>
      </div>

      {visible.length === 0 && <p>No jobs to show.</p>}
      <ul>
        {visible.map((job) => (
          <li key={job._id} className={job.status}>
            <span><b>{job.company}</b><br />{job.role}, {job.status}</span>
            <button onClick={() => { setEditId(job._id); setForm({ company: job.company, role: job.role, status: job.status }); }}>Edit</button>
            <button onClick={() => { if (window.confirm("Delete this job?")) run(async () => { await api(`/${job._id}`, "DELETE"); if (editId === job._id) reset(); }); }}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
