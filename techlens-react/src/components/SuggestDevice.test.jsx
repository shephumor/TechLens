import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SuggestDevice, { validate } from "./SuggestDevice";
import { ToastProvider } from "../context/ToastContext";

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
  });

  it("submits a valid form and shows a toast", async () => {
    setup();
    await userEvent.type(screen.getByLabelText(/your name/i), validValues.name);
    await userEvent.type(screen.getByLabelText(/email/i), validValues.email);
    await userEvent.type(screen.getByLabelText(/device you/i), validValues.device);
    await userEvent.selectOptions(screen.getByLabelText(/category/i), validValues.category);
    await userEvent.type(screen.getByLabelText(/message/i), validValues.message);
    await userEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/submitted/i);
    expect(screen.getByLabelText(/your name/i)).toHaveValue("");
  });
});