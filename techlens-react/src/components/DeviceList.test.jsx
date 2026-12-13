import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DeviceList from "./DeviceList";
import devices from "../data";

const renderList = (searchTerm = "", onSearch = () => {}) =>
  render(
    <DeviceList
      searchTerm={searchTerm}
      onSelectDevice={() => {}}
      onSearch={onSearch}
      recentlyViewed={[]}
    />
  );

const cardTitles = () =>
  screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);

describe("<DeviceList />", () => {
  it("shows every device when there is no search term", () => {
    renderList();
    expect(screen.getAllByRole("button", { name: /explore device/i })).toHaveLength(devices.length);
  });

  it("filters devices by the search term", () => {
    renderList("drone");
    expect(screen.getByRole("heading", { name: "Drone", level: 3 })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Laptop", level: 3 })).not.toBeInTheDocument();
  });

  it("filters devices by category chip", async () => {
    renderList();
    await userEvent.click(screen.getByRole("button", { name: "Smart Home" }));

    const expected = devices.filter((d) => d.category === "Smart Home").map((d) => d.name);
    expect(cardTitles().sort()).toEqual(expected.sort());
    expect(screen.queryByRole("heading", { name: "Laptop", level: 3 })).not.toBeInTheDocument();
  });

  it("sorts devices from Z to A", async () => {
    renderList();
    await userEvent.selectOptions(screen.getByLabelText(/sort by/i), "name-desc");

    const expected = [...devices].sort((a, b) => b.name.localeCompare(a.name)).map((d) => d.name);
    expect(cardTitles()).toEqual(expected);
  });

  it("shows a message and a Clear filters button when nothing matches", async () => {
    const onSearch = vi.fn();
    renderList("toaster", onSearch);
    expect(screen.getByText(/no devices found/i, { selector: "h3" })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /clear filters/i }));
    expect(onSearch).toHaveBeenCalledWith("");
  });
});
