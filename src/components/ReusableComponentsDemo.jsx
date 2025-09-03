import React, { useMemo, useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import Input from "./Input";
import DataTable from "./DataTable";

export default function ReusableComponentsDemo() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  function validate(values) {
    const e = {};
    if (!values.name || values.name.trim().length < 2) e.name = "Name must be at least 2 characters";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email || !emailRe.test(values.email)) e.email = "Enter a valid email";
    if (!values.password || values.password.length < 6) e.password = "Min 6 characters";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length === 0) {
      alert(`Submitted!\nName: ${form.name}\nEmail: ${form.email}`);
      setForm({ name: "", email: "", password: "" });
    }
  }

  const rows = useMemo(
    () => [
      { name: "Aarav Sharma", email: "aarav@example.com", role: "Admin", status: "Active" },
      { name: "Isha Patel", email: "isha@example.com", role: "User", status: "Inactive" },
      { name: "Kabir Singh", email: "kabir@example.com", role: "User", status: "Active" },
      { name: "Neha Gupta", email: "neha@example.com", role: "Manager", status: "Active" },
      { name: "Rohan Kumar", email: "rohan@example.com", role: "User", status: "Active" },
      { name: "Sara Ali", email: "sara@example.com", role: "User", status: "Inactive" },
    ],
    []
  );

  const columns = [
    { key: "name", header: "Name", sortable: true },
    { key: "email", header: "Email", sortable: true },
    { key: "role", header: "Role", sortable: true },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (val) => (
        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${val === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {val}
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Reusable Components Library – Demo</h1>
          <p className="mt-1 text-sm text-slate-600">Button • Modal • Input • DataTable</p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border p-5 bg-white shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">Buttons</h2>
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
              <Button onClick={() => setOpen(true)}>Open Modal</Button>
            </div>
          </div>

          <div className="rounded-2xl border p-5 bg-white shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">Modal</h2>
            <Button onClick={() => setOpen(true)}>Launch Modal</Button>
          </div>

          <div className="rounded-2xl border p-5 bg-white shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">Form Inputs</h2>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <Input label="Full Name" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required error={errors.name} placeholder="e.g., Ritik Kumar" />
              <Input label="Email" name="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required error={errors.email} placeholder="you@example.com" />
              <Input label="Password" name="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required error={errors.password} helperText="Minimum 6 characters" />
              <div className="flex gap-3">
                <Button type="submit">Submit</Button>
                <Button type="button" variant="outline" onClick={() => { setForm({ name: "", email: "", password: "" }); setErrors({}); }}>
                  Reset
                </Button>
              </div>
            </form>
          </div>

          <div className="rounded-2xl border p-5 bg-white shadow-sm lg:col-span-2">
            <h2 className="mb-3 text-lg font-semibold">Data Table</h2>
            <DataTable columns={columns} data={rows} pageSize={5} />
          </div>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm action"
        description="This is a demo modal. Close with ESC or clicking outside."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => { setOpen(false); alert("Confirmed"); }}>Confirm</Button>
          </>
        }
      >
        <p className="text-sm">This modal accepts any JSX as children.</p>
      </Modal>
    </div>
  );
}
