/* =============================================================================
 * Marketing & AI in APAC: how Claude is used for marketing work
 * Anthropic Economic Index (October 2026, compared with May). Data: CC-BY.
 * The May values keep their old key names (contentApr, usageIdxApr).
 *
 * Readable source, reconstructed from the deployed esbuild bundle.
 * Stack: React 18.3.1 + ReactDOM + Recharts, all vendored (no CDN at runtime).
 * No JSX: uses an h() alias for React.createElement (same convention as the
 * EU dashboard) so both dashboards are maintained the same way.
 * ========================================================================== */
(function () {
  "use strict";

  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var Recharts = window.Recharts;
  var h = React.createElement;

  /* --- Small viewport hook: drives the mobile scatter -> dot-plot swap ------ */
  function useIsNarrow(maxWidth) {
    var mq = "(max-width: " + (maxWidth || 640) + "px)";
    var get = function () {
      return (
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia(mq).matches
      );
    };
    var pair = React.useState(get());
    var narrow = pair[0],
      setNarrow = pair[1];
    React.useEffect(
      function () {
        if (!window.matchMedia) return;
        var m = window.matchMedia(mq);
        var on = function () {
          setNarrow(m.matches);
        };
        on();
        if (m.addEventListener) m.addEventListener("change", on);
        else m.addListener(on);
        return function () {
          if (m.removeEventListener) m.removeEventListener("change", on);
          else m.removeListener(on);
        };
      },
      [mq],
    );
    return narrow;
  }

  var DATA = {
 "countries": [
  {
   "id": "GLOBAL",
   "name": "Global",
   "usageIdx": 1.0,
   "usageIdxApr": 1.0,
   "usagePct": 100.0,
   "contentMay": 22.41,
   "contentApr": 23.37,
   "salesOps": 1.3,
   "mktgArtifact": 1.91,
   "emailArtifact": 5.65,
   "work": 47.25,
   "coursework": 15.87,
   "automation": 50.84,
   "promoWriting": 3.15,
   "mktgOccSum": 1.92,
   "prev": {
    "usagePct": 100.0,
    "mktgArtifact": 2.7,
    "emailArtifact": 4.73,
    "work": 45.0,
    "coursework": 15.42,
    "automation": 48.77,
    "promoWriting": 4.28,
    "mktgOccSum": 2.5,
    "salesOps": 1.15
   }
  },
  {
   "id": "AUS",
   "name": "Australia",
   "usageIdx": 5.64,
   "usageIdxApr": 6.48,
   "usagePct": 2.39,
   "contentMay": 21.25,
   "contentApr": 24.07,
   "salesOps": 1.3,
   "mktgArtifact": 1.81,
   "emailArtifact": 7.47,
   "work": 43.96,
   "coursework": 18.15,
   "automation": 49.06,
   "promoWriting": 3.31,
   "mktgOccSum": 1.75,
   "prev": {
    "usagePct": 2.78,
    "mktgArtifact": 2.63,
    "emailArtifact": 6.25,
    "work": 44.32,
    "coursework": 19.17,
    "automation": 45.91,
    "promoWriting": 4.52,
    "mktgOccSum": 2.43,
    "salesOps": 1.17
   }
  },
  {
   "id": "NZL",
   "name": "New Zealand",
   "usageIdx": 4.29,
   "usageIdxApr": 4.86,
   "usagePct": 0.36,
   "contentMay": 21.49,
   "contentApr": 23.9,
   "salesOps": 1.05,
   "mktgArtifact": 1.87,
   "emailArtifact": 6.89,
   "work": 40.63,
   "coursework": 21.09,
   "automation": 47.48,
   "promoWriting": 3.0,
   "mktgOccSum": 1.61,
   "prev": {
    "usagePct": 0.41,
    "mktgArtifact": 2.53,
    "emailArtifact": 6.03,
    "work": 44.59,
    "coursework": 18.54,
    "automation": 46.43,
    "promoWriting": 4.47,
    "mktgOccSum": 2.39,
    "salesOps": 1.04
   }
  },
  {
   "id": "JPN",
   "name": "Japan",
   "usageIdx": 1.76,
   "usageIdxApr": 1.93,
   "usagePct": 3.1,
   "contentMay": 20.75,
   "contentApr": 22.48,
   "salesOps": 0.8,
   "mktgArtifact": 1.67,
   "emailArtifact": 6.13,
   "work": 49.4,
   "coursework": 6.35,
   "automation": 48.76,
   "promoWriting": 3.35,
   "mktgOccSum": 1.69,
   "prev": {
    "usagePct": 3.45,
    "mktgArtifact": 2.73,
    "emailArtifact": 4.49,
    "work": 47.91,
    "coursework": 5.59,
    "automation": 47.61,
    "promoWriting": 5.16,
    "mktgOccSum": 2.32,
    "salesOps": 0.73
   }
  },
  {
   "id": "KOR",
   "name": "South Korea",
   "usageIdx": 4.06,
   "usageIdxApr": 3.77,
   "usagePct": 3.57,
   "contentMay": 25.75,
   "contentApr": 27.65,
   "salesOps": 0.36,
   "mktgArtifact": 1.18,
   "emailArtifact": 3.71,
   "work": 50.46,
   "coursework": 14.65,
   "automation": 44.33,
   "promoWriting": 2.83,
   "mktgOccSum": 1.66,
   "prev": {
    "usagePct": 3.36,
    "mktgArtifact": 1.81,
    "emailArtifact": 3.08,
    "work": 49.01,
    "coursework": 13.7,
    "automation": 44.03,
    "promoWriting": 3.6,
    "mktgOccSum": 2.11,
    "salesOps": 0.27
   }
  },
  {
   "id": "TWN",
   "name": "Taiwan",
   "usageIdx": 1.84,
   "usageIdxApr": 2.17,
   "usagePct": 0.72,
   "contentMay": 19.13,
   "contentApr": 19.93,
   "salesOps": 0.44,
   "mktgArtifact": 1.25,
   "emailArtifact": 3.46,
   "work": 47.24,
   "coursework": 14.3,
   "automation": 48.64,
   "promoWriting": 2.01,
   "mktgOccSum": 1.44,
   "prev": {
    "usagePct": 0.85,
    "mktgArtifact": 1.95,
    "emailArtifact": 2.63,
    "work": 48.06,
    "coursework": 11.77,
    "automation": 50.02,
    "promoWriting": 3.03,
    "mktgOccSum": 1.95,
    "salesOps": 0.5
   }
  },
  {
   "id": "SGP",
   "name": "Singapore",
   "usageIdx": 5.85,
   "usageIdxApr": 6.06,
   "usagePct": 0.64,
   "contentMay": 19.74,
   "contentApr": 21.01,
   "salesOps": 1.17,
   "mktgArtifact": 1.31,
   "emailArtifact": 6.68,
   "work": 43.04,
   "coursework": 15.58,
   "automation": 48.46,
   "promoWriting": 2.08,
   "mktgOccSum": 1.72,
   "prev": {
    "usagePct": 0.67,
    "mktgArtifact": 2.09,
    "emailArtifact": 5.56,
    "work": 48.54,
    "coursework": 9.82,
    "automation": 46.63,
    "promoWriting": 3.55,
    "mktgOccSum": 2.26,
    "salesOps": 1.22
   }
  },
  {
   "id": "MYS",
   "name": "Malaysia",
   "usageIdx": 0.89,
   "usageIdxApr": 0.87,
   "usagePct": 0.54,
   "contentMay": 25.17,
   "contentApr": 24.86,
   "salesOps": 0.96,
   "mktgArtifact": 2.18,
   "emailArtifact": 5.64,
   "work": 51.94,
   "coursework": 18.73,
   "automation": 48.61,
   "promoWriting": 3.19,
   "mktgOccSum": 1.98,
   "prev": {
    "usagePct": 0.53,
    "mktgArtifact": 3.28,
    "emailArtifact": 4.47,
    "work": 48.26,
    "coursework": 19.02,
    "automation": 47.46,
    "promoWriting": 4.57,
    "mktgOccSum": 3.14,
    "salesOps": 0.89
   }
  },
  {
   "id": "THA",
   "name": "Thailand",
   "usageIdx": 0.68,
   "usageIdxApr": 0.75,
   "usagePct": 0.83,
   "contentMay": 20.8,
   "contentApr": 20.78,
   "salesOps": 0.97,
   "mktgArtifact": 1.67,
   "emailArtifact": 3.72,
   "work": 53.29,
   "coursework": 14.54,
   "automation": 53.21,
   "promoWriting": 2.4,
   "mktgOccSum": 2.08,
   "prev": {
    "usagePct": 0.92,
    "mktgArtifact": 2.68,
    "emailArtifact": 3.02,
    "work": 55.5,
    "coursework": 8.81,
    "automation": 52.83,
    "promoWriting": 4.03,
    "mktgOccSum": 2.85,
    "salesOps": 0.83
   }
  },
  {
   "id": "VNM",
   "name": "Vietnam",
   "usageIdx": 0.76,
   "usageIdxApr": 0.53,
   "usagePct": 1.25,
   "contentMay": 25.24,
   "contentApr": 25.65,
   "salesOps": 0.73,
   "mktgArtifact": 1.91,
   "emailArtifact": 2.82,
   "work": 58.8,
   "coursework": 19.55,
   "automation": 53.57,
   "promoWriting": 3.08,
   "mktgOccSum": 2.18,
   "prev": {
    "usagePct": 0.89,
    "mktgArtifact": 3.12,
    "emailArtifact": 2.5,
    "work": 55.31,
    "coursework": 19.42,
    "automation": 51.61,
    "promoWriting": 4.99,
    "mktgOccSum": 2.77,
    "salesOps": 0.71
   }
  },
  {
   "id": "IDN",
   "name": "Indonesia",
   "usageIdx": 0.62,
   "usageIdxApr": 0.45,
   "usagePct": 2.91,
   "contentMay": 32.57,
   "contentApr": 33.4,
   "salesOps": 0.35,
   "mktgArtifact": 1.43,
   "emailArtifact": 1.88,
   "work": 32.31,
   "coursework": 50.99,
   "automation": 48.12,
   "promoWriting": 1.88,
   "mktgOccSum": 1.84,
   "prev": {
    "usagePct": 2.11,
    "mktgArtifact": 2.32,
    "emailArtifact": 1.81,
    "work": 31.99,
    "coursework": 44.67,
    "automation": 47.82,
    "promoWriting": 3.13,
    "mktgOccSum": 2.39,
    "salesOps": 0.39
   }
  },
  {
   "id": "PHL",
   "name": "Philippines",
   "usageIdx": 0.51,
   "usageIdxApr": 0.42,
   "usagePct": 0.95,
   "contentMay": 29.11,
   "contentApr": 30.15,
   "salesOps": 1.0,
   "mktgArtifact": 2.9,
   "emailArtifact": 6.96,
   "work": 45.84,
   "coursework": 29.5,
   "automation": 50.68,
   "promoWriting": 4.45,
   "mktgOccSum": 2.32,
   "prev": {
    "usagePct": 0.79,
    "mktgArtifact": 4.64,
    "emailArtifact": 6.64,
    "work": 48.65,
    "coursework": 22.22,
    "automation": 49.83,
    "promoWriting": 6.8,
    "mktgOccSum": 3.11,
    "salesOps": 1.17
   }
  },
  {
   "id": "IND",
   "name": "India",
   "usageIdx": 0.27,
   "usageIdxApr": 0.3,
   "usagePct": 6.41,
   "contentMay": 25.75,
   "contentApr": 23.04,
   "salesOps": 1.16,
   "mktgArtifact": 2.49,
   "emailArtifact": 3.95,
   "work": 48.63,
   "coursework": 20.97,
   "automation": 53.16,
   "promoWriting": 3.74,
   "mktgOccSum": 2.27,
   "prev": {
    "usagePct": 7.2,
    "mktgArtifact": 3.16,
    "emailArtifact": 3.29,
    "work": 46.85,
    "coursework": 19.2,
    "automation": 52.26,
    "promoWriting": 4.76,
    "mktgOccSum": 2.87,
    "salesOps": 1.04
   }
  },
  {
   "id": "PAK",
   "name": "Pakistan",
   "usageIdx": 0.34,
   "usageIdxApr": 0.3,
   "usagePct": 1.2,
   "contentMay": 31.47,
   "contentApr": 30.6,
   "salesOps": 1.99,
   "mktgArtifact": 4.57,
   "emailArtifact": 4.69,
   "work": 51.62,
   "coursework": 23.19,
   "automation": 51.44,
   "promoWriting": 6.92,
   "mktgOccSum": 2.8,
   "prev": {
    "usagePct": 1.1,
    "mktgArtifact": 5.23,
    "emailArtifact": 3.98,
    "work": 44.39,
    "coursework": 27.06,
    "automation": 51.51,
    "promoWriting": 8.07,
    "mktgOccSum": 3.52,
    "salesOps": 1.54
   }
  },
  {
   "id": "BGD",
   "name": "Bangladesh",
   "usageIdx": 0.15,
   "usageIdxApr": 0.12,
   "usagePct": 0.4,
   "contentMay": 28.04,
   "contentApr": 26.17,
   "salesOps": 0.93,
   "mktgArtifact": 3.29,
   "emailArtifact": 3.0,
   "work": 46.42,
   "coursework": 22.6,
   "automation": 53.63,
   "promoWriting": 4.58,
   "mktgOccSum": 2.43,
   "prev": {
    "usagePct": 0.33,
    "mktgArtifact": 4.37,
    "emailArtifact": 2.67,
    "work": 40.02,
    "coursework": 25.55,
    "automation": 51.71,
    "promoWriting": 6.06,
    "mktgOccSum": 2.91,
    "salesOps": 0.89
   }
  },
  {
   "id": "LKA",
   "name": "Sri Lanka",
   "usageIdx": 0.55,
   "usageIdxApr": 0.54,
   "usagePct": 0.19,
   "contentMay": 29.17,
   "contentApr": 25.41,
   "salesOps": 0.6,
   "mktgArtifact": 2.83,
   "emailArtifact": 4.02,
   "work": 45.39,
   "coursework": 30.65,
   "automation": 52.5,
   "promoWriting": 3.42,
   "mktgOccSum": 2.54,
   "prev": {
    "usagePct": 0.19,
    "mktgArtifact": 2.9,
    "emailArtifact": 3.18,
    "work": 41.22,
    "coursework": 34.44,
    "automation": 52.62,
    "promoWriting": 4.01,
    "mktgOccSum": 2.2,
    "salesOps": 0.55
   }
  },
  {
   "id": "KHM",
   "name": "Cambodia",
   "usageIdx": 0.18,
   "usageIdxApr": 0.21,
   "usagePct": 0.05,
   "contentMay": 22.41,
   "contentApr": 21.0,
   "salesOps": null,
   "mktgArtifact": 1.72,
   "emailArtifact": 4.02,
   "work": 55.75,
   "coursework": 14.94,
   "automation": 54.71,
   "promoWriting": 2.3,
   "mktgOccSum": null,
   "prev": {
    "usagePct": 0.06,
    "mktgArtifact": 2.74,
    "emailArtifact": 3.2,
    "work": 48.86,
    "coursework": 17.81,
    "automation": 52.83,
    "promoWriting": 4.11,
    "mktgOccSum": 1.82,
    "salesOps": null
   }
  },
  {
   "id": "NPL",
   "name": "Nepal",
   "usageIdx": 0.23,
   "usageIdxApr": 0.37,
   "usagePct": 0.11,
   "contentMay": 27.76,
   "contentApr": 25.26,
   "salesOps": 0.54,
   "mktgArtifact": 3.23,
   "emailArtifact": 2.96,
   "work": 43.4,
   "coursework": 20.75,
   "automation": 50.96,
   "promoWriting": 4.31,
   "mktgOccSum": 1.35,
   "prev": {
    "usagePct": 0.18,
    "mktgArtifact": 2.69,
    "emailArtifact": 1.94,
    "work": 37.97,
    "coursework": 29.9,
    "automation": 51.23,
    "promoWriting": 3.89,
    "mktgOccSum": 2.4,
    "salesOps": 0.3
   }
  },
  {
   "id": "MNG",
   "name": "Mongolia",
   "usageIdx": 1.12,
   "usageIdxApr": 1.29,
   "usagePct": 0.06,
   "contentMay": 22.6,
   "contentApr": 24.15,
   "salesOps": null,
   "mktgArtifact": 0.96,
   "emailArtifact": 1.92,
   "work": 48.08,
   "coursework": 25.48,
   "automation": 53.2,
   "promoWriting": 1.44,
   "mktgOccSum": null,
   "prev": {
    "usagePct": 0.07,
    "mktgArtifact": 1.51,
    "emailArtifact": 1.89,
    "work": 40.38,
    "coursework": 29.81,
    "automation": 56.75,
    "promoWriting": 1.89,
    "mktgOccSum": 0.75,
    "salesOps": null
   }
  }
 ],
 "occupations": [
  {
   "name": "Search / SEM",
   "full": "Search Marketing Strategists",
   "pct": 0.33,
   "automation": 57.91,
   "autonomy": 3.49,
   "humanHrs": 13.05,
   "aiMin": 29.13,
   "directive": 39.7,
   "iteration": 35.54,
   "feedback": 15.65,
   "learning": 4.33,
   "validation": 0.35,
   "prev": {
    "name": "Search / SEM",
    "full": "Search Marketing Strategists",
    "pct": 0.37,
    "automation": 54.67,
    "autonomy": 3.01,
    "humanHrs": 9.99,
    "aiMin": 39.93,
    "directive": 34.91,
    "iteration": 37.89,
    "feedback": 16.22,
    "learning": 3.85,
    "validation": 0.65
   }
  },
  {
   "name": "Market research and marketing specialists",
   "full": "Market Research Analysts & Marketing Specialists",
   "pct": 0.16,
   "automation": 53.64,
   "autonomy": 3.3,
   "humanHrs": 7.98,
   "aiMin": 29.1,
   "directive": 46.13,
   "iteration": 30.99,
   "feedback": 7.03,
   "learning": 13.15,
   "validation": 1.62,
   "prev": {
    "name": "Market research and marketing specialists",
    "full": "Market Research Analysts & Marketing Specialists",
    "pct": 0.22,
    "automation": 45.58,
    "autonomy": 3.01,
    "humanHrs": 9.55,
    "aiMin": 40.89,
    "directive": 38.08,
    "iteration": 37.1,
    "feedback": 6.88,
    "learning": 13.39,
    "validation": 3.19
   }
  },
  {
   "name": "PR Specialists",
   "full": "Public Relations Specialists",
   "pct": 0.32,
   "automation": 37.84,
   "autonomy": 3.09,
   "humanHrs": 4.09,
   "aiMin": 31.39,
   "directive": 31.67,
   "iteration": 56.35,
   "feedback": 5.9,
   "learning": 4.17,
   "validation": 1.18,
   "prev": {
    "name": "PR Specialists",
    "full": "Public Relations Specialists",
    "pct": 0.34,
    "automation": 38.78,
    "autonomy": 2.86,
    "humanHrs": 5.41,
    "aiMin": 41.8,
    "directive": 31.04,
    "iteration": 55.12,
    "feedback": 7.35,
    "learning": 3.99,
    "validation": 1.49
   }
  },
  {
   "name": "Marketing Managers",
   "full": "Marketing Managers",
   "pct": 0.36,
   "automation": 40.23,
   "autonomy": 3.16,
   "humanHrs": 6.68,
   "aiMin": 37.17,
   "directive": 32.11,
   "iteration": 42.75,
   "feedback": 7.61,
   "learning": 15.13,
   "validation": 1.2,
   "prev": {
    "name": "Marketing Managers",
    "full": "Marketing Managers",
    "pct": 0.55,
    "automation": 38.34,
    "autonomy": 2.94,
    "humanHrs": 9.5,
    "aiMin": 58.5,
    "directive": 27.72,
    "iteration": 48.26,
    "feedback": 10.17,
    "learning": 10.56,
    "validation": 2.17
   }
  },
  {
   "name": "PR Managers",
   "full": "Public Relations Managers",
   "pct": 0.11,
   "automation": 33.21,
   "autonomy": 3.42,
   "humanHrs": 6.97,
   "aiMin": 33.51,
   "directive": 28.68,
   "iteration": 63.79,
   "feedback": 4.41,
   "learning": 1.84,
   "validation": 0.74,
   "prev": {
    "name": "PR Managers",
    "full": "Public Relations Managers",
    "pct": 0.18,
    "automation": 32.22,
    "autonomy": 3.05,
    "humanHrs": 8.91,
    "aiMin": 54.42,
    "directive": 24.73,
    "iteration": 64.09,
    "feedback": 7.37,
    "learning": 2.02,
    "validation": 1.07
   }
  },
  {
   "name": "Ad Sales",
   "full": "Advertising Sales Agents",
   "pct": 0.08,
   "automation": 37.13,
   "autonomy": 3.05,
   "humanHrs": 4.64,
   "aiMin": 39.38,
   "directive": 28.73,
   "iteration": 58.55,
   "feedback": 8.0,
   "learning": 2.91,
   "validation": 0.73,
   "prev": {
    "name": "Ad Sales",
    "full": "Advertising Sales Agents",
    "pct": 0.13,
    "automation": 31.6,
    "autonomy": 2.73,
    "humanHrs": 6.18,
    "aiMin": 56.8,
    "directive": 23.46,
    "iteration": 64.61,
    "feedback": 7.95,
    "learning": 2.39,
    "validation": 0.99
   }
  },
  {
   "name": "Advertising & Promotions",
   "full": "Advertising & Promotions Managers",
   "pct": 0.56,
   "automation": 39.15,
   "autonomy": 3.17,
   "humanHrs": 5.43,
   "aiMin": 35.87,
   "directive": 30.39,
   "iteration": 57.73,
   "feedback": 8.63,
   "learning": 2.02,
   "validation": 0.88,
   "prev": {
    "name": "Advertising & Promotions",
    "full": "Advertising & Promotions Managers",
    "pct": 0.71,
    "automation": 32.48,
    "autonomy": 2.85,
    "humanHrs": 6.93,
    "aiMin": 50.2,
    "directive": 25.45,
    "iteration": 65.13,
    "feedback": 6.87,
    "learning": 1.24,
    "validation": 0.83
   }
  },
  {
   "name": "Graphic Designers",
   "full": "Graphic Designers",
   "pct": 0.93,
   "automation": 33.3,
   "autonomy": 2.95,
   "humanHrs": 4.01,
   "aiMin": 29.38,
   "directive": 29.16,
   "iteration": 63.15,
   "feedback": 3.94,
   "learning": 2.01,
   "validation": 1.15,
   "prev": {
    "name": "Graphic Designers",
    "full": "Graphic Designers",
    "pct": 1.11,
    "automation": 29.53,
    "autonomy": 2.6,
    "humanHrs": 3.73,
    "aiMin": 37.0,
    "directive": 25.96,
    "iteration": 66.33,
    "feedback": 3.38,
    "learning": 1.95,
    "validation": 1.76
   }
  },
  {
   "name": "Writers & Authors",
   "full": "Writers & Authors",
   "pct": 1.72,
   "automation": 31.41,
   "autonomy": 2.92,
   "humanHrs": 4.87,
   "aiMin": 36.44,
   "directive": 28.68,
   "iteration": 65.06,
   "feedback": 2.56,
   "learning": 1.16,
   "validation": 2.04,
   "prev": {
    "name": "Writers & Authors",
    "full": "Writers & Authors",
    "pct": 2.26,
    "automation": 28.35,
    "autonomy": 2.62,
    "humanHrs": 5.24,
    "aiMin": 46.82,
    "directive": 25.76,
    "iteration": 67.84,
    "feedback": 2.43,
    "learning": 1.02,
    "validation": 2.39
   }
  }
 ],
 "topics": [
  {
   "name": "Post copywriting",
   "may": 1.26,
   "apr": 1.56
  },
  {
   "name": "Marketing copy",
   "may": 0.85,
   "apr": 1.28
  },
  {
   "name": "SEO copywriting",
   "may": 0.35,
   "apr": 0.45
  },
  {
   "name": "Market research reports",
   "may": 0.35,
   "apr": 0.42
  },
  {
   "name": "Social media graphics",
   "may": 0.36,
   "apr": 0.23
  },
  {
   "name": "Go-to-market",
   "may": 0.14,
   "apr": 0.19
  },
  {
   "name": "Marketing technology",
   "may": 0.21,
   "apr": 0.17
  },
  {
   "name": "Marketing intelligence",
   "may": 0.11,
   "apr": 0.15
  },
  {
   "name": "Lead list building",
   "may": 0.19,
   "apr": 0.16
  },
  {
   "name": "Campaign briefs",
   "may": 0.1,
   "apr": 0.14
  },
  {
   "name": "SEO strategy",
   "may": 0.06,
   "apr": 0.07
  },
  {
   "name": "Social media analytics",
   "may": 0.06,
   "apr": 0.07
  },
  {
   "name": "Ad campaign optimization",
   "may": 0.08,
   "apr": 0.05
  },
  {
   "name": "Real estate marketing",
   "may": 0.07,
   "apr": 0.08
  },
  {
   "name": "Event promotion",
   "may": 0.05,
   "apr": 0.05
  },
  {
   "name": "Lead qualification",
   "may": 0.07,
   "apr": 0.07
  }
 ],
 "auStates": [
  {
   "id": "AU-NSW",
   "name": "New South Wales",
   "usage": 37.06,
   "content": 21.32,
   "promo": 3.25,
   "prev": {
    "usage": 35.89,
    "content": 23.92,
    "promo": 4.38
   }
  },
  {
   "id": "AU-VIC",
   "name": "Victoria",
   "usage": 29.87,
   "content": 21.61,
   "promo": 3.27,
   "prev": {
    "usage": 32.3,
    "content": 23.91,
    "promo": 4.23
   }
  },
  {
   "id": "AU-QLD",
   "name": "Queensland",
   "usage": 18.04,
   "content": 20.69,
   "promo": 3.87,
   "prev": {
    "usage": 16.58,
    "content": 24.99,
    "promo": 5.72
   }
  },
  {
   "id": "AU-WA",
   "name": "Western Australia",
   "usage": 8.56,
   "content": 19.69,
   "promo": 2.81,
   "prev": {
    "usage": 8.76,
    "content": 23.7,
    "promo": 4.76
   }
  },
  {
   "id": "AU-SA",
   "name": "South Australia",
   "usage": 4.41,
   "content": 22.95,
   "promo": 3.55,
   "prev": {
    "usage": 4.56,
    "content": 24.74,
    "promo": 4.16
   }
  },
  {
   "id": "AU-ACT",
   "name": "ACT",
   "usage": 1.29,
   "content": 23.36,
   "promo": 1.87,
   "prev": {
    "usage": 1.31,
    "content": 21.01,
    "promo": 2.17
   }
  },
  {
   "id": "AU-TAS",
   "name": "Tasmania",
   "usage": 0.59,
   "content": 22.45,
   "promo": 4.08,
   "prev": {
    "usage": 0.52,
    "content": 21.82,
    "promo": null
   }
  }
 ]
};
  var CHANGES = {
 "eyebrow": "What changed · May → Oct 2026",
 "title": "Marketing is a shrinking slice of Claude use",
 "intro": "Every month from May to October 2026, as shares of Claude use.",
 "months": [
  "2026-05-01",
  "2026-06-01",
  "2026-07-01",
  "2026-08-01",
  "2026-09-01",
  "2026-10-01"
 ],
 "note": "Eight of the nine marketing roles handed over more work in October than in May, and their simple average went from 37% to 40%. All Claude use moved the same way, from 49% to 51%, so read it as a general shift, not a marketing one. All figures are shares of sampled conversations, not counts. In October Anthropic began sampling chat and Cowork together, so a jump that only shows in October may partly reflect that. It also re-issued April and May with its new method, so May figures here differ slightly from the previous version of this dashboard.",
 "items": [
  {
   "k": "Marketing content as the output",
   "from": 2.7,
   "to": 1.91,
   "unit": "%",
   "dp": 2,
   "sentence": "Share of conversations worldwide whose main output is marketing or social content: down every month, and lower in 17 of 18 APAC markets. The share of requests for social posts and marketing copy fell by about a quarter.",
   "lines": [
    {
     "name": "Global",
     "values": [
      2.7,
      2.53,
      2.44,
      2.25,
      2.13,
      1.91
     ],
     "color": "#38e8ff"
    },
    {
     "name": "APAC median",
     "values": [
      2.71,
      2.51,
      2.45,
      2.12,
      2.07,
      1.84
     ],
     "color": "#c15bff"
    }
   ]
  },
  {
   "k": "Images and graphics as the output",
   "from": 0.88,
   "to": 2.06,
   "unit": "%",
   "dp": 2,
   "sentence": "Share of conversations worldwide that produce an image or graphic. Up every month. The biggest jump came in October, when the sampling changed. This covers all Claude use, not only marketing.",
   "lines": [
    {
     "name": "Global",
     "values": [
      0.88,
      0.97,
      1.2,
      1.29,
      1.52,
      2.06
     ],
     "color": "#38e8ff"
    }
   ]
  },
  {
   "k": "Marketing roles' slice",
   "from": 5.87,
   "to": 4.57,
   "unit": "%",
   "dp": 2,
   "sentence": "Conversations matched to nine marketing roles, as a share of all of them worldwide. Down every month.",
   "lines": [
    {
     "name": "9 marketing roles",
     "values": [
      5.87,
      5.56,
      5.41,
      5.1,
      4.95,
      4.57
     ],
     "color": "#38e8ff"
    }
   ]
  },
  {
   "k": "APAC's adoption leader",
   "from": 6.06,
   "to": 5.85,
   "unit": "×",
   "dp": 2,
   "sentence": "Singapore is just ahead of Australia (6.48× → 5.64×). The lead changed hands during the period, and both are lower than in May.",
   "lines": [
    {
     "name": "Singapore",
     "values": [
      6.06,
      5.97,
      6.22,
      6.34,
      5.85,
      5.85
     ],
     "color": "#38e8ff"
    },
    {
     "name": "Australia",
     "values": [
      6.48,
      6.12,
      5.9,
      6.45,
      5.67,
      5.64
     ],
     "color": "#f5b545"
    }
   ]
  }
 ]
};

  /* --- Palette (semantic colour tokens) ------------------------------------ */
  var C = {
    /* dark theme matched to stephanewith.com */
    paper: "#05060a",
    panel: "#0d1018",
    ink: "#f4f6ff",
    onInk: "#05060a",
    tip: "#161a26",
    muted: "#9aa2bf",
    line: "rgba(255,255,255,0.10)",
    faint: "#151925",
    ultra: "#38e8ff",
    violet: "#c15bff",
    magenta: "#ff6fa8",
    amber: "#f5b545",
    teal: "#3ee0b0",
    ultraSoft: "rgba(56,232,255,0.12)",
    violetSoft: "rgba(193,91,255,0.14)",
    magentaSoft: "rgba(255,111,168,0.13)",
    ambSoft: "rgba(245,181,69,0.13)",
    tealSoft: "rgba(62,224,176,0.12)",
  };

  /* --- Cluster classification ---------------------------------------------- */
  var clusterOf = function (d) {
    return d.usageIdx >= 1.5
      ? "Established"
      : d.usageIdx >= 0.5
        ? "Rising"
        : "Emerging";
  };
  var CLUSTER_COLOR = {
    Established: C.ultra,
    Rising: C.amber,
    Emerging: C.violet,
  };
  var CLUSTER_SOFT = {
    Established: C.ultraSoft,
    Rising: C.ambSoft,
    Emerging: C.violetSoft,
  };

  /* --- star(): builds SVG star/burst points (used by the flag drawings) ---- */
  var star = function (cx, cy, outer, inner, points, rot) {
    if (rot == null) rot = -Math.PI / 2;
    var pts = [];
    for (var i = 0; i < points * 2; i++) {
      var r = i % 2 === 0 ? outer : inner;
      var a = rot + (Math.PI * i) / points;
      pts.push(
        (cx + r * Math.cos(a)).toFixed(2) +
          "," +
          (cy + r * Math.sin(a)).toFixed(2),
      );
    }
    return pts.join(" ");
  };

  /* --- Flag colour tokens -------------------------------------------------- */
  var FC = {
    red: "#D80027",
    blue: "#0052B4",
    white: "#F0F0F0",
    yellow: "#FFDA44",
    green: "#6DA544",
    dgreen: "#496E2D",
    orange: "#FF9811",
    maroon: "#A2001D",
    ink: "#333333",
  };

  /* --- UnionJack: shared canton used by AUS & NZL flags ------------------- */
  var UnionJack = function () {
    return h(
      "g",
      null,
      h("rect", { width: "20", height: "20", fill: FC.blue }),
      h("path", {
        d: "M0,0 L20,20 M20,0 L0,20",
        stroke: FC.white,
        strokeWidth: "5",
      }),
      h("path", {
        d: "M0,0 L20,20 M20,0 L0,20",
        stroke: FC.red,
        strokeWidth: "2",
      }),
      h("path", {
        d: "M10,0 V20 M0,10 H20",
        stroke: FC.white,
        strokeWidth: "6",
      }),
      h("path", { d: "M10,0 V20 M0,10 H20", stroke: FC.red, strokeWidth: "3" }),
    );
  };

  /* --- FLAGS: hand-drawn 40x40 SVG flag for each market ------------------- */
  var FLAGS = {
    AUS: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.blue,
      }),
      h(UnionJack, null),
      h("polygon", {
        points: star(10, 30, 4, 1.7, 7),
        fill: FC.white,
      }),
      h("polygon", {
        points: star(28, 7.5, 2.4, 1, 7),
        fill: FC.white,
      }),
      h("polygon", {
        points: star(34.5, 15, 2.4, 1, 7),
        fill: FC.white,
      }),
      h("polygon", {
        points: star(25.5, 17, 1.5, 0.7, 5),
        fill: FC.white,
      }),
      h("polygon", {
        points: star(30, 24, 2.4, 1, 7),
        fill: FC.white,
      }),
      h("polygon", {
        points: star(33, 31, 2.4, 1, 7),
        fill: FC.white,
      }),
    ),
    NZL: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.blue,
      }),
      h(UnionJack, null),
      [
        [29, 8],
        [25, 16],
        [34, 17],
        [29.5, 27],
      ].map(([n, r], o) =>
        h("polygon", {
          key: o,
          points: star(n, r, 2.7, 1.1, 5),
          fill: FC.red,
          stroke: FC.white,
          strokeWidth: "0.9",
        }),
      ),
    ),
    JPN: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.white,
      }),
      h("circle", {
        cx: "20",
        cy: "20",
        r: "8.5",
        fill: FC.red,
      }),
    ),
    KOR: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.white,
      }),
      h(
        "g",
        { transform: "rotate(-30 20 20)" },
        h("path", {
          d: "M13,20 a7,7 0 0 1 14,0 z",
          fill: FC.red,
        }),
        h("path", {
          d: "M13,20 a7,7 0 0 0 14,0 z",
          fill: FC.blue,
        }),
        h("circle", {
          cx: "16.5",
          cy: "20",
          r: "3.5",
          fill: FC.red,
        }),
        h("circle", {
          cx: "23.5",
          cy: "20",
          r: "3.5",
          fill: FC.blue,
        }),
      ),
      h(
        "g",
        { fill: FC.ink },
        [
          [8, 8, -45],
          [32, 8, 45],
          [8, 32, 45],
          [32, 32, -45],
        ].map(([n, r, o], d) =>
          h(
            "g",
            { key: d, transform: `translate(${n} ${r}) rotate(${o})` },
            h("rect", {
              x: "-3.6",
              y: "-3.4",
              width: "7.2",
              height: "1.5",
            }),
            h("rect", {
              x: "-3.6",
              y: "-0.75",
              width: "7.2",
              height: "1.5",
            }),
            h("rect", {
              x: "-3.6",
              y: "1.9",
              width: "7.2",
              height: "1.5",
            }),
          ),
        ),
      ),
    ),
    TWN: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.red,
      }),
      h("rect", {
        width: "20",
        height: "20",
        fill: FC.blue,
      }),
      h("polygon", {
        points: star(10, 10, 7, 5, 12),
        fill: FC.white,
      }),
      h("circle", {
        cx: "10",
        cy: "10",
        r: "3.8",
        fill: FC.white,
      }),
      h("circle", {
        cx: "10",
        cy: "10",
        r: "3",
        fill: FC.blue,
      }),
      h("circle", {
        cx: "10",
        cy: "10",
        r: "2.3",
        fill: FC.white,
      }),
    ),
    SGP: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.white,
      }),
      h("rect", {
        width: "40",
        height: "20",
        fill: FC.red,
      }),
      h("circle", {
        cx: "12.5",
        cy: "10",
        r: "6",
        fill: FC.white,
      }),
      h("circle", {
        cx: "15",
        cy: "10",
        r: "5",
        fill: FC.red,
      }),
      [
        [21.5, 6],
        [25.6, 9.1],
        [24, 14.1],
        [19, 14.1],
        [17.4, 9.1],
      ].map(([n, r], o) =>
        h("polygon", {
          key: o,
          points: star(n, r, 1.4, 0.6, 5),
          fill: FC.white,
        }),
      ),
    ),
    MYS: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.white,
      }),
      [0, 2, 4, 6, 8, 10, 12].map((n) =>
        h("rect", {
          key: n,
          y: n * 2.857,
          width: "40",
          height: "2.857",
          fill: FC.red,
        }),
      ),
      h("rect", {
        width: "22",
        height: "22.9",
        fill: FC.blue,
      }),
      h("circle", {
        cx: "9.5",
        cy: "11.4",
        r: "6",
        fill: FC.yellow,
      }),
      h("circle", {
        cx: "11.8",
        cy: "11.4",
        r: "5",
        fill: FC.blue,
      }),
      h("polygon", {
        points: star(16.2, 11.4, 4.4, 1.8, 9),
        fill: FC.yellow,
      }),
    ),
    THA: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.red,
      }),
      h("rect", {
        y: "6.7",
        width: "40",
        height: "26.6",
        fill: FC.white,
      }),
      h("rect", {
        y: "13.3",
        width: "40",
        height: "13.4",
        fill: FC.blue,
      }),
    ),
    VNM: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.red,
      }),
      h("polygon", {
        points: star(20, 20, 9, 3.6, 5),
        fill: FC.yellow,
      }),
    ),
    IDN: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.white,
      }),
      h("rect", {
        width: "40",
        height: "20",
        fill: FC.red,
      }),
    ),
    PHL: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "20",
        fill: FC.blue,
      }),
      h("rect", {
        y: "20",
        width: "40",
        height: "20",
        fill: FC.red,
      }),
      h("polygon", {
        points: "0,0 18,20 0,40",
        fill: FC.white,
      }),
      h("polygon", {
        points: star(6.5, 20, 3.4, 1.4, 8),
        fill: FC.yellow,
      }),
      [
        [3, 4.5],
        [3, 35.5],
        [13.5, 20],
      ].map(([n, r], o) =>
        h("polygon", {
          key: o,
          points: star(n, r, 1.4, 0.6, 5),
          fill: FC.yellow,
        }),
      ),
    ),
    IND: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.green,
      }),
      h("rect", {
        width: "40",
        height: "26.6",
        fill: FC.white,
      }),
      h("rect", {
        width: "40",
        height: "13.3",
        fill: FC.orange,
      }),
      h("circle", {
        cx: "20",
        cy: "20",
        r: "4.4",
        fill: "none",
        stroke: FC.blue,
        strokeWidth: "1.1",
      }),
      h("circle", {
        cx: "20",
        cy: "20",
        r: "0.9",
        fill: FC.blue,
      }),
      [0, 30, 60, 90, 120, 150].map((n) =>
        h("line", {
          key: n,
          x1: "20",
          y1: "15.6",
          x2: "20",
          y2: "24.4",
          stroke: FC.blue,
          strokeWidth: "0.5",
          transform: `rotate(${n} 20 20)`,
        }),
      ),
    ),
    PAK: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.dgreen,
      }),
      h("rect", {
        width: "10",
        height: "40",
        fill: FC.white,
      }),
      h("circle", {
        cx: "24",
        cy: "21",
        r: "7.5",
        fill: FC.white,
      }),
      h("circle", {
        cx: "26.6",
        cy: "18.4",
        r: "6.4",
        fill: FC.dgreen,
      }),
      h("polygon", {
        points: star(29.5, 12.5, 2.7, 1.1, 5, -1),
        fill: FC.white,
      }),
    ),
    BGD: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.dgreen,
      }),
      h("circle", {
        cx: "17",
        cy: "20",
        r: "9",
        fill: FC.red,
      }),
    ),
    LKA: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.yellow,
      }),
      h("rect", {
        x: "3.5",
        y: "7",
        width: "6",
        height: "26",
        fill: FC.green,
      }),
      h("rect", {
        x: "9.5",
        y: "7",
        width: "6",
        height: "26",
        fill: FC.orange,
      }),
      h("rect", {
        x: "18",
        y: "7",
        width: "19",
        height: "26",
        fill: FC.maroon,
      }),
      h("path", {
        d: "M23,26 q2.5,-8 7.5,-8 q4,0.5 3.5,5 l-0.5,5 q-6,2.5 -10.5,-2z",
        fill: FC.yellow,
      }),
      [
        [20.8, 9.8],
        [34.2, 9.8],
        [20.8, 30.2],
        [34.2, 30.2],
      ].map(([n, r], o) =>
        h("circle", {
          key: o,
          cx: n,
          cy: r,
          r: "1.3",
          fill: FC.yellow,
        }),
      ),
    ),
    KHM: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.blue,
      }),
      h("rect", {
        y: "10",
        width: "40",
        height: "20",
        fill: FC.red,
      }),
      h(
        "g",
        { fill: FC.white },
        h("polygon", {
          points: "20,12.5 23,16.5 17,16.5",
        }),
        h("rect", {
          x: "18.3",
          y: "15.5",
          width: "3.4",
          height: "7",
        }),
        h("polygon", {
          points: "14.6,15 16.6,18 12.6,18",
        }),
        h("rect", {
          x: "13.2",
          y: "17.5",
          width: "2.8",
          height: "5",
        }),
        h("polygon", {
          points: "25.4,15 27.4,18 23.4,18",
        }),
        h("rect", {
          x: "24",
          y: "17.5",
          width: "2.8",
          height: "5",
        }),
        h("rect", {
          x: "11.5",
          y: "22.5",
          width: "17",
          height: "1.8",
        }),
      ),
    ),
    NPL: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.white,
      }),
      h("polygon", {
        points: "12,4.5 28.5,15 17.6,15 32,26.5 12,26.5",
        fill: FC.maroon,
        stroke: FC.blue,
        strokeWidth: "1.7",
        strokeLinejoin: "round",
      }),
      h("circle", {
        cx: "17",
        cy: "11",
        r: "1.9",
        fill: FC.white,
      }),
      h("circle", {
        cx: "17",
        cy: "9.7",
        r: "1.9",
        fill: FC.maroon,
      }),
      h("polygon", {
        points: star(18.5, 21.5, 2.5, 1.3, 12),
        fill: FC.white,
      }),
    ),
    MNG: h(
      "g",
      null,
      h("rect", {
        width: "40",
        height: "40",
        fill: FC.red,
      }),
      h("rect", {
        x: "13.3",
        width: "13.4",
        height: "40",
        fill: FC.blue,
      }),
      h(
        "g",
        { fill: FC.yellow },
        h("polygon", { points: "6.7,9.5 8.4,13 5,13" }),
        h("circle", {
          cx: "6.7",
          cy: "14.8",
          r: "1.6",
        }),
        h("rect", {
          x: "3.9",
          y: "17.2",
          width: "5.6",
          height: "1.2",
        }),
        h("polygon", {
          points: "4.4,19.2 9,19.2 6.7,22",
        }),
        h("rect", {
          x: "3.9",
          y: "22.8",
          width: "5.6",
          height: "4.6",
        }),
        h("rect", {
          x: "3.9",
          y: "28.2",
          width: "5.6",
          height: "1.2",
        }),
        h("rect", {
          x: "1.9",
          y: "9.5",
          width: "1.2",
          height: "20",
        }),
        h("rect", {
          x: "10.3",
          y: "9.5",
          width: "1.2",
          height: "20",
        }),
      ),
    ),
  };

  /* --- CircleFlag: clips a flag into a circle at any size ----------------- */
  function CircleFlag(props) {
    var id = props.id,
      size = props.size || 16;
    var clip = "fc" + React.useId().replace(/[:]/g, "");
    return h(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        "aria-hidden": true,
        style: { flexShrink: 0 },
      },
      h(
        "defs",
        null,
        h(
          "clipPath",
          { id: clip },
          h("circle", { cx: "20", cy: "20", r: "20" }),
        ),
      ),
      h(
        "g",
        { clipPath: "url(#" + clip + ")" },
        FLAGS[id] || h("rect", { width: "40", height: "40", fill: "#C9D1DC" }),
      ),
    );
  }

  /* --- Derived data + formatters ------------------------------------------- */
  var fmt = function (n, dp) {
    if (n == null) return "n/a";
    /* round half up: 5.85.toFixed(1) gives "5.8", the write-up says 5.9 */
    var d = dp == null ? 1 : dp, p = Math.pow(10, d);
    return ((Math.sign(n) * Math.round((Math.abs(n) + 1e-9) * p)) / p).toFixed(d);
  };
  var GLOBAL = DATA.countries.find(function (d) {
    return d.id === "GLOBAL";
  });
  var MARKETS = DATA.countries.filter(function (d) {
    return d.id !== "GLOBAL";
  });

  /* --- Eyebrow: small mono uppercase kicker -------------------------------- */
  var Eyebrow = function (props) {
    return h(
      "div",
      {
        style: {
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: props.color || C.muted,
          fontWeight: 500,
        },
      },
      props.children,
    );
  };

  /* --- Card: white panel --------------------------------------------------- */
  var Card = function (props) {
    var style = {
      background: C.panel,
      border: "1px solid " + C.line,
      borderRadius: 14,
      padding: "20px 22px",
      boxShadow:
        "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.05)",
    };
    if (props.style) for (var k in props.style) style[k] = props.style[k];
    return h("div", { className: "dash-card", style: style }, props.children);
  };

  /* --- DeltaPill: green up / magenta down change indicator ----------------- */
  var DeltaPill = function (props) {
    var v = props.v;
    if (v == null || Math.abs(v) < 0.05) return null;
    var up = v > 0;
    return h(
      "span",
      {
        style: {
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          color: up ? C.ink : C.muted,
          background: C.faint,
          borderRadius: 6,
          padding: "2px 6px",
          whiteSpace: "nowrap",
        },
      },
      up ? "\u25B2" : "\u25BC",
      " ",
      Math.abs(v).toFixed(1),
      "pt",
    );
  };

  /* --- Callout: coloured left-border note ---------------------------------- */
  var Callout = function (props) {
    return h(
      "div",
      { style: { borderLeft: "3px solid " + props.color, paddingLeft: 12 } },
      h(
        "div",
        {
          style: {
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: 13.5,
            color: C.ink,
          },
        },
        props.title,
      ),
      h(
        "div",
        {
          style: {
            fontSize: 12.5,
            color: C.muted,
            lineHeight: 1.5,
            marginTop: 3,
          },
        },
        props.body,
      ),
    );
  };

  /* --- TimeBar: horizontal proportion bar (time-on-task) ------------------- */
  var TimeBar = function (props) {
    return h(
      "div",
      { style: { marginTop: 8 } },
      h(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            color: C.muted,
            marginBottom: 3,
          },
        },
        h("span", null, props.label),
        h(
          "span",
          { style: { fontFamily: "'JetBrains Mono', monospace", color: C.ink } },
          props.text,
        ),
      ),
      h(
        "div",
        { style: { height: 8, borderRadius: 5, background: C.faint } },
        h("div", {
          style: {
            width: Math.min(100, (props.mins / props.max) * 100) + "%",
            height: "100%",
            borderRadius: 5,
            background: props.color,
          },
        }),
      ),
    );
  };

  /* --- MiniStat: small labelled stat card ---------------------------------- */
  var MiniStat = function (props) {
    return h(
      Card,
      { style: { padding: "14px 16px" } },
      h(Eyebrow, null, props.label),
      h(
        "div",
        {
          style: {
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 26,
            fontVariantNumeric: "tabular-nums",
            color: C.ink,
            margin: "4px 0 2px",
          },
        },
        props.value,
      ),
      h("div", { style: { fontSize: 11.5, color: C.muted } }, props.note),
    );
  };

  /* =========================================================================
   * OverviewSection: adoption × content scatter (the flagship chart)
   * Fixes applied here:
   *   (2) Log x-axis now explicitly signalled: "LOG SCALE" tag on the axis +
   *       a mono note, so the non-linear tick spacing isn't misread as linear.
   *   (3) The global-content reference label moved clear of the dot field
   *       (was "global 22.7%" sitting among the clustered markers).
   *   (4) On narrow screens the 2D scatter (which collapses into an illegible
   *       flag pile at ~375px) is replaced by a sorted dot-plot: one row per
   *       market, flag + value always legible, tap still opens the profile.
   * ======================================================================== */
  function OverviewSection(props) {
    var goToMarket = props.goToMarket;
    var isNarrow = useIsNarrow(640);
    var rows = MARKETS.map(function (d) {
      var copy = {};
      for (var k in d) copy[k] = d[k];
      copy.cluster = clusterOf(d);
      copy.contentVis = d.contentMay; /* visual y; tooltip keeps the true value */
      return copy;
    });
    /* Collision relaxation (visual y only). Approximates the plot's pixel
     * geometry (conservative 900x330 plot), derives each flag's rendered
     * radius from its marketing-artifact share (mirrors the ZAxis mapping),
     * then iteratively pushes any overlapping pair apart vertically until no
     * two flags overlap. Handles chains (e.g. VNM-LKA-NPL), not just pairs.
     * X positions and all tooltip values stay truthful. */
    var PW = 800,
      PH = 255,
      LOGSPAN = Math.log(8 / 0.09);
    var mMin = Infinity,
      mMax = -Infinity;
    rows.forEach(function (r) {
      if (r.mktgArtifact < mMin) mMin = r.mktgArtifact;
      if (r.mktgArtifact > mMax) mMax = r.mktgArtifact;
    });
    var radOf = function (r) {
      var t = mMax === mMin ? 0.5 : (r.mktgArtifact - mMin) / (mMax - mMin);
      return 1.2 * Math.sqrt((240 + t * 380) / Math.PI);
    };
    var pxX = function (r) {
      return (Math.log(r.usageIdx / 0.09) / LOGSPAN) * PW;
    };
    var pxY = function (v) {
      return ((34 - v) / 17) * PH;
    };
    for (var it = 0; it < 40; it++) {
      var moved = false;
      for (var ci = 0; ci < rows.length; ci++) {
        for (var cj = ci + 1; cj < rows.length; cj++) {
          var A = rows[ci],
            B = rows[cj];
          var dxp = pxX(A) - pxX(B);
          var dyp = pxY(A.contentVis) - pxY(B.contentVis);
          var need = radOf(A) + radOf(B) + 1;
          var dist = Math.sqrt(dxp * dxp + dyp * dyp);
          if (dist < need) {
            var pushPt = (((need - dist) / 2 + 0.5) / PH) * 17;
            var hi = A.contentVis >= B.contentVis ? A : B;
            var lo = hi === A ? B : A;
            hi.contentVis = Math.min(33.5, hi.contentVis + pushPt);
            lo.contentVis = Math.max(17.5, lo.contentVis - pushPt);
            moved = true;
          }
        }
      }
      if (!moved) break;
    }

    /* Custom scatter marker: circular flag ringed by cluster colour, with a
     * trajectory tail showing the market's April -> May movement. The tail is
     * drawn in pixel space via the axis scales Recharts passes to the shape;
     * if scales or April data are unavailable it degrades to the plain dot. */
    var FlagDot = function (p) {
      var cx = p.cx,
        cy = p.cy,
        size = p.size,
        m = p.payload;
      if (cx == null || cy == null) return null;
      var r = Math.sqrt((size || 400) / Math.PI);
      var tail = null;
      var xs =
        p.xAxis && typeof p.xAxis.scale === "function" ? p.xAxis.scale : null;
      var ys =
        p.yAxis && typeof p.yAxis.scale === "function" ? p.yAxis.scale : null;
      if (xs && ys && m.usageIdxApr != null && m.contentApr != null) {
        var ax = xs(m.usageIdxApr),
          ay = ys(m.contentApr);
        if (isFinite(ax) && isFinite(ay)) {
          var dx = cx - ax,
            dy = cy - ay,
            len = Math.sqrt(dx * dx + dy * dy);
          if (len > r + 2) {
            /* stop the tail at the flag's rim, not its centre */
            var tx = cx - (dx / len) * (r + 1),
              ty = cy - (dy / len) * (r + 1);
            tail = h(
              "g",
              { "aria-hidden": true, pointerEvents: "none" },
              h("line", {
                x1: ax,
                y1: ay,
                x2: tx,
                y2: ty,
                stroke: CLUSTER_COLOR[m.cluster],
                strokeWidth: 2,
                strokeLinecap: "round",
                opacity: 0.35,
              }),
              h("circle", {
                cx: ax,
                cy: ay,
                r: 2.5,
                fill: C.panel,
                stroke: CLUSTER_COLOR[m.cluster],
                strokeWidth: 1.5,
                opacity: 0.55,
              }),
            );
          }
        }
      }
      /* a flag moved by the overlap fix points back to its true value */
      var trueMark = null, trueY = ys ? ys(m.contentMay) : null;
      if (trueY != null && Math.abs(trueY - cy) > r + 1) {
        trueMark = h("g", { "aria-hidden": true, pointerEvents: "none" },
          h("line", { x1: cx, x2: cx, y1: trueY, y2: cy + (trueY > cy ? r : -r), stroke: C.ink, strokeWidth: 1.5 }),
          h("circle", { cx: cx, cy: trueY, r: 3, fill: C.ink }));
      }
      return h(
        "g",
        null,
        tail,
        trueMark,
        h(
          "g",
          {
            transform: "translate(" + (cx - r) + ", " + (cy - r) + ")",
            style: { cursor: "pointer", outline: "none" },
            className: "scatter-mark",
            tabIndex: 0,
            role: "button",
            "aria-label": m.name + ", " + m.cluster + " market. Open its profile.",
            onClick: function () {
              goToMarket(m.id);
            },
            onKeyDown: function (e) {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                goToMarket(m.id);
              }
            },
          },
          h("title", null, m.name + ": click for profile"),
          h(CircleFlag, { id: m.id, size: 2 * r }),
          h("circle", {
            cx: r,
            cy: r,
            r: r - 1.4,
            fill: "none",
            stroke: CLUSTER_COLOR[m.cluster],
            strokeWidth: "3",
          }),
        ),
        /* direct labels on the markets the story names */
        ["IDN", "PHL", "PAK", "AUS", "SGP", "KOR"].indexOf(m.id) >= 0 &&
          h(
            "text",
            {
              x: cx + r + 5,
              y: cy + 4,
              "aria-hidden": true,
              pointerEvents: "none",
              style: {
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                fill: C.muted,
                letterSpacing: "0.04em",
              },
            },
            m.id,
          ),
      );
    };

    var kpis = [
      {
        k: "5.9\u00D7",
        l: "Singapore's adoption index, now the highest in APAC, just ahead of Australia (5.6\u00D7)",
        accent: C.ultra,
      },
      {
        k: "6.4%",
        l: "of all global Claude.ai usage comes from India: still the world's #2 market after the US",
        accent: C.magenta,
      },
      {
        k: "32.6%",
        l: "of Indonesian usage is content creation, the APAC high",
        accent: C.amber,
      },
      {
        k: "\u22121.0pt",
        l: "global change in content-creation share, May \u2192 October 2026",
        accent: C.teal,
      },
    ];

    var tooltip = function (p) {
      if (!p.active || !p.payload || !p.payload.length) return null;
      var f = p.payload[0].payload;
      return h(
        "div",
        {
          style: {
            background: C.tip,
            color: C.ink,
            border: "1px solid " + C.line,
            borderRadius: 10,
            padding: "10px 14px",
            fontSize: 12,
            fontFamily: "'Space Grotesk', sans-serif",
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
          },
        },
        h(
          "div",
          {
            style: {
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              marginBottom: 4,
            },
          },
          f.name,
        ),
        h(
          "div",
          null,
          "Adoption index: ",
          h("b", null, fmt(f.usageIdx, 2), "\u00D7"),
        ),
        f.usageIdxApr != null &&
          h(
            "div",
            { style: { color: "#9FB0C6" } },
            "May \u2192 October: ",
            fmt(f.usageIdxApr, 2),
            " \u2192 ",
            fmt(f.usageIdx, 2),
            "\u00D7",
          ),
        h(
          "div",
          null,
          "Content creation: ",
          h("b", null, fmt(f.contentMay), "%"),
          " of usage",
        ),
        f.contentApr != null &&
          h(
            "div",
            { style: { color: "#9FB0C6" } },
            "May \u2192 October: ",
            fmt(f.contentApr),
            "% \u2192 ",
            fmt(f.contentMay),
            "%",
          ),
        h(
          "div",
          null,
          "Marketing artifacts: ",
          h("b", null, fmt(f.mktgArtifact), "%"),
        ),
        h(
          "div",
          { style: { marginTop: 4, color: "#9FB0C6", fontSize: 11 } },
          "Click to open market profile",
        ),
      );
    };

    return h(
      "div",
      { style: { display: "grid", gap: 16 } },
      /* --- headline + intro --- */
      h(
        "div",
        { style: { padding: "8px 2px 4px" } },
        h(
          "h2",
          {
            style: {
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(26px,4vw,40px)",
              lineHeight: 1.12,
              margin: 0,
              color: C.ink,
              maxWidth: 780,
            },
          },
          "Content creation is the single biggest thing APAC does with Claude: the #1 use in 17 of its 18 published markets.",
        ),
        h(
          "p",
          {
            style: {
              color: C.muted,
              fontSize: 15,
              maxWidth: 680,
              lineHeight: 1.55,
              marginTop: 12,
            },
          },
          "Across the region, 19\u201333% of all Claude.ai conversations are content creation and copywriting: the top use case in 17 of 18 markets and top-two in all of them (education leads in Mongolia). That covers all content, not only marketing: in Indonesia, half of all conversations are coursework.",
        ),
      ),
      /* --- KPI cards --- */
      h(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 42%), 1fr))",
            gap: 12,
          },
        },
        kpis.map(function (a) {
          return h(
            Card,
            {
              key: a.l,
              style: {
                padding: "18px 20px",
                background: "linear-gradient(180deg," + a.accent + "14, " + C.panel + " 60%)",
              },
            },
            h(
              "div",
              {
                style: {
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: 30,
                  fontVariantNumeric: "tabular-nums",
                  color: C.ink,
                },
              },
              a.k,
            ),
            h(
              "div",
              {
                style: {
                  fontSize: 12.5,
                  color: C.muted,
                  lineHeight: 1.45,
                  marginTop: 4,
                },
              },
              a.l,
            ),
          );
        }),
      ),
      /* --- chart card --- */
      h(
        Card,
        null,
        h(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 6,
            },
          },
          h(
            "div",
            null,
            h(
              Eyebrow,
              null,
              "Adoption \u00D7 content creation \u00B7 October 2026",
            ),
            h(
              "div",
              {
                style: {
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  color: C.ink,
                  marginTop: 4,
                },
              },
              "Every APAC market, mapped",
            ),
          ),
          h(
            "div",
            {
              style: {
                display: "flex",
                gap: 14,
                alignItems: "center",
                flexWrap: "wrap",
              },
            },
            Object.keys(CLUSTER_COLOR).map(function (name) {
              return h(
                "span",
                {
                  key: name,
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    color: C.muted,
                  },
                },
                h("span", {
                  style: {
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: C.panel,
                    border: "3px solid " + CLUSTER_COLOR[name],
                    display: "inline-block",
                    boxSizing: "border-box",
                  },
                }),
                " ",
                name,
              );
            }),
            h(
              "span",
              { style: { fontSize: 12, color: C.muted } },
              isNarrow
                ? "Ring = cluster"
                : "Ring = cluster \u00B7 size = marketing-content share \u00B7 tail = May position \u00B7 where a flag is moved to avoid overlap, the small dot marks its true value",
            ),
          ),
        ),
        /* ---- the swap: dot-plot on mobile, scatter on desktop ---- */
        isNarrow
          ? h(AdoptionDotPlot, { rows: rows, goToMarket: goToMarket })
          : h(AdoptionScatter, {
              rows: rows,
              tooltip: tooltip,
              FlagDot: FlagDot,
            }),
        /* ---- cluster callouts ---- */
        h(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 12,
              marginTop: 14,
            },
          },
          h(Callout, {
            color: C.ultra,
            title: "Established markets",
            body: "Adoption of 1.5\u00D7 or more: Singapore (5.9\u00D7), Australia, New Zealand, South Korea, Taiwan and Japan. Singapore took the regional lead from Australia between May and October. Australia, New Zealand and Singapore are among the region's heaviest email users. Korea has the group's highest content-creation share (25.8%) but puts only 1.2% of its usage into marketing content.",
          }),
          h(Callout, {
            color: C.amber,
            title: "Rising markets",
            body: "Adoption of 0.5\u00D7 to 1.5\u00D7: Mongolia, Malaysia, Vietnam, Thailand, Indonesia, Sri Lanka and the Philippines. Vietnam has the highest work share in APAC (59%). Indonesia has the highest content-creation share (32.6%), and 51% of its conversations are coursework.",
          }),
          h(Callout, {
            color: C.violet,
            title: "Emerging markets",
            body: "Adoption under 0.5\u00D7: Pakistan, India, Nepal, Cambodia and Bangladesh. Low use per person, but the three highest marketing-content shares in the region are here: Pakistan (4.6%, 2.4\u00D7 the global rate), Bangladesh (3.3%) and Nepal (3.2%).",
          }),
        ),
      ),
    );
  }

  /* --- AdoptionScatter: desktop 2D view ------------------------------------
   * Fix (2): the log axis is now explicitly labelled. Recharts' scale="log"
   *   compresses the tick spacing; without a marker a reader can misread it as
   *   linear. We add a "LOG SCALE" chip to the axis title and keep the mono
   *   ticks so the 0.1 / 0.25 / 0.5 / 1 / 2 / 4 / 8 progression reads clearly.
   * Fix (3): the global-content reference line keeps its "global 22.7%" label
   *   but it's pinned to the far right edge (insideRight) and lifted off the
   *   plane, so it no longer sits inside the India/Indonesia dot cluster.
   * -------------------------------------------------------------------------- */
  function AdoptionScatter(props) {
    var rows = props.rows,
      tooltip = props.tooltip,
      FlagDot = props.FlagDot;
    return h(
      "div",
      null,
      h(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 2,
          },
        },
        h(
          "span",
          {
            style: {
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: C.muted,
              background: C.faint,
              border: "1px solid " + C.line,
              borderRadius: 5,
              padding: "2px 7px",
            },
          },
          "x-axis: log scale",
        ),
      ),
      h(
        "div",
        { style: { width: "100%", height: 380 } },
        h(
          Recharts.ResponsiveContainer,
          null,
          h(
            Recharts.ScatterChart,
            { margin: { top: 16, right: 92, bottom: 34, left: 10 } },
            h(Recharts.CartesianGrid, { stroke: C.faint }),
            h(Recharts.XAxis, {
              type: "number",
              dataKey: "usageIdx",
              scale: "log",
              domain: [0.09, 8],
              ticks: [0.1, 0.25, 0.5, 1, 2, 4, 8],
              tick: {
                fontSize: 12,
                fill: C.muted,
                fontFamily: "'JetBrains Mono', monospace",
              },
              label: {
                value:
                  "Adoption index \u00B7 usage \u00F7 working-age pop. share \u00B7 log scale",
                position: "insideBottom",
                offset: -24,
                fontSize: 12,
                fill: C.muted,
              },
            }),
            h(Recharts.YAxis, {
              type: "number",
              dataKey: "contentVis",
              domain: [17, 34],
              ticks: [20, 25, 30],
              tickFormatter: function (v) {
                return v + "%";
              },
              tick: {
                fontSize: 12,
                fill: C.muted,
                fontFamily: "'JetBrains Mono', monospace",
              },
              label: {
                value: "Content creation, % of usage",
                angle: -90,
                position: "insideLeft",
                offset: 4,
                fontSize: 12,
                fill: C.muted,
              },
            }),
            h(Recharts.ZAxis, {
              type: "number",
              dataKey: "mktgArtifact",
              range: [240, 620],
            }),
            h(Recharts.ReferenceLine, {
              x: 1,
              stroke: C.muted,
              strokeDasharray: "4 4",
              label: {
                value: "parity (1\u00D7)",
                fontSize: 11,
                fill: C.muted,
                position: "insideTopLeft",
              },
            }),
            h(Recharts.ReferenceLine, {
              y: GLOBAL.contentMay,
              stroke: C.muted,
              strokeDasharray: "4 4",
              label: {
                value: "global avg 22.4%",
                fontSize: 11,
                fill: C.muted,
                position: "right",
              },
            }),
            h(Recharts.Tooltip, {
              content: h(tooltip, null),
              cursor: { strokeDasharray: "3 3" },
            }),
            h(Recharts.Scatter, { data: rows, shape: h(FlagDot, null) }),
          ),
        ),
      ),
    );
  }

  /* --- AdoptionDotPlot: mobile view (fix 4) --------------------------------
   * One row per market, sorted by adoption. Flag + name + value are always
   * legible; the bar is on a log scale mirroring the desktop x-axis, with a
   * parity (1x) marker. Tapping a row opens that market's profile, matching
   * the scatter's click behaviour. This replaces the flag pile-up that made
   * the scatter unreadable at ~375px.
   * -------------------------------------------------------------------------- */
  function AdoptionDotPlot(props) {
    var goToMarket = props.goToMarket;
    var sorted = props.rows.slice().sort(function (a, b) {
      return b.usageIdx - a.usageIdx;
    });
    var lo = 0.09,
      hi = 8;
    var logPct = function (x) {
      var v = Math.max(lo, Math.min(hi, x));
      return (
        ((Math.log(v) - Math.log(lo)) / (Math.log(hi) - Math.log(lo))) * 100
      );
    };
    return h(
      "div",
      null,
      /* scale header: parity marker + log note */
      h(
        "div",
        { style: { position: "relative", height: 16, margin: "2px 0 6px" } },
        h(
          "span",
          {
            style: {
              position: "absolute",
              left: logPct(1) + "%",
              transform: "translateX(-50%)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: C.muted,
            },
          },
          "1\u00D7 parity",
        ),
        h(
          "span",
          {
            style: {
              position: "absolute",
              right: 0,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: C.muted,
            },
          },
          "log scale",
        ),
      ),
      h(
        "div",
        { style: { display: "grid", gap: 6 } },
        sorted.map(function (m) {
          return h(
            "button",
            {
              key: m.id,
              onClick: function () {
                goToMarket(m.id);
              },
              "aria-label":
                m.name +
                ": adoption index " +
                fmt(m.usageIdx, 2) +
                "x, content " +
                fmt(m.contentMay) +
                "%",
              style: {
                display: "grid",
                gridTemplateColumns: "20px 92px minmax(0,1fr) 44px",
                alignItems: "center",
                gap: 8,
                width: "100%",
                textAlign: "left",
                background: "transparent",
                border: "none",
                borderRadius: 8,
                padding: "6px 4px",
                cursor: "pointer",
                minHeight: 40,
              },
            },
            h(CircleFlag, { id: m.id, size: 18 }),
            h(
              "span",
              {
                style: {
                  fontSize: 12.5,
                  color: C.ink,
                  fontFamily: "'Space Grotesk', sans-serif",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                },
              },
              m.name,
            ),
            h(
              "span",
              { style: { position: "relative", display: "block", height: 12 } },
              /* parity gridline */
              h("span", {
                "aria-hidden": true,
                style: {
                  position: "absolute",
                  left: logPct(1) + "%",
                  top: -2,
                  bottom: -2,
                  width: 1,
                  background: C.line,
                },
              }),
              /* track */
              h("span", {
                "aria-hidden": true,
                style: {
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: "50%",
                  height: 4,
                  transform: "translateY(-50%)",
                  borderRadius: 2,
                  background: C.faint,
                },
              }),
              /* April -> May movement stroke */
              m.usageIdxApr != null &&
                h("span", {
                  "aria-hidden": true,
                  style: {
                    position: "absolute",
                    left:
                      Math.min(logPct(m.usageIdxApr), logPct(m.usageIdx)) + "%",
                    width:
                      Math.abs(logPct(m.usageIdx) - logPct(m.usageIdxApr)) +
                      "%",
                    top: "50%",
                    height: 4,
                    transform: "translateY(-50%)",
                    borderRadius: 2,
                    background: CLUSTER_COLOR[m.cluster],
                    opacity: 0.3,
                  },
                }),
              /* ghost dot at April position */
              m.usageIdxApr != null &&
                h("span", {
                  "aria-hidden": true,
                  title: "May: " + fmt(m.usageIdxApr, 2) + "\u00D7",
                  style: {
                    position: "absolute",
                    left: logPct(m.usageIdxApr) + "%",
                    top: "50%",
                    width: 7,
                    height: 7,
                    transform: "translate(-50%,-50%)",
                    borderRadius: "50%",
                    background: C.panel,
                    border: "2px solid " + CLUSTER_COLOR[m.cluster],
                    boxSizing: "border-box",
                    opacity: 0.5,
                  },
                }),
              /* dot at adoption position, cluster-coloured */
              h("span", {
                "aria-hidden": true,
                style: {
                  position: "absolute",
                  left: logPct(m.usageIdx) + "%",
                  top: "50%",
                  width: 11,
                  height: 11,
                  transform: "translate(-50%,-50%)",
                  borderRadius: "50%",
                  background: C.panel,
                  border: "3px solid " + CLUSTER_COLOR[m.cluster],
                  boxSizing: "border-box",
                },
              }),
            ),
            h(
              "span",
              {
                style: {
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  color: C.muted,
                  textAlign: "right",
                },
              },
              fmt(m.usageIdx, 1),
              "\u00D7",
            ),
          );
        }),
      ),
      h(
        "div",
        {
          style: {
            fontSize: 12,
            color: C.muted,
            marginTop: 10,
            lineHeight: 1.5,
          },
        },
        "Tap any market for its full profile. Solid dot = October adoption, faded dot = May, on a log scale. Rotate to landscape or open on a wider screen for the adoption \u00D7 content scatter.",
      ),
    );
  }

  /* =========================================================================
   * AutomationSection: the automation gradient by marketing role
   * Fix (1): the right-hand column header read "Autom." (a hard-coded
   *   abbreviation squeezed into a 56px column). Widened the column to 76px
   *   and spelled it "Automation" so the header is no longer truncated.
   * ======================================================================== */
  var GRID_COLS = "min(190px, 34%) minmax(0,1fr) min(76px, 18%)";

  function AutomationSection() {
    var pair = React.useState("Search / SEM");
    var selName = pair[0],
      setSel = pair[1];
    var sel = DATA.occupations.find(function (o) {
      return o.name === selName;
    });
    var narrowRoles = useIsNarrow(700);
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var AXIS_MIN = 26,
      AXIS_MAX = 60;
    var pos = function (v) {
      return ((v - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)) * 100;
    };
    var speedup = sel ? (sel.humanHrs * 60) / sel.aiMin : 0;
    var mix = sel
      ? [
          { k: "Task iteration", v: sel.iteration, c: C.ultra },
          { k: "Directive", v: sel.directive, c: C.magenta },
          { k: "Feedback loop", v: sel.feedback, c: C.amber },
          { k: "Learning", v: sel.learning, c: C.teal },
          { k: "Validation", v: sel.validation, c: "#8B97A8" },
        ]
      : [];

    return h(
      "div",
      { style: { display: "grid", gap: 16 } },
      /* headline + intro */
      h(
        "div",
        { style: { padding: "8px 2px 0" } },
        h(
          "h2",
          {
            style: {
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(24px,3.4vw,34px)",
              margin: 0,
              color: C.ink,
              maxWidth: 760,
              lineHeight: 1.15,
            },
          },
          "Search hands work over. Most marketing work doesn't.",
        ),
        h(
          "p",
          {
            style: {
              color: C.muted,
              fontSize: 14.5,
              maxWidth: 700,
              lineHeight: 1.55,
              marginTop: 10,
            },
          },
          "Each marketing occupation sits somewhere between ",
          h("b", { style: { color: C.teal } }, "augmentation"),
          " (iterating with AI) and ",
          h("b", { style: { color: C.magenta } }, "automation"),
          " (handing work off). Only two of nine marketing roles go past the average for all Claude use; writing and design stay well below it. These role figures are worldwide, not APAC only.",
        ),
      ),
      /* gradient chart card */
      h(
        Card,
        { style: { paddingBottom: 24 } },
        h(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 14,
            },
          },
          h(
            Eyebrow,
            null,
            "Marketing roles by automation share \u00B7 Global data \u00B7 October 2026",
          ),
          h(
            "span",
            {
              style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 12.5,
                fontWeight: 600,
                color: C.ultra,
                background: C.ultraSoft,
                border: "1px solid " + C.ultra + "33",
                borderRadius: 999,
                padding: "6px 13px",
              },
            },
            h(
              "svg",
              {
                width: "13",
                height: "13",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.4",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": true,
              },
              h("path", {
                d: "M9 11.5V4.5a1.5 1.5 0 0 1 3 0v6m0-2.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4c0 4-2.5 6.5-6 6.5s-5-1.5-7-5l-1.7-3.2a1.4 1.4 0 0 1 2.3-1.5L7 12.5V6",
              }),
            ),
            "Select any role for its full breakdown",
          ),
        ),
        /* directional legend */
        h(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: C.muted,
              marginBottom: 12,
            },
          },
          h(
            "span",
            { style: { color: C.teal } },
            "\u25C2 Keeps AI in the loop",
          ),
          h("span", { style: { color: C.magenta } }, "Hands work off \u25B8"),
        ),
        /* axis header row: "Automation" column now full-width, no truncation */
        h(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: GRID_COLS,
              gap: 12,
              alignItems: "center",
              marginBottom: 4,
            },
          },
          h(
            "span",
            {
              style: {
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: C.muted,
              },
            },
            "Role",
          ),
          h(
            "div",
            { style: { position: "relative" } },
            h("div", {
              style: {
                height: 8,
                borderRadius: 5,
                background:
                  "linear-gradient(90deg, " +
                  C.teal +
                  ", " +
                  C.amber +
                  ", " +
                  C.magenta +
                  ")",
              },
            }),
            [30, 40, 50].map(function (l) {
              return h(
                "span",
                {
                  key: l,
                  style: {
                    position: "absolute",
                    top: 11,
                    left: pos(l) + "%",
                    transform: "translateX(-50%)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: C.muted,
                  },
                },
                l,
                "%",
              );
            }),
          ),
          h(
            "span",
            {
              style: {
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: "0",
                textTransform: "uppercase",
                color: C.muted,
                textAlign: "right",
              },
            },
            "Automation",
          ),
        ),
        /* role rows */
        h(
          "div",
          { style: { position: "relative", marginTop: 16 } },
          h(
            "div",
            { style: { display: "grid", gap: 4, position: "relative" } },
            DATA.occupations
              .slice()
              .sort(function (a, b) {
                return b.automation - a.automation;
              })
              .map(function (o) {
                var on = o.name === selName;
                var dot = 12 + Math.sqrt(o.pct) * 12;
                return h(
                  "button",
                  {
                    key: o.name,
                    onClick: function () {
                      setSel(o.name);
                      if (narrowRoles)
                        requestAnimationFrame(function () {
                          var d = document.getElementById("role-detail");
                          if (d) d.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
                        });
                    },
                    "aria-pressed": on,
                    className: "role-row",
                    "aria-label":
                      o.full +
                      ": " +
                      o.automation +
                      "% automation, " +
                      o.pct +
                      "% of global usage",
                    style: {
                      display: "grid",
                      gridTemplateColumns: GRID_COLS,
                      gap: 12,
                      alignItems: "center",
                      width: "100%",
                      textAlign: "left",
                      cursor: "pointer",
                      border: "none",
                      borderRadius: 10,
                      padding: "7px 4px",
                      background: on ? C.ultraSoft : undefined,
                      transition: "background .15s ease",
                    },
                  },
                  h(
                    "span",
                    {
                      style: {
                        fontSize: 13,
                        fontWeight: on ? 700 : 500,
                        color: on ? C.ink : C.muted,
                        fontFamily: "'Space Grotesk', sans-serif",
                        lineHeight: 1.25,
                      },
                    },
                    o.name,
                  ),
                  h(
                    "span",
                    {
                      style: {
                        position: "relative",
                        display: "block",
                        height: Math.max(20, dot),
                      },
                    },
                    h("span", {
                      "aria-hidden": true,
                      style: {
                        position: "absolute",
                        top: "50%",
                        left: 0,
                        right: 0,
                        height: 3,
                        transform: "translateY(-50%)",
                        borderRadius: 2,
                        background:
                          "linear-gradient(90deg, " +
                          C.teal +
                          ", " +
                          C.amber +
                          ", " +
                          C.magenta +
                          ")",
                        opacity: on ? 0.5 : 0.16,
                        transition: "opacity .15s ease",
                      },
                    }),
                    h("span", {
                      "aria-hidden": true,
                      style: {
                        position: "absolute",
                        top: -3,
                        bottom: -3,
                        left: pos(GLOBAL.automation) + "%",
                        borderLeft: "1.5px dashed rgba(244,246,255,0.55)",
                      },
                    }),
                    h("span", {
                      "aria-hidden": true,
                      style: {
                        position: "absolute",
                        top: "50%",
                        left: pos(o.automation) + "%",
                        transform: "translate(-50%,-50%)",
                        width: dot,
                        height: dot,
                        borderRadius: "50%",
                        background: on ? C.ink : C.panel,
                        border: "3px solid " + C.ink,
                        boxShadow: on
                          ? "0 0 0 4px " + C.ultraSoft
                          : "0 1px 4px rgba(0,0,0,0.2)",
                        transition: "all .15s ease",
                      },
                    }),
                  ),
                  h(
                    "span",
                    {
                      style: {
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12.5,
                        color: on ? C.ink : C.muted,
                        textAlign: "right",
                        fontWeight: on ? 600 : 400,
                      },
                    },
                    fmt(o.automation, 0),
                    "%",
                  ),
                );
              }),
          ),
        ),
        h(
          "div",
          {
            style: {
              fontSize: 11.5,
              color: C.muted,
              marginTop: 12,
              lineHeight: 1.5,
            },
          },
          'Dashed line: all Claude use, ' + fmt(GLOBAL.automation) + '%. The further right a role sits, the more of its conversations are hand-offs ("write this for me") rather than working sessions ("let\'s refine this together"). Bigger dots = the role accounts for more of Claude\'s total global usage.',
        ),
      ),
      /* selected-role detail cards */
      sel &&
        h(
          "div",
          {
            id: "role-detail",
            style: {
              scrollMarginTop: 110,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: 12,
            },
          },
          h(
            Card,
            null,
            h(Eyebrow, null, "Selected role"),
            h(
              "div",
              {
                style: {
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: 21,
                  color: C.ink,
                  margin: "6px 0 2px",
                },
              },
              sel.full,
            ),
            h(
              "div",
              { style: { fontSize: 12.5, color: C.muted } },
              fmt(sel.pct, 2),
              "% of all global usage \u00B7 AI autonomy ",
              fmt(sel.autonomy, 1),
              "/5",
            ),
            h(
              "div",
              { style: { marginTop: 16 } },
              h(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 12,
                    color: C.muted,
                    marginBottom: 5,
                  },
                },
                h(
                  "span",
                  null,
                  "Augmentation ",
                  fmt(100 - sel.automation),
                  "%",
                ),
                h("span", null, "Automation ", fmt(sel.automation), "%"),
              ),
              h(
                "div",
                {
                  style: {
                    height: 12,
                    borderRadius: 7,
                    background: C.tealSoft,
                    overflow: "hidden",
                    display: "flex",
                  },
                },
                h("div", {
                  style: {
                    width: 100 - sel.automation + "%",
                    background: C.teal,
                  },
                }),
                h("div", {
                  style: { width: sel.automation + "%", background: C.magenta },
                }),
              ),
            ),
          ),
          h(
            Card,
            null,
            h(Eyebrow, null, "Estimated time on tasks"),
            h(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  margin: "8px 0 2px",
                },
              },
              h(
                "span",
                {
                  style: {
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: 34,
                    fontVariantNumeric: "tabular-nums",
                    color: C.ink,
                  },
                },
                speedup.toFixed(0),
                "\u00D7",
              ),
              h(
                "span",
                { style: { fontSize: 12.5, color: C.muted } },
                "faster with AI (model estimate)",
              ),
            ),
            h(TimeBar, {
              label: "Human alone",
              mins: sel.humanHrs * 60,
              max: 600,
              color: C.muted,
              text: fmt(sel.humanHrs) + " hrs",
            }),
            h(TimeBar, {
              label: "With AI",
              mins: sel.aiMin,
              max: 600,
              color: C.ultra,
              text: fmt(sel.aiMin, 0) + " min",
            }),
            h(
              "div",
              { style: { fontSize: 12, color: C.muted, marginTop: 8 } },
              "Indicative only: durations are model-estimated per task, not measured.",
            ),
          ),
          h(
            Card,
            null,
            h(Eyebrow, null, "How they work with AI"),
            h(
              "div",
              {
                style: {
                  height: 14,
                  borderRadius: 8,
                  overflow: "hidden",
                  display: "flex",
                  margin: "12px 0 12px",
                },
              },
              mix.map(function (l) {
                return (
                  l.v > 0 &&
                  h("div", {
                    key: l.k,
                    title: l.k + " " + l.v + "%",
                    style: { width: l.v + "%", background: l.c },
                  })
                );
              }),
            ),
            h(
              "div",
              { style: { display: "grid", gap: 5 } },
              mix.map(function (l) {
                return h(
                  "div",
                  {
                    key: l.k,
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 12.5,
                    },
                  },
                  h(
                    "span",
                    {
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7,
                        color: C.ink,
                      },
                    },
                    h("span", {
                      style: {
                        width: 9,
                        height: 9,
                        borderRadius: 3,
                        background: l.c,
                        display: "inline-block",
                      },
                    }),
                    l.k,
                  ),
                  h(
                    "span",
                    {
                      style: {
                        fontFamily: "'JetBrains Mono', monospace",
                        color: C.muted,
                      },
                    },
                    fmt(l.v),
                    "%",
                  ),
                );
              }),
            ),
          ),
        ),
    );
  }

  /* =========================================================================
   * OutputSection: what marketing work looks like in Claude
   * (No feedback items targeted this section; reconstructed faithfully.)
   * ======================================================================== */
  function OutputSection(props) {
    var goToMarket = props.goToMarket;
    var topics = DATA.topics.slice().sort(function (a, b) {
      return b.may - a.may;
    });
    var topicMax = topics[0].may;
    var byArtifact = MARKETS.slice().sort(function (a, b) {
      return b.mktgArtifact - a.mktgArtifact;
    });
    var artifactMax = byArtifact[0].mktgArtifact;

    return h(
      "div",
      { style: { display: "grid", gap: 16 } },
      h(
        "div",
        { style: { padding: "8px 2px 0" } },
        h(
          "h2",
          {
            style: {
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(24px,3.4vw,34px)",
              margin: 0,
              color: C.ink,
              lineHeight: 1.15,
            },
          },
          "What marketing work looks like in Claude",
        ),
        h(
          "p",
          {
            style: {
              color: C.muted,
              fontSize: 14.5,
              maxWidth: 700,
              lineHeight: 1.55,
              marginTop: 10,
            },
          },
          "The marketing request topics below add up to 4.3% of everything Claude is asked to do worldwide, down from 5.1% in May. Social post copywriting alone is 1.3% of all global usage.",
        ),
      ),
      h(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
            gap: 12,
          },
        },
        /* topics ranking */
        h(
          Card,
          null,
          h(
            Eyebrow,
            null,
            "Marketing request topics \u00B7 % of all global usage \u00B7 October 2026",
          ),
          h(
            "div",
            { style: { display: "grid", gap: 9, marginTop: 14 } },
            topics.map(function (a) {
              return h(
                "div",
                { key: a.name },
                h(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: 12.5,
                      marginBottom: 3,
                    },
                  },
                  h("span", { style: { color: C.ink } }, a.name),
                  h(
                    "span",
                    {
                      style: {
                        display: "inline-flex",
                        gap: 8,
                        alignItems: "center",
                      },
                    },
                    h(
                      "span",
                      {
                        style: {
                          fontFamily: "'JetBrains Mono', monospace",
                          color: C.ink,
                        },
                      },
                      fmt(a.may, 2),
                      "%",
                    ),
                    h(DeltaPill, {
                      v: a.apr != null ? +(a.may - a.apr).toFixed(2) : null,
                    }),
                  ),
                ),
                h(
                  "div",
                  {
                    style: { height: 8, borderRadius: 5, background: C.faint },
                  },
                  h("div", {
                    style: {
                      width: (a.may / topicMax) * 100 + "%",
                      height: "100%",
                      borderRadius: 5,
                      background: C.ultra,
                    },
                  }),
                ),
              );
            }),
          ),
        ),
        /* marketing-artifact ranking by market */
        h(
          Card,
          null,
          h(
            Eyebrow,
            null,
            "Marketing / social-content artifacts \u00B7 % of each market's usage",
          ),
          h(
            "div",
            {
              style: {
                fontSize: 12.5,
                color: C.muted,
                marginTop: 6,
                lineHeight: 1.5,
              },
            },
            "The share of conversations whose main output was marketing or social content. Global benchmark: ",
            fmt(GLOBAL.mktgArtifact),
            "%.",
          ),
          h(
            "div",
            { style: { display: "grid", gap: 8, marginTop: 14 } },
            byArtifact.map(function (a) {
              var cl = clusterOf(a);
              return h(
                "button",
                {
                  key: a.id,
                  onClick: function () {
                    goToMarket(a.id);
                  },
                  style: {
                    display: "grid",
                    gridTemplateColumns: "min(138px, 36%) minmax(0,1fr) 48px",
                    alignItems: "center",
                    gap: 10,
                    background: "transparent",
                    border: "none",
                    padding: "2px 0",
                    cursor: "pointer",
                    textAlign: "left",
                  },
                },
                h(
                  "span",
                  {
                    style: {
                      fontSize: 12.5,
                      color: C.ink,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    },
                  },
                  h(CircleFlag, { id: a.id, size: 15 }),
                  a.name,
                ),
                h(
                  "span",
                  {
                    style: {
                      position: "relative",
                      display: "block",
                      height: 8,
                    },
                  },
                  h("span", {
                    style: {
                      position: "absolute",
                      inset: 0,
                      borderRadius: 5,
                      background: C.faint,
                    },
                  }),
                  h("span", {
                    style: {
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: (a.mktgArtifact / artifactMax) * 100 + "%",
                      borderRadius: 5,
                      background: CLUSTER_COLOR[cl],
                    },
                  }),
                  h("span", {
                    title: "Global " + GLOBAL.mktgArtifact + "%",
                    style: {
                      position: "absolute",
                      top: -2,
                      bottom: -2,
                      left: (GLOBAL.mktgArtifact / artifactMax) * 100 + "%",
                      width: 2,
                      background: C.ink,
                      opacity: 0.5,
                    },
                  }),
                ),
                h(
                  "span",
                  {
                    style: {
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      color: C.muted,
                      textAlign: "right",
                    },
                  },
                  fmt(a.mktgArtifact),
                  "%",
                ),
              );
            }),
          ),
          h(
            "div",
            { style: { fontSize: 12, color: C.muted, marginTop: 10 } },
            "Tick mark = global benchmark. Tap a market for its full profile.",
          ),
        ),
      ),
    );
  }

  /* =========================================================================
   * MarketProfileSection: per-market drilldown vs global benchmark
   * ======================================================================== */
  function MarketProfileSection(props) {
    var narrowProfile = useIsNarrow(700);
    var selId = props.selected,
      setSelected = props.setSelected;
    var m =
      MARKETS.find(function (d) {
        return d.id === selId;
      }) || MARKETS[0];
    var cl = clusterOf(m);
    /* Comparison mode: overlay a second market on every profile bar. */
    var cmpPair = React.useState(props.defaultCompare || null);
    var cmpId = cmpPair[0] === m.id ? null : cmpPair[0],
      setCmp = cmpPair[1];
    var cm = cmpId
      ? MARKETS.find(function (d) {
          return d.id === cmpId;
        })
      : null;
    var ccl = cm ? clusterOf(cm) : null;
    var metrics = [
      {
        k: "Content creation & copywriting",
        v: m.contentMay,
        c: cm ? cm.contentMay : null,
        g: GLOBAL.contentMay,
        max: 34,
        apr: m.contentApr,
      },
      {
        k: "Promotional writing",
        v: m.promoWriting,
        c: cm ? cm.promoWriting : null,
        g: GLOBAL.promoWriting,
        max: 8,
      },
      {
        k: "Marketing / social artifacts",
        v: m.mktgArtifact,
        c: cm ? cm.mktgArtifact : null,
        g: GLOBAL.mktgArtifact,
        max: 5,
      },
      {
        k: "Email / message artifacts",
        v: m.emailArtifact,
        c: cm ? cm.emailArtifact : null,
        g: GLOBAL.emailArtifact,
        max: 7,
      },
      {
        k: "Sales & revenue operations",
        v: m.salesOps,
        c: cm ? cm.salesOps : null,
        g: GLOBAL.salesOps,
        max: 1.6,
      },
      {
        k: "Marketing occupations (7 roles)",
        v: m.mktgOccSum,
        c: cm ? cm.mktgOccSum : null,
        g: GLOBAL.mktgOccSum,
        max: 3.6,
      },
      {
        k: "Work usage",
        v: m.work,
        c: cm ? cm.work : null,
        g: GLOBAL.work,
        max: 60,
      },
      {
        k: "Coursework usage",
        v: m.coursework,
        c: cm ? cm.coursework : null,
        g: GLOBAL.coursework,
        max: 50,
      },
      {
        k: "Automation-style collaboration",
        v: m.automation,
        c: cm ? cm.automation : null,
        g: GLOBAL.automation,
        max: 60,
      },
    ];

    return h(
      "div",
      { style: { display: "grid", gap: 16 } },
      /* header + market picker */
      h(
        "div",
        {
          style: {
            padding: "8px 2px 0",
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "flex-end",
            justifyContent: "space-between",
          },
        },
        h(
          "div",
          null,
          h(
            Eyebrow,
            null,
            "Market profile \u00B7 October 2026 vs global benchmark",
          ),
          h(
            "h2",
            {
              style: {
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(24px,3.4vw,34px)",
                margin: "6px 0 0",
                color: C.ink,
              },
            },
            h(
              "span",
              {
                style: {
                  display: "inline-flex",
                  verticalAlign: "-3px",
                  marginRight: 10,
                },
              },
              h(CircleFlag, { id: m.id, size: 28 }),
            ),
            m.name,
            h(
              "span",
              {
                style: {
                  fontSize: 13,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 500,
                  color: CLUSTER_COLOR[cl],
                  background: CLUSTER_SOFT[cl],
                  borderRadius: 8,
                  padding: "4px 10px",
                  marginLeft: 12,
                  verticalAlign: "middle",
                },
              },
              cl,
            ),
          ),
        ),
        h(
          "div",
          { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))", gap: 12, maxWidth: 620 } },
          h(UI.Combobox, { label: "Market", value: m.id, options: marketOptions(null), placeholder: "Search markets", onChange: function (v) { setSelected(v); } }),
          h(UI.Combobox, { label: "Compare with", value: cmpId || "", placeholder: "Search markets",
            options: [{ value: "", label: "No comparison" }].concat(marketOptions(m.id)), onChange: function (v) { setCmp(v || null); } }),
        ),
      ),
      /* top stat row */
      h(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
            gap: 12,
          },
        },
        h(MiniStat, {
          label: "Adoption index",
          value: fmt(m.usageIdx, 2) + "\u00D7",
          note: "usage \u00F7 working-age pop. share",
        }),
        h(MiniStat, {
          label: "Share of global usage",
          value: fmt(m.usagePct, 2) + "%",
          note: "all Claude.ai conversations",
        }),
        h(MiniStat, {
          label: "Content creation",
          value: fmt(m.contentMay) + "%",
          note: h(DeltaPill, {
            v:
              m.contentApr != null
                ? +(m.contentMay - m.contentApr).toFixed(2)
                : null,
          }),
        }),
        h(MiniStat, {
          label: "Marketing artifacts",
          value: fmt(m.mktgArtifact) + "%",
          note: "global " + fmt(GLOBAL.mktgArtifact) + "%",
        }),
      ),
      /* profile bars vs global */
      h(
        Card,
        null,
        h(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            },
          },
          h(
            Eyebrow,
            null,
            cm
              ? "Marketing profile: head to head"
              : "Marketing profile vs global",
          ),
          cm &&
            h(
              "div",
              { style: { display: "flex", gap: 16, flexWrap: "wrap", fontSize: 13, color: C.ink } },
              h("span", { style: { display: "inline-flex", alignItems: "center", gap: 7 } },
                h("i", { style: { width: 18, height: 8, borderRadius: 4, background: CLUSTER_COLOR[cl] } }), m.name),
              h("span", { style: { display: "inline-flex", alignItems: "center", gap: 7 } },
                h("i", { style: { width: 18, height: 8, borderRadius: 4, boxSizing: "border-box", border: "2px solid " + CLUSTER_COLOR[ccl] } }), cm.name)),
        ),
        h(
          "div",
          { style: { display: "grid", gap: 13, marginTop: 14 } },
          metrics.map(function (a) {
            /* every row on one shared scale: value relative to the global
               level (tick = 1x global, bar end = 2.5x). Rows without a global
               value fall back to their own max. */
            var IDX_MAX = 2.5;
            var sc = function (x) {
              if (a.g) return Math.min(100, (x / a.g / IDX_MAX) * 100);
              return Math.min(100, (x / a.max) * 100);
            };
            var xg = function (x) {
              return a.g ? " \u00B7 " + (x / a.g).toFixed(1) + "\u00D7" : "";
            };
            return h(
              "div",
              {
                key: a.k,
                style: {
                  display: "grid",
                  gridTemplateColumns: "min(220px, 32%) minmax(0,1fr) max-content",
                  gap: 12,
                  alignItems: "center",
                },
              },
              h("span", { style: { fontSize: 12.5, color: C.ink } }, a.k),
              h(
                "div",
                {
                  style: {
                    position: "relative",
                    height: cm ? 18 : 10,
                    borderRadius: 6,
                    background: C.faint,
                  },
                },
                a.v != null &&
                  h("div", {
                    style: {
                      position: "absolute",
                      left: 0,
                      top: 0,
                      height: cm ? 8 : "100%",
                      width: sc(a.v) + "%",
                      borderRadius: 6,
                      background: CLUSTER_COLOR[cl],
                      opacity: 0.9,
                    },
                  }),
                cm &&
                  a.c != null &&
                  h("div", {
                    style: {
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      height: 8,
                      width: sc(a.c) + "%",
                      borderRadius: 6,
                      background: "transparent",
                      border: "2px solid " + CLUSTER_COLOR[ccl],
                      boxSizing: "border-box",
                      opacity: 0.85,
                    },
                  }),
                a.g != null &&
                  h("div", {
                    title: "Global " + a.g + "%",
                    style: {
                      position: "absolute",
                      top: -3,
                      bottom: -3,
                      left: (a.g ? 100 / IDX_MAX : sc(a.g)) + "%",
                      width: 2,
                      background: C.ink,
                      opacity: 0.55,
                    },
                  }),
              ),
              h(
                "span",
                {
                  style: {
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    color: C.muted,
                    textAlign: "right",
                    whiteSpace: "nowrap",
                    minWidth: "6.2em",
                  },
                },
                a.v == null ? (narrowProfile ? "n/p" : "not published") : fmt(a.v) + "%" + (narrowProfile ? "" : xg(a.v)),
                cm &&
                  h(
                    "span",
                    {
                      style: {
                        display: "block",
                        color: CLUSTER_COLOR[ccl],
                        opacity: 0.9,
                      },
                    },
                    a.c == null ? "n/p" : fmt(a.c) + "%" + (narrowProfile ? "" : xg(a.c)),
                  ),
              ),
            );
          }),
        ),
        h(
          "div",
          { style: { fontSize: 12, color: C.muted, marginTop: 12 } },
          cm
            ? "Filled bar = " +
                m.name +
                ", outlined bar = " +
                cm.name +
                ". Every bar is scaled against the global value: tick = global (1\u00D7), bar end = 2.5\u00D7."
            : 'Every bar is scaled against the global value: tick = global (1\u00D7), bar end = 2.5\u00D7, so bars compare across rows. "Not published" means the cell fell below the release\'s privacy thresholds.',
        ),
      ),
      /* Australia only: state-level breakdown (subregion data) */
      m.id === "AUS" &&
        h(
          Card,
          null,
          h(Eyebrow, null, "Australia: state breakdown \u00B7 October 2026"),
          h(
            "div",
            { style: { fontSize: 12.5, color: C.muted, marginTop: 6, lineHeight: 1.5 } },
            "Usage = each state's share of Australia's national usage. Content and promotional writing = share of that state's own conversations.",
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "min(150px, 30%) minmax(0,1fr) 46px 46px 46px",
                gap: 10,
                alignItems: "center",
                marginTop: 14,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: C.muted,
              },
            },
            h("span", null, "State"),
            h("span", null, ""),
            h("span", { style: { textAlign: "right" } }, "Content"),
            h("span", { style: { textAlign: "right" } }, "Promo"),
            h("span", { style: { textAlign: "right" } }, "Usage"),
          ),
          h(
            "div",
            { style: { display: "grid", gap: 9, marginTop: 8 } },
            DATA.auStates
              .slice()
              .sort(function (x, y) {
                return y.usage - x.usage;
              })
              .map(function (s) {
                var barMax = 26;
                return h(
                  "div",
                  {
                    key: s.id,
                    style: {
                      display: "grid",
                      gridTemplateColumns: "min(150px, 30%) minmax(0,1fr) 46px 46px 46px",
                      gap: 10,
                      alignItems: "center",
                    },
                  },
                  h("span", { style: { fontSize: 12.5, color: C.ink } }, s.name),
                  h(
                    "span",
                    { style: { position: "relative", display: "block", height: 8 } },
                    h("span", {
                      "aria-hidden": true,
                      style: { position: "absolute", inset: 0, borderRadius: 5, background: C.faint },
                    }),
                    h("span", {
                      "aria-hidden": true,
                      style: {
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: Math.min(100, (s.content / barMax) * 100) + "%",
                        borderRadius: 5,
                        background: CLUSTER_COLOR.Established,
                      },
                    }),
                    h("span", {
                      title: "National content: " + fmt(m.contentMay) + "%",
                      style: {
                        position: "absolute",
                        top: -2,
                        bottom: -2,
                        left: Math.min(100, (m.contentMay / barMax) * 100) + "%",
                        width: 2,
                        background: C.ink,
                        opacity: 0.5,
                      },
                    }),
                  ),
                  h(
                    "span",
                    { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: C.muted, textAlign: "right" } },
                    fmt(s.content),
                    "%",
                  ),
                  h(
                    "span",
                    { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: C.muted, textAlign: "right" } },
                    fmt(s.promo),
                    "%",
                  ),
                  h(
                    "span",
                    { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: C.ink, textAlign: "right" } },
                    fmt(s.usage),
                    "%",
                  ),
                );
              }),
          ),
          h(
            "div",
            { style: { fontSize: 12, color: C.muted, marginTop: 12 } },
            "Bar = content-creation share; tick = the national 21.3% benchmark.",
          ),
        ),
    );
  }

  /* =========================================================================
   * App: sticky header, tab nav, section router, footer
   * ======================================================================== */
  /* --- URL state: #overview, #roles, #output, #markets/JPN ---------------
   * Tabs and the selected market live in the hash so views can be shared,
   * survive a refresh, and the Back button steps through tabs. */
  var TAB_IDS = ["overview", "changes", "roles", "output", "markets"];
  var readHash = function () {
    var parts = (window.location.hash || "").replace("#", "").split("/");
    return {
      tab: TAB_IDS.indexOf(parts[0]) >= 0 ? parts[0] : "overview",
      market: /^[A-Z]{3}$/.test(parts[1] || "") ? parts[1] : null,
    };
  };

  var ChangesSection = window.AEIChanges(React);
  var UI = window.AEIUI(React);
  function marketOptions(skip) {
    return MARKETS.filter(function (a) { return a.id !== skip; }).slice().sort(function (a, b) { return a.name.localeCompare(b.name); })
      .map(function (a) { return { value: a.id, label: a.name, meta: a.id, icon: h(CircleFlag, { id: a.id, size: 18 }) }; });
  }
  function AdoptionBoard() {
    var rows = function (k) { return MARKETS.map(function (a) { return { id: a.id, name: a.name, score: a[k], icon: h(CircleFlag, { id: a.id, size: 18 }) }; }); };
    return h(UI.Leaderboard, { title: "Adoption ranking", collapsed: 8,
      description: "Adoption index: usage \u00F7 working-age population share. Arrows show places moved since May; switch to May to watch the order change.",
      format: function (v) { return fmt(v, 2) + "\u00D7"; },
      periods: [{ id: "oct", label: "October", rows: rows("usageIdx") }, { id: "may", label: "May", rows: rows("usageIdxApr") }] });
  }

  function App() {
    var initial = readHash();
    var tabPair = React.useState(initial.tab);
    var tab = tabPair[0],
      setTabState = tabPair[1];
    var marketPair = React.useState(initial.market || "AUS");
    var market = marketPair[0],
      setMarketState = marketPair[1];
    React.useEffect(function () {
      var onHash = function () {
        if (TAB_IDS.indexOf(window.location.hash.replace("#", "").split("/")[0]) < 0 && window.location.hash) return;
        var st = readHash();
        setTabState(st.tab);
        if (st.market) setMarketState(st.market);
      };
      window.addEventListener("hashchange", onHash);
      return function () {
        window.removeEventListener("hashchange", onHash);
      };
    }, []);
    React.useEffect(function () {
      var bar = document.querySelector(".apac-tabs"), on = bar && bar.querySelector('[aria-current="true"]');
      if (on) bar.scrollLeft = on.offsetLeft - bar.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2;
    }, [tab]);
    var setTab = function (t) {
      var next = t === "markets" ? "markets/" + market : t;
      if (window.location.hash !== "#" + next) window.location.hash = next;
      setTabState(t);
      window.scrollTo(0, 0);
    };
    var setMarket = function (id) {
      setMarketState(id);
      if (tab === "markets")
        history.replaceState(null, "", "#markets/" + id);
    };
    var goToMarket = function (id) {
      setMarketState(id);
      window.location.hash = "markets/" + id;
      setTabState("markets");
      window.scrollTo(0, 0);
    };
    var tabs = [
      { id: "overview", label: "Overview" },
      { id: "changes", label: "What changed" },
      { id: "roles", label: "Automation gradient" },
      { id: "output", label: "What gets made" },
      { id: "markets", label: "Market profiles" },
    ];

    return h(
      "div",
      {
        style: {
          minHeight: "100vh",
          background: C.paper,
          fontFamily: "'Space Grotesk', sans-serif",
          color: C.ink,
        },
      },
      h(
        "style",
        null,
        "* { box-sizing: border-box; }" +
          "button:focus-visible { outline: 2px solid " +
          C.ultra +
          "; outline-offset: 3px; border-radius: 6px; }" +
          "@media (max-width: 700px) { .apac-head > div:last-child { padding: 8px 0 8px !important; gap: 8px !important; } .apac-title { padding: 0 20px; } .apac-title > :first-child { display: none; } .apac-title h1 { font-size: 16px !important; } .apac-tabs { flex-wrap: nowrap !important; overflow-x: auto; width: 100%; padding: 2px 40px 4px 20px; scrollbar-width: none; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 20px, #000 calc(100% - 36px), transparent); mask-image: linear-gradient(90deg, transparent 0, #000 20px, #000 calc(100% - 36px), transparent); } .apac-tabs::-webkit-scrollbar { display: none; } .apac-tabs button { flex: none; min-height: 40px; } }" +
          "button { font-family: inherit; }" +
          ".role-row { background: transparent; }" +
          ".role-row:hover { background: " +
          C.faint +
          "; }" +
          "@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }",
      ),
      /* header */
      h(
        "header",
        {
          className: "apac-head",
          style: {
            position: "sticky",
            top: 0,
            zIndex: 20,
            background: "rgba(5,6,10,0.82)",
            backdropFilter: "blur(10px)",
            borderBottom: "1px solid " + C.line,
          },
        },
        h("div", {
          style: {
            height: 3,
            background:
              "linear-gradient(90deg, " + C.ultra + ", " + C.violet + ")",
          },
        }),
        h(
          "div",
          {
            style: {
              maxWidth: 1140,
              margin: "0 auto",
              padding: "14px 20px 12px",
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              alignItems: "center",
              justifyContent: "space-between",
            },
          },
          h(
            "div",
            { className: "apac-title" },
            h(
              Eyebrow,
              { color: C.ultra },
              "Anthropic Economic Index \u00B7 October 2026 data",
            ),
            h(
              "h1",
              {
                style: {
                  margin: 0,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: 19,
                  letterSpacing: "-0.01em",
                },
              },
              "Marketing \u00D7 AI ",
              h(
                "span",
                { style: { color: C.muted, fontWeight: 500 } },
                "/ the APAC view",
              ),
            ),
          ),
          h(
            "nav",
            {
              className: "apac-tabs",
              style: { display: "flex", gap: 6, flexWrap: "wrap" },
              "aria-label": "Dashboard sections",
            },
            tabs.map(function (s) {
              return h(
                "button",
                {
                  key: s.id,
                  "aria-current": tab === s.id ? "true" : undefined,
                  onClick: function () {
                    setTab(s.id);
                  },
                  style: {
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    padding: "7px 13px",
                    borderRadius: 999,
                    cursor: "pointer",
                    border: "1px solid " + (tab === s.id ? C.ink : C.line),
                    background: tab === s.id ? C.ink : C.panel,
                    color: tab === s.id ? C.onInk : C.muted,
                    transition: "all .15s ease",
                  },
                },
                s.label,
              );
            }),
          ),
        ),
      ),
      /* main / router */
      h(
        "main",
        {
          id: "dash-main",
          style: {
            maxWidth: 1140,
            margin: "0 auto",
            padding: "22px 20px 40px",
          },
        },
        tab === "overview" && h(OverviewSection, { goToMarket: goToMarket }),
        tab === "changes" && h(ChangesSection, CHANGES, h(AdoptionBoard, null)),
        tab === "roles" && h(AutomationSection, null),
        tab === "output" && h(OutputSection, { goToMarket: goToMarket }),
        tab === "markets" &&
          h(MarketProfileSection, { selected: market, setSelected: setMarket }),
      ),
      /* footer */
      h(
        "footer",
        { style: { borderTop: "1px solid " + C.line, background: C.paper } },
        h(
          "div",
          {
            style: {
              maxWidth: 1140,
              margin: "0 auto",
              padding: "20px",
              fontSize: 12,
              color: C.muted,
              lineHeight: 1.6,
            },
          },
          h("b", { style: { color: C.ink } }, "Read this carefully:"),
          " data covers Claude.ai chat & Cowork (Free/Pro/Max) only, not enterprise API usage or other AI tools. Occupation and topic labels are inferred from conversation content, not verified job titles. Time-saved figures are model estimates. Coverage: 18 APAC markets published (no China or Hong Kong data); some cells for Cambodia, Mongolia, Nepal and Sri Lanka fall below publication thresholds. Comparisons are October vs May 2026; the “What changed” tab shows every month in between. In October Anthropic began sampling chat and Cowork together, so a jump seen only in October may partly reflect that. Source: Anthropic Economic Index, release 2026-10 (v1.0, December 2026), CC-BY. ",
          h("a", { href: "data.csv", download: "apac-ai-marketing.csv", style: { color: C.ultra } }, "Download the data (CSV)"),
          ". Built by ",
          h("a", { href: "/", style: { color: C.ultra } }, "Stef With"),
          ".",
        ),
      ),
    );
  }

  /* --- Mount --------------------------------------------------------------- */
  ReactDOM.createRoot(document.getElementById("root")).render(h(App, null));
})();
