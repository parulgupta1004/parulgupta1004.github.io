import { act } from "react";
import { createRoot } from "react-dom/client";
import Main from "./Main";

let container;
let root;
beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root.render(<Main />);
  });
});
afterEach(() => {
  act(() => {
    root.unmount();
  });
  container.remove();
});
const click = (element) =>
  act(() => {
    element.click();
  });

it("renders all archive entries without needing a JavaScript expansion", () => {
  for (const [section, total] of [
    ["talks", 22],
    ["community", 31],
    ["mentions", 8],
  ]) {
    expect(
      container.querySelectorAll(`#${section} .engagement-row`),
    ).toHaveLength(total);
    const archive = container.querySelector(`#${section} details`);
    expect(archive.open).toBe(false);
    expect(archive.querySelectorAll(".engagement-row")).toHaveLength(total - 3);
    click(archive.querySelector("summary"));
    expect(archive.open).toBe(true);
    click(archive.querySelector("summary"));
    expect(archive.open).toBe(false);
  }
});

it("shows the speaking total separately from the selected talks and preserves source links", () => {
  const talks = container.querySelector("#talks");
  expect(talks.querySelector("h2").textContent).toBe("Selected talks");
  expect(talks.querySelector(".talks-count").textContent).toBe("30+ talks delivered");
  expect(container.querySelector("#greeting .talks-count")).toBeNull();
  expect(talks.querySelectorAll(".talk-title")).toHaveLength(22);
  expect(talks.querySelector(".archive-label-closed").textContent).toBe("View all selected talks");
  expect(
    talks.querySelector('a[href="https://www.conf42.com/Python_2025_Parul_Gupta_ai_ml_prototyping"]'),
  ).not.toBeNull();
  expect(talks.querySelector(".talk-note").textContent).toBe("WomenTech Global Awards nomination");
});

it("previews a range of roles and groups each remaining engagement once by year", () => {
  const selected = {
    talks: ["talks-15", "talks-04", "talks-01"],
    community: ["community-neurips-2026", "community-27", "community-10"],
  };
  for (const [id, expectedPreview] of Object.entries(selected)) {
    const section = container.querySelector(`#${id}`);
    expect(
      [...section.querySelectorAll(".engagement-preview .engagement-row")]
        .map((entry) => entry.dataset.entryId),
    ).toEqual(expectedPreview);
    const allIds = [...section.querySelectorAll(".engagement-row")]
      .map((entry) => entry.dataset.entryId);
    expect(new Set(allIds).size).toBe(allIds.length);
    const years = [...section.querySelectorAll(".engagement-year-title")]
      .map((heading) => Number(heading.textContent));
    expect(years).toEqual([...years].sort((a, b) => b - a));
    expect(section.querySelector("details h4")).not.toBeNull();
  }
  expect(
    container.querySelector('#community-archive-2024 + ol .engagement-title').textContent,
  ).toBe("PyLadies Con 2024");
  expect(container.querySelector("#community .engagement-total").textContent)
    .toBe("40+ community engagements");
});

it("features media and award coverage while keeping all mention links in the grouped archive", () => {
  const section = container.querySelector("#mentions");
  expect(
    [...section.querySelectorAll(".engagement-preview .mention")]
      .map((entry) => entry.dataset.entryId),
  ).toEqual([
    "hackernoon-influential-women-ai-2025",
    "women-in-ai-awards-winners-2025",
    "dbta-data-summit-ai-fairness-2025",
  ]);
  expect([...section.querySelectorAll(".engagement-year-title")]
    .map((heading) => heading.textContent)).toEqual(["2025", "2024", "Speaker profiles"]);
  const profiles = section.querySelector("#mentions-archive-speaker-profiles").parentElement;
  expect(profiles.querySelectorAll(".mention")).toHaveLength(2);
  expect(profiles.querySelector("time")).toBeNull();
  expect(section.querySelectorAll(".mention-title a")).toHaveLength(8);
});

it("closes the mobile navigation after choosing a section", () => {
  const toggle = container.querySelector(".menu-toggle");
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  click(container.querySelector('.site-navigation a[href="#opensource"]'));
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(
    container
      .querySelector('.site-navigation a[href="#opensource"]')
      .getAttribute("aria-current"),
  ).toBe("location");
});

it("closes the menu with Escape and returns keyboard focus to its toggle", () => {
  const toggle = container.querySelector(".menu-toggle");
  click(toggle);
  act(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(toggle);
});

it("closes the menu when interacting outside the header", () => {
  const toggle = container.querySelector(".menu-toggle");
  click(toggle);
  act(() => {
    container
      .querySelector("main")
      .dispatchEvent(new Event("pointerdown", { bubbles: true }));
  });
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});

it("loads a video player only after it is requested and preserves social links", () => {
  expect(container.querySelectorAll("iframe")).toHaveLength(0);
  expect(container.querySelectorAll(".video-preview")).toHaveLength(3);
  click(container.querySelector(".video-preview"));
  expect(container.querySelectorAll("iframe")).toHaveLength(1);
  expect(container.querySelector("iframe").getAttribute("src")).toContain(
    "youtube-nocookie.com/embed/BdTv07T7hmg",
  );
  expect(
    container.querySelectorAll(
      '.social-post-link[href*="linkedin.com/feed/update/"]',
    ),
  ).toHaveLength(3);
  expect(
    container.querySelectorAll('.social-post-link[href*="instagram.com/p/"]'),
  ).toHaveLength(3);
});

it("shows dated project download snapshots with their sources", () => {
  const projects = container.querySelectorAll(".opensource-card");
  expect(
    projects[0].querySelector(".project-downloads strong").textContent,
  ).toMatch(/^[\d,]+$/);
  expect(
    projects[1].querySelector(".project-downloads strong").textContent,
  ).toMatch(/^[\d,]+$/);
  expect(projects[0].querySelector(".project-downloads a").href).toBe(
    "https://pypistats.org/packages/fairlearn",
  );
  expect(projects[1].querySelector(".project-downloads a").href).toBe(
    "https://pypistats.org/packages/fair-seldonian",
  );
  expect(projects[0].querySelector("time").getAttribute("datetime")).toMatch(
    /^\d{4}-\d{2}-\d{2}$/,
  );
  expect(projects[2].querySelector(".project-downloads")).toBeNull();
});

it("preserves the external-arrow exceptions for events, greeting roles, and footer profiles", () => {
  const links = container.querySelectorAll('a[target="_blank"]');
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    const withoutArrow = link.closest(
      ".engagement-list, .greeting-roles, .footer-links, .project-contribution",
    );
    expect(link.getAttribute("data-external-arrow")).toBe(
      withoutArrow ? "false" : "true",
    );
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  }
});
