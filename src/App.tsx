import React, { useEffect } from "react";
import { useState } from "react";
import { supabase } from "./Utils/supabase";
import "./EmployeeLayout.css";

type Employee = {
  id: number;
  name: string;
  age: number;
};

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const isEditing = editingId !== null;

  useEffect(() => {
    const getEmployees = async () => {
      const { data: employees } = await supabase.from("employees").select();
      if (employees) {
        setEmployees(employees);
      }
    };

    getEmployees();
  }, []);

  const resetForm = () => {
    setName("");
    setAge("");
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const numericAge = Number(age);

    if (
      !trimmedName ||
      !age ||
      !Number.isInteger(numericAge) ||
      numericAge < 18 ||
      numericAge > 100
    ) {
      setError("Enter a name and an age between 18 and 100.");
      return;
    }

    if (isEditing) {
      setEmployees((currentEmployees) =>
        currentEmployees.map((employee) =>
          employee.id === editingId
            ? { ...employee, name: trimmedName, age: numericAge }
            : employee,
        ),
      );
      return;
    }

    const { data } = await supabase
      .from("employees")
      .insert({
        name: trimmedName,
        age: numericAge,
      })
      .select();
    if (data) {
      setEmployees((currentEmployees) => [...currentEmployees, data[0]]);
    }

    resetForm();
  };

  const handleEdit = async (employee: Employee) => {
    const { error } = await supabase
      .from("employees")
      .update(employee)
      .eq("id", employee.id);

    if (error) {
      alert(error);
      return;
    }

    setName(employee.name);
    setAge(String(employee.age));
    setEditingId(employee.id);

    setError("");
  };

  const handleDelete = async (id: number) => {
    const { error } = await supabase.from("employees").delete().eq("id", id);

    if (error) {
      alert(error);
      return;
    }

    setEmployees((currentEmployees) =>
      currentEmployees.filter((employee) => employee.id !== id),
    );

    if (editingId === id) resetForm();
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <img src="/logo.png" alt="" className="sidebar-logo" />
          <span>PrimeNest</span>
        </div>
        <nav className="sidebar-nav" aria-label="Primary">
          <a className="nav-item nav-item-active" href="#">
            <span className="nav-dot" aria-hidden="true" />
            Employees
          </a>
        </nav>
        <div
          className="sidebar-stat"
          aria-label={`${employees.length} employees`}
        >
          <strong>{employees.length}</strong>
          <span>{employees.length === 1 ? "employee" : "employees"}</span>
        </div>
      </aside>

      <main className="content-wrap">
        <header className="page-header">
          <p className="eyebrow">People directory</p>
          <h1>Employees</h1>
          <p className="intro">Keep your team roster current in one place.</p>
        </header>

        <section className="panel form-panel" aria-labelledby="form-title">
          <div className="section-heading">
            <div className="section-number">01</div>
            <div>
              <h2 id="form-title">
                {isEditing ? "Edit employee" : "Add employee"}
              </h2>
              <p>
                {isEditing
                  ? "Update the details below."
                  : "Add a new member to your directory."}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-fields">
              <label>
                <span>Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Jordan Lee"
                  autoComplete="name"
                />
              </label>
              <label>
                <span>Age</span>
                <input
                  type="number"
                  min="18"
                  max="100"
                  value={age}
                  onChange={(event) => setAge(event.target.value)}
                  placeholder="e.g. 28"
                  inputMode="numeric"
                />
              </label>
              <div className="form-actions">
                {isEditing && (
                  <button
                    type="button"
                    className="button button-quiet"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
                <button type="submit" className="button button-primary">
                  {isEditing ? "Save changes" : "Add employee"}
                </button>
              </div>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
          </form>
        </section>

        <section className="panel list-panel" aria-labelledby="list-title">
          <div className="section-heading list-heading">
            <div className="section-number">02</div>
            <div>
              <h2 id="list-title">Employee list</h2>
              <p>View and manage everyone on your team.</p>
            </div>
          </div>

          {employees.length > 0 ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>
                      <span className="visually-hidden">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td data-label="Name">
                        <span className="avatar">
                          {employee.name.charAt(0)}
                        </span>
                        {employee.name}
                      </td>
                      <td data-label="Age">{employee.age}</td>
                      <td className="actions" data-label="Actions">
                        <button
                          type="button"
                          className="text-button"
                          onClick={() => handleEdit(employee)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="text-button delete-button"
                          onClick={() => handleDelete(employee.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <strong>No employees yet</strong>
              <span>Add your first team member above.</span>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
