/**
 * Template variable definitions for each short version.
 *
 * Each template defines:
 *  - name / description: human-readable metadata
 *  - variables: ordered list of { name, type, description, default }
 */

export const TEMPLATES = {
  v1: {
    name: "Hero Stats",
    description:
      "3-line headline with accent color, sub-headline, eyebrow badge, 4 stat cards, 3 feature strips, and CTA.",
    variables: [
      // Eyebrow
      {
        name: "eyebrow_text",
        type: "string",
        description: "Badge text above the headline (uppercase pill)",
        default: "Semiconductor Facility Intelligence",
      },
      // Headline — three lines, line 2 gets the gradient accent
      {
        name: "headline_line_1",
        type: "string",
        description: "Headline line 1 (white)",
        default: "Your Fab.",
      },
      {
        name: "headline_line_2",
        type: "string",
        description: "Headline line 2 (gradient accent color)",
        default: "Connected.",
      },
      {
        name: "headline_line_3",
        type: "string",
        description: "Headline line 3 (white)",
        default: "Auto-Designed.",
      },
      // Sub-headline
      {
        name: "sub_headline",
        type: "string",
        description: "Supporting paragraph below the headline",
        default:
          "Real-time utility management for semiconductor manufacturing facilities.",
      },
      // 4 stat cards — number + label
      {
        name: "stat_1_number",
        type: "string",
        description: "Stat card 1 — large number",
        default: "99.9%",
      },
      {
        name: "stat_1_label",
        type: "string",
        description: "Stat card 1 — label below number",
        default: "Uptime Tracking",
      },
      {
        name: "stat_2_number",
        type: "string",
        description: "Stat card 2 — large number",
        default: "5x",
      },
      {
        name: "stat_2_label",
        type: "string",
        description: "Stat card 2 — label below number",
        default: "Faster POC Reviews",
      },
      {
        name: "stat_3_number",
        type: "string",
        description: "Stat card 3 — large number",
        default: "700+",
      },
      {
        name: "stat_3_label",
        type: "string",
        description: "Stat card 3 — label below number",
        default: "Assets Mapped",
      },
      {
        name: "stat_4_number",
        type: "string",
        description: "Stat card 4 — large number",
        default: "24/7",
      },
      {
        name: "stat_4_label",
        type: "string",
        description: "Stat card 4 — label below number",
        default: "Live Monitoring",
      },
      // 3 feature strip items
      {
        name: "feature_1",
        type: "string",
        description: "Feature strip item 1",
        default: "Utility Point-of-Connection Management",
      },
      {
        name: "feature_2",
        type: "string",
        description: "Feature strip item 2",
        default: "Real-Time Power Network Visualization",
      },
      {
        name: "feature_3",
        type: "string",
        description: "Feature strip item 3",
        default: "Fault Current & Redundancy Analysis",
      },
      // CTA
      {
        name: "cta_text",
        type: "string",
        description: "Call-to-action button text",
        default: "Learn More",
      },
      {
        name: "cta_url",
        type: "string",
        description: "URL shown below CTA button",
        default: "basesite.com/facilityconnect",
      },
    ],
  },

  v2: {
    name: "Problem / Solution",
    description:
      "Provocation question, side-by-side Before/After comparison panels (4 items each), answer headline, and CTA.",
    variables: [
      // Provocation
      {
        name: "provocation_text",
        type: "string",
        description: "Main provocation question (plain text portion)",
        default: "Still tracking utilities in",
      },
      {
        name: "provocation_highlight",
        type: "string",
        description: "Red-highlighted word(s) at the end of the question",
        default: "spreadsheets?",
      },
      // Before panel (4 items)
      {
        name: "before_1",
        type: "string",
        description: "Before panel — pain point 1",
        default: "Manual POC tracking",
      },
      {
        name: "before_2",
        type: "string",
        description: "Before panel — pain point 2",
        default: "Disconnected data silos",
      },
      {
        name: "before_3",
        type: "string",
        description: "Before panel — pain point 3",
        default: "Weeks to find faults",
      },
      {
        name: "before_4",
        type: "string",
        description: "Before panel — pain point 4",
        default: "No single source of truth",
      },
      // After panel (4 items)
      {
        name: "after_1",
        type: "string",
        description: "After panel — benefit 1",
        default: "Live utility dashboards",
      },
      {
        name: "after_2",
        type: "string",
        description: "After panel — benefit 2",
        default: "Unified power network",
      },
      {
        name: "after_3",
        type: "string",
        description: "After panel — benefit 3",
        default: "Instant fault analysis",
      },
      {
        name: "after_4",
        type: "string",
        description: "After panel — benefit 4",
        default: "Auto-designed layouts",
      },
      // Answer headline
      {
        name: "answer_white",
        type: "string",
        description: "Answer headline — white text portion",
        default: "There's a",
      },
      {
        name: "answer_gradient",
        type: "string",
        description: "Answer headline — gradient accent portion",
        default: "better way.",
      },
      // CTA
      {
        name: "cta_text",
        type: "string",
        description: "Call-to-action button text",
        default: "See FacilityConnect",
      },
      {
        name: "cta_url",
        type: "string",
        description: "URL shown below CTA button",
        default: "basesite.com/facilityconnect",
      },
    ],
  },

  v3: {
    name: "Big Number",
    description:
      "Animated counter hero number, label, sublabel, 3 mini stat cards, 3 capability rows, value proposition, and CTA.",
    variables: [
      // Big number
      {
        name: "big_number",
        type: "number",
        description:
          "Hero counter target — animates from 0 to this value on load",
        default: 707,
      },
      {
        name: "big_label",
        type: "string",
        description: "Label directly below the big number",
        default: "Assets Mapped. One Platform.",
      },
      {
        name: "big_sublabel",
        type: "string",
        description: "Supporting paragraph below the label",
        default:
          "Every motor, transformer, panel, and cable in your fab — connected and traceable in real time.",
      },
      // 3 mini stat cards
      {
        name: "mini_stat_1_number",
        type: "string",
        description: "Mini stat card 1 — number",
        default: "5",
      },
      {
        name: "mini_stat_1_label",
        type: "string",
        description: "Mini stat card 1 — label",
        default: "Failure Modes",
      },
      {
        name: "mini_stat_2_number",
        type: "string",
        description: "Mini stat card 2 — number",
        default: "99.9%",
      },
      {
        name: "mini_stat_2_label",
        type: "string",
        description: "Mini stat card 2 — label",
        default: "Uptime",
      },
      {
        name: "mini_stat_3_number",
        type: "string",
        description: "Mini stat card 3 — number",
        default: "24/7",
      },
      {
        name: "mini_stat_3_label",
        type: "string",
        description: "Mini stat card 3 — label",
        default: "Monitoring",
      },
      // 3 capabilities
      {
        name: "cap_1_title",
        type: "string",
        description: "Capability row 1 — title",
        default: "Fault Current Analysis",
      },
      {
        name: "cap_1_desc",
        type: "string",
        description: "Capability row 1 — description",
        default: "5 failure modes mapped per asset",
      },
      {
        name: "cap_2_title",
        type: "string",
        description: "Capability row 2 — title",
        default: "Live Power Network View",
      },
      {
        name: "cap_2_desc",
        type: "string",
        description: "Capability row 2 — description",
        default: "BFS radial traversal, real-time topology",
      },
      {
        name: "cap_3_title",
        type: "string",
        description: "Capability row 3 — title",
        default: "Redundancy Validation",
      },
      {
        name: "cap_3_desc",
        type: "string",
        description: "Capability row 3 — description",
        default: "Upstream path tracing for every POC",
      },
      // Value prop
      {
        name: "value_prop_prefix",
        type: "string",
        description: "Value proposition — plain text before gradient",
        default: "From EasyPower export to",
      },
      {
        name: "value_prop_gradient",
        type: "string",
        description: "Value proposition — gradient accent text",
        default: "full fab visibility",
      },
      {
        name: "value_prop_suffix",
        type: "string",
        description: "Value proposition — plain text after gradient",
        default: "— in hours, not months.",
      },
      // CTA
      {
        name: "cta_text",
        type: "string",
        description: "Call-to-action button text",
        default: "Explore the Platform",
      },
      {
        name: "cta_url",
        type: "string",
        description: "URL shown below CTA button",
        default: "basesite.com/facilityconnect",
      },
    ],
  },

  v4: {
    name: "Testimonial",
    description:
      "Large quote with highlighted phrases, attribution (initials + name + role), 4 impact stat cards, tagline, and CTA.",
    variables: [
      // Quote
      {
        name: "quote_before_highlight_1",
        type: "string",
        description: "Quote text before the first highlighted phrase",
        default: "We went from",
      },
      {
        name: "quote_highlight_1",
        type: "string",
        description: "First highlighted phrase in the quote (gradient)",
        default: "three weeks",
      },
      {
        name: "quote_between_highlights",
        type: "string",
        description: "Quote text between the two highlighted phrases",
        default: "of manual fault tracing to",
      },
      {
        name: "quote_highlight_2",
        type: "string",
        description: "Second highlighted phrase in the quote (gradient)",
        default: "instant visibility",
      },
      {
        name: "quote_after_highlight_2",
        type: "string",
        description: "Quote text after the second highlighted phrase",
        default: "across every utility system in the fab.",
      },
      // Attribution
      {
        name: "attr_initials",
        type: "string",
        description: "Avatar circle initials (1-2 chars)",
        default: "SE",
      },
      {
        name: "attr_name",
        type: "string",
        description: "Attribution name / title",
        default: "Senior Facility Engineer",
      },
      {
        name: "attr_role",
        type: "string",
        description: "Attribution role / organization",
        default: "Semiconductor Manufacturing, 300mm Fab",
      },
      // 4 impact stats
      {
        name: "impact_1_number",
        type: "string",
        description: "Impact stat 1 — number",
        default: "3wk",
      },
      {
        name: "impact_1_label",
        type: "string",
        description: "Impact stat 1 — label",
        default: "→ Minutes",
      },
      {
        name: "impact_2_number",
        type: "string",
        description: "Impact stat 2 — number",
        default: "707",
      },
      {
        name: "impact_2_label",
        type: "string",
        description: "Impact stat 2 — label",
        default: "Assets Connected",
      },
      {
        name: "impact_3_number",
        type: "string",
        description: "Impact stat 3 — number",
        default: "100%",
      },
      {
        name: "impact_3_label",
        type: "string",
        description: "Impact stat 3 — label",
        default: "POC Coverage",
      },
      {
        name: "impact_4_number",
        type: "string",
        description: "Impact stat 4 — number",
        default: "5x",
      },
      {
        name: "impact_4_label",
        type: "string",
        description: "Impact stat 4 — label",
        default: "Faster Reviews",
      },
      // CTA tagline
      {
        name: "cta_tagline_prefix",
        type: "string",
        description: "Tagline above CTA — plain text portion",
        default: "See why fab teams choose",
      },
      {
        name: "cta_tagline_gradient",
        type: "string",
        description: "Tagline above CTA — gradient accent portion",
        default: "FacilityConnect",
      },
      // CTA
      {
        name: "cta_text",
        type: "string",
        description: "Call-to-action button text",
        default: "Request a Demo",
      },
      {
        name: "cta_url",
        type: "string",
        description: "URL shown below CTA button",
        default: "basesite.com/facilityconnect",
      },
    ],
  },
};
