import { render, screen } from "@testing-library/react";
import DeviceList from "./DeviceList";

const renderList = (searchTerm) =>
  render(
    <DeviceList searchTerm={searchTerm} onSelectDevice={() => {}} onSearch={() => {}} recentlyViewed={[]} />
  );

describe("<DeviceList />", () => {
  it("shows every device when there is no search term", () => {
    renderList("");
    expect(screen.getAllByRole("button", { name: /explore device/i })).toHaveLength(6);
  });

  it("filters devices by the search term", () => {
    renderList("drone");
    expect(screen.getByRole("heading", { name: "Drone", level: 3 })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Laptop", level: 3 })).not.toBeInTheDocument();
  });

  it("shows a message when nothing matches", () => {
    renderList("toaster");
    expect(screen.getByText(/no devices found/i, { selector: "h3" })).toBeInTheDocument();
  });
});
