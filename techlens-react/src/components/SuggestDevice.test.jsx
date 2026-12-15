import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SuggestDevice, { saveSuggestion, validate } from "./SuggestDevice";
import { ToastProvider } from "../context/ToastContext";

const STORAGE_KEY = "techlens_suggestions";
const readSaved = () => JSON.parse(localStorage.getItem(STORAGE_KEY));

beforeEach(() => localStorage.clear());

const validValues = {
  name: "Asha",
  email: "asha@example.com",
  device: "Smart speaker",
  category: "Other",
  message: "Please add a smart speaker so we can see its parts.",
};

describe("validate()", () => {
  it("returns an error for every empty field", () => {
    const errors = validate({ name: "", email: "", device: "", category: "", message: "" });
    expect(Object.keys(errors)).toEqual(["name", "email", "device", "category", "message"]);
  });

  it("rejects an invalid email", () => {
    expect(validate({ ...validValues, email: "not-an-email" }).email).toBe(
      "Enter a valid email address."
    );
  });

  it("returns no errors for valid input", () => {
    expect(validate(validValues)).toEqual({});
  });
});

describe("saveSuggestion()", () => {
  it("saves a suggestion with a timestamp and appends to existing ones", () => {
    expect(saveSuggestion(validValues)).toBe(true);
    expect(saveSuggestion({ ...validValues, name: "Ravi" })).toBe(true);

    const saved = readSaved();
    expect(saved).toHaveLength(2);
    expect(saved[0]).toMatchObject({ name: "Asha", email: "asha@example.com" });
    expect(saved[1].name).toBe("Ravi");
    expect(saved[0].submittedAt).toBeTruthy();
  });

  it("recovers when the stored data is corrupted", () => {
    localStorage.setItem(STORAGE_KEY, "{not valid json");
    expect(saveSuggestion(validValues)).toBe(true);
    expect(readSaved()).toHaveLength(1);
  });
});

describe("<SuggestDevice />", () => {
  const setup = () =>
    render(
      <ToastProvider>
        <SuggestDevice />
      </ToastProvider>
    );

  it("shows validation errors when submitted empty", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(screen.getByText("Name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email is required.")).toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull(); // nothing saved when invalid
  });

  it("submits a valid form, saves it and shows a toast", async () => {
    setup();
    await userEvent.type(screen.getByLabelText(/your name/i), validValues.name);
    await userEvent.type(screen.getByLabelText(/email/i), validValues.email);
    await userEvent.type(screen.getByLabelText(/device you/i), validValues.device);
    await userEvent.selectOptions(screen.getByLabelText(/category/i), validValues.category);
    await userEvent.type(screen.getByLabelText(/message/i), validValues.message);
    await userEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/saved/i);
    expect(screen.getByLabelText(/your name/i)).toHaveValue("");
    expect(readSaved()).toHaveLength(1);
    expect(readSaved()[0]).toMatchObject({ name: "Asha", category: "Other" });
  });
});