import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TechNews from "./TechNews";

const ok = (body) => ({ ok: true, status: 200, json: async () => body });
const article = { objectID: "1", title: "New laptop released", url: "https://example.com", author: "sam", points: 42 };

beforeEach(() => vi.stubGlobal("fetch", vi.fn()));
afterEach(() => vi.unstubAllGlobals());

describe("<TechNews />", () => {
  it("shows a loading state, then the articles", async () => {
    fetch.mockResolvedValue(ok({ hits: [article], nbPages: 1 }));
    render(<TechNews deviceName="Laptop" />);

    expect(screen.getByRole("status")).toHaveTextContent(/loading/i);
    expect(await screen.findByText("New laptop released")).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("shows an empty state when there are no results", async () => {
    fetch.mockResolvedValue(ok({ hits: [], nbPages: 0 }));
    render(<TechNews deviceName="Laptop" />);
    expect(await screen.findByText(/no articles found/i)).toBeInTheDocument();
  });

  it("shows an error and recovers when Retry is clicked", async () => {
    fetch
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce(ok({ hits: [{ ...article, objectID: "2", title: "Recovered" }], nbPages: 1 }));
    render(<TechNews deviceName="Laptop" />);

    expect(await screen.findByRole("alert")).toHaveTextContent(/500/);
    await userEvent.click(screen.getByRole("button", { name: /retry/i }));
    expect(await screen.findByText("Recovered")).toBeInTheDocument();
  });
});