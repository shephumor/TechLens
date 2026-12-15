import { useRef, useState } from "react";
import { useToast } from "../context/ToastContext";

const CATEGORIES = ["Computers", "Mobile & Wearables", "Imaging", "Aerial", "Other"];
const INITIAL = { name: "", email: "", device: "", category: "", message: "" };

const STORAGE_KEY = "techlens_suggestions";

// Appends one suggestion to the list saved in this browser's localStorage.
// Returns true if it was saved, false if storage is unavailable or full.
export function saveSuggestion(values) {
  let list = [];
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) list = saved; // ignore anything that isn't a list
  } catch {
    /* unreadable data - start a fresh list */
  }

  try {
    list.push({ ...values, submittedAt: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

export function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  else if (values.name.trim().length < 2) errors.name = "Name must be at least 2 characters.";

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";

  if (!values.device.trim()) errors.device = "Tell us which device you want added.";
  if (!values.category) errors.category = "Please choose a category.";
  if (values.message.trim().length < 20) errors.message = "Please write at least 20 characters.";
  return errors;
}

function SuggestDevice() {
  const { showToast } = useToast();
  const [values, setValues] = useState(INITIAL);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const inputRefs = useRef({});

  const errors = validate(values);
  const errorFor = (field) => (touched[field] || attempted ? errors[field] : undefined);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

    function handleSubmit(e) {
    e.preventDefault();
    setAttempted(true);
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      inputRefs.current[firstInvalid]?.focus(); // useRef: jump to first error
      return;
    }

    if (!saveSuggestion(values)) {
      // keep what the user typed so nothing is lost
      showToast("Could not save your suggestion in this browser.", "error");
      return;
    }

    showToast("Thanks! Your suggestion was saved.");
    setValues(INITIAL);
    setTouched({});
    setAttempted(false);
  }

  // props shared by every controlled field
  function fieldProps(name) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      ref: (el) => {
        inputRefs.current[name] = el;
      },
      "aria-invalid": Boolean(errorFor(name)),
      "aria-describedby": errorFor(name) ? `${name}-error` : undefined,
    };
  }

  const error = (name) =>
    errorFor(name) && (
      <p id={`${name}-error`} className="form-error">{errorFor(name)}</p>
    );

  return (
    <div style={{ paddingTop: "6rem" }}>
      <div className="container suggest-page">
        <h1 className="section-title">Suggest a Device</h1>
        <p className="suggest-intro">
          Is there a device you would like to explore on TechLens? Tell us and we may add it.
        </p>

        <form className="suggest-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Your name</label>
            <input type="text" {...fieldProps("name")} />
            {error("name")}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" {...fieldProps("email")} />
            {error("email")}
          </div>

          <div className="form-group">
            <label htmlFor="device">Device you'd like added</label>
            <input type="text" {...fieldProps("device")} />
            {error("device")}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select {...fieldProps("category")}>
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {error("category")}
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea rows="5" maxLength={500} {...fieldProps("message")} />
            <small className="form-hint">{values.message.length}/500</small>
            {error("message")}
          </div>

          <button type="submit" className="btn btn-primary">Submit suggestion</button>
        </form>
      </div>
    </div>
  );
}

export default SuggestDevice;