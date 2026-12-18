
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

const getErrorMessage = (error, fallback) => {
  if (error instanceof TypeError) {
    return "Unable to connect to the server. Please check your backend connection.";
  }

  return error.message || fallback;
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState(emptyForm);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isOverdue = (task) => {
    if (!task.dueDate || task.status === "Completed") return false;

    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);

    return due < today;
  };

  const loadTasks = async () => {
    try {
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not load tasks. Please try again.");
      }

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(getErrorMessage(err, "Unable to load tasks."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const addTask = async (event) => {
    event.preventDefault();

    if (form.title.trim().length < 2) {
      setError("Task title must contain at least 2 characters.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          title: form.title.trim(),
          description: form.description.trim(),
          dueDate: form.dueDate || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add task.");
      }

      setTasks((previous) => [data, ...previous]);
      setForm(emptyForm);
      showMessage("Task added successfully!");
    } catch (err) {
      setError(getErrorMessage(err, "Unable to add task."));
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (task) => {
    setEditId(task._id);

    setEditForm({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : "",
    });

    setError("");
  };

  const saveEdit = async (event) => {
    event.preventDefault();

    if (editForm.title.trim().length < 2) {
      setError("Task title must contain at least 2 characters.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const response = await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editForm,
          title: editForm.title.trim(),
          description: editForm.description.trim(),
          dueDate: editForm.dueDate || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update task.");
      }

      setTasks((previous) =>
        previous.map((task) => (task._id === editId ? data : task))
      );

      setEditId(null);
      showMessage("Task updated successfully!");
    } catch (err) {
      setError(getErrorMessage(err, "Unable to update task."));
    } finally {
      setSaving(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update status.");
      }

      setTasks((previous) =>
        previous.map((task) => (task._id === id ? data : task))
      );

      showMessage("Task status updated!");
    } catch (err) {
      setError(getErrorMessage(err, "Unable to update task status."));
    }
  };

  const deleteTask = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete task.");
      }

      setTasks((previous) => previous.filter((task) => task._id !== id));

      if (editId === id) setEditId(null);

      showMessage("Task deleted successfully!");
    } catch (err) {
      setError(getErrorMessage(err, "Unable to delete task."));
    }
  };

  const counts = {
    total: tasks.length,
    pending: tasks.filter((task) => task.status === "Pending").length,
    progress: tasks.filter((task) => task.status === "In Progress").length,
    completed: tasks.filter((task) => task.status === "Completed").length,
    overdue: tasks.filter(isOverdue).length,
  };

  const filteredTasks = useMemo(() => {
    let result = tasks.filter((task) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(searchText) ||
        (task.description || "").toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });

    result.sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }

      if (sortBy === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sortBy === "dueDate") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }

      if (sortBy === "priority") {
        const order = { High: 3, Medium: 2, Low: 1 };
        return order[b.priority] - order[a.priority];
      }

      return 0;
    });

    return result;
  }, [tasks, search, statusFilter, priorityFilter, sortBy]);

  const formatDate = (date) => {
    if (!date) return "No due date";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>TaskFlow</span>
        </div>

        <div className="side-label">WORKSPACE</div>

        <div className="side-link active">
          <span>▦</span> My Dashboard
        </div>

        <div className="side-note">
          <div className="side-note-icon">✓</div>
          <h3>Stay organized.</h3>
          <p>Plan your work, track progress and complete your goals.</p>
        </div>

        <div className="sidebar-footer">
          TaskFlow · Task Management
          <br />
          MERN Stack Project
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">WORKSPACE / OVERVIEW</p>
            <h1>My Dashboard</h1>
            <p className="subtitle">
              Manage your tasks and stay productive.
            </p>
          </div>

          <div className="date-label">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
        </header>

        {error && (
          <div className="alert error-alert">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {message && <div className="alert success-alert">{message}</div>}

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">▦</div>
            <p>Total Tasks</p>
            <h2>{counts.total}</h2>
            <span>All your tasks</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <p>Pending</p>
            <h2>{counts.pending}</h2>
            <span>Waiting to start</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">↗</div>
            <p>In Progress</p>
            <h2>{counts.progress}</h2>
            <span>Currently working</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Completed</p>
            <h2>{counts.completed}</h2>
            <span>Successfully finished</span>
          </div>

          <div className="stat-card overdue-stat">
            <div className="stat-icon red">!</div>
            <p>Overdue</p>
            <h2>{counts.overdue}</h2>
            <span>Past their due date</span>
          </div>
        </section>

        <section className="panel add-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">GET STARTED</p>
              <h2>Create a New Task</h2>
            </div>
            <span className="section-symbol">＋</span>
          </div>

          <form onSubmit={addTask} className="task-form">
            <div className="form-field full-field">
              <label>Task Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleFormChange}
                placeholder="What do you need to do?"
                minLength="2"
                maxLength="100"
                required
              />
            </div>

            <div className="form-field full-field">
              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleFormChange}
                placeholder="Add some details about this task..."
                maxLength="500"
                rows="3"
              />
            </div>

            <div className="form-field">
              <label>Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleFormChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="form-field">
              <label>Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleFormChange}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>

            <div className="form-field">
              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleFormChange}
              />
            </div>

            <div className="form-field submit-field">
              <button className="primary-button" disabled={saving}>
                {saving ? "Adding..." : "+ Add Task"}
              </button>
            </div>
          </form>
        </section>

        <section className="panel tasks-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR WORK</p>
              <h2>Task List</h2>
              <p className="subtitle">
                {filteredTasks.length} task(s) displayed
              </p>
            </div>
          </div>

          <div className="filters">
            <input
              className="search-input"
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
            </select>
          </div>

          {loading ? (
            <div className="empty-state">
              <div className="loading-spinner"></div>
              <p>Loading your tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">▤</div>
              <h3>No tasks found</h3>
              <p>
                {tasks.length === 0
                  ? "Create your first task using the form above."
                  : "Try changing your search or filters."}
              </p>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article
                  className={`task-item ${isOverdue(task) ? "overdue-task" : ""}`}
                  key={task._id}
                >
                  {editId === task._id ? (
                    <form className="edit-form" onSubmit={saveEdit}>
                      <div className="form-field">
                        <label>Task Title</label>
                        <input
                          value={editForm.title}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              title: e.target.value,
                            })
                          }
                          minLength="2"
                          maxLength="100"
                          required
                        />
                      </div>

                      <div className="form-field">
                        <label>Description</label>
                        <textarea
                          value={editForm.description}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              description: e.target.value,
                            })
                          }
                          maxLength="500"
                          rows="2"
                        />
                      </div>

                      <div className="edit-fields">
                        <div className="form-field">
                          <label>Priority</label>
                          <select
                            value={editForm.priority}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                priority: e.target.value,
                              })
                            }
                          >
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                          </select>
                        </div>

                        <div className="form-field">
                          <label>Status</label>
                          <select
                            value={editForm.status}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                status: e.target.value,
                              })
                            }
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                          </select>
                        </div>

                        <div className="form-field">
                          <label>Due Date</label>
                          <input
                            type="date"
                            value={editForm.dueDate}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                dueDate: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="task-actions">
                        <button
                          className="primary-button small-button"
                          disabled={saving}
                        >
                          {saving ? "Saving..." : "Save Changes"}
                        </button>

                        <button
                          type="button"
                          className="secondary-button small-button"
                          onClick={() => setEditId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="task-main">
                        <div className="task-title-row">
                          <h3>{task.title}</h3>
                          <span
                            className={`priority-badge ${task.priority.toLowerCase()}`}
                          >
                            {task.priority}
                          </span>
                        </div>

                        {task.description && (
                          <p className="task-description">
                            {task.description}
                          </p>
                        )}

                        <div className="task-meta">
                          <span>Due: {formatDate(task.dueDate)}</span>
                          {isOverdue(task) && (
                            <span className="overdue-label">Overdue</span>
                          )}
                        </div>
                      </div>

                      <div className="task-actions">
                        <select
                          className="status-select"
                          value={task.status}
                          onChange={(e) =>
                            updateStatus(task._id, e.target.value)
                          }
                        >
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Completed</option>
                        </select>

                        <button
                          className="edit-button"
                          onClick={() => startEdit(task)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => deleteTask(task._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="page-footer">
          TaskFlow — Built with React, Node.js, Express and MongoDB.
        </footer>
      </main>
    </div>
  );
}

export default App;
