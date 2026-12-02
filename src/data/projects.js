import { greeting } from "../portfolio";
import downloadStats from "./pypi-stats.json";

export const projects = [
  {
    id: "fairlearn",
    name: "Fairlearn",
    logo: "/images/project-fairlearn.png",
    role: "Maintainer",
    description: "Python tools for assessing and improving fairness in machine learning.",
    contribution: [
      { text: "Review contributions and make project decisions. Technical work includes " },
      { text: "fairness reduction constraints", href: "https://github.com/fairlearn/fairlearn/pull/364" },
      { text: " and " },
      { text: "grid-search improvements", href: "https://github.com/fairlearn/fairlearn/pull/383" },
      { text: "." },
    ],
    url: greeting.fairlearnUrl,
    repository: "https://github.com/fairlearn/fairlearn",
    linkLabel: "View on PyPI",
    stats: downloadStats.fairlearn,
  },
  {
    id: "fair-seldonian",
    name: "Fair-Seldonian",
    initials: "FS",
    role: "Creator",
    description: "Python library for machine learning with fairness and safety guarantees.",
    contribution: [
      { text: "Designed, developed, and published the " },
      { text: "library", href: "https://github.com/parulgupta1004/fair-seldonian#readme" },
      { text: "." },
    ],
    url: greeting.fairSeldonianUrl,
    repository: "https://github.com/parulgupta1004/fair-seldonian",
    linkLabel: "View on PyPI",
    stats: downloadStats["fair-seldonian"],
  },
  {
    id: "cpython",
    name: "CPython",
    logo: "/images/project-python.png",
    role: "Triager",
    description: "The reference implementation of the Python programming language.",
    contribution: [
      { text: "Serving on the " },
      { text: "CPython triage team", href: "https://discuss.python.org/t/parul-gupta-and-jason-fried-added-to-the-triage-team/67686" },
      { text: " since October 2024." },
    ],
    url: "https://discuss.python.org/t/parul-gupta-and-jason-fried-added-to-the-triage-team/67686",
    repository: "https://github.com/python/cpython",
    linkLabel: "Triage announcement",
    teamStats: {
      members: 37,
      asOf: "2026-12-02",
      source: "https://github.com/orgs/python/teams/python-triage",
    },
  },
];
