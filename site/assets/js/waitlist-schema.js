/* CuttrLabs waitlist questions.
   Based on the original Tally flow with current programme and waitlist interests.
   `when(a)` decides if a step is shown, given the answers so far. */
window.CUTTR_WAITLIST = {
  steps: [
    { id: "name", type: "text", required: true,
      title: "How do we address you?", placeholder: "Your name", autocomplete: "name" },

    { id: "role", type: "single", required: true,
      title: "Which best describes you?",
      options: [
        { value: "investor", label: "I'm an investor" },
        { value: "student", label: "I'm a student" },
        { value: "parent", label: "I'm a parent enrolling my child" },
        { value: "school", label: "I represent a school or university" },
        { value: "following", label: "I'm just following along" },
        { value: "other", label: "Other" }
      ] },

    { id: "school", type: "text", required: true,
      when: a => ["student", "parent", "school"].includes(a.role),
      title: "Let us know your school's full name.",
      note: "Cûttr will only provide its agentic education experience to registered institutions.",
      placeholder: "School or university name", autocomplete: "organization" },

    { id: "jobTitle", type: "single", required: true,
      when: a => a.role === "school",
      title: "Describe your job title.",
      options: [
        { value: "principal", label: "Principal" },
        { value: "vice-principal", label: "Vice Principal" },
        { value: "hod", label: "Head of Department" },
        { value: "other", label: "Other" }
      ] },

    { id: "relation", type: "text", required: true,
      when: a => a.role === "school" && a.jobTitle === "other",
      title: "Describe your relation to the institution.",
      placeholder: "Teacher / Professor / Educator" },

    { id: "capacity", type: "number", required: true,
      when: a => a.role === "school",
      title: "Let us know your current student capacity.",
      note: "Cûttr would love to know how many students will benefit.",
      placeholder: "1000" },

    { id: "email", type: "email", required: true,
      title: "Your email address.", placeholder: "name@example.com", autocomplete: "email" },

    { id: "meeting", type: "single", required: true,
      /* Tally asks investors only. The site's "Book a call" buttons also open this step (intent=call). */
      when: (a, ctx) => a.role === "investor" || ctx.intent === "call",
      title: "Would you like us to schedule a meeting with you?",
      options: [ { value: "yes", label: "Yes" }, { value: "no", label: "No" } ] },

    { id: "timing", type: "text", required: true,
      when: a => a.meeting === "yes",
      title: "What time suits you best?",
      note: "Give us a day and a time window, with your time zone.",
      placeholder: "Weekdays, 5:00 pm – 6:00 pm IST" },

    { id: "country", type: "single", required: true,
      title: "Which country are you based in?",
      options: [
        { value: "IN", label: "India" },
        { value: "SG", label: "Singapore" },
        { value: "GB", label: "United Kingdom" },
        { value: "US", label: "United States of America" },
        { value: "AU", label: "Australia" },
        { value: "NZ", label: "New Zealand" },
        { value: "ROW", label: "Rest of the world" }
      ] },

    { id: "countryOther", type: "text", required: true,
      when: a => a.country === "ROW",
      title: "Tell us where you are from.", placeholder: "Sri Lanka", autocomplete: "country-name" },

    { id: "programmes", type: "multi", required: true,
      when: a => ["student", "parent", "school"].includes(a.role),
      title: "Which programmes would you be interested in?",
      hint: "Choose as many as you like",
      options: [
        { value: "jr", label: "CuttrJR (young explorers)" },
        { value: "talkx", label: "CuttrTalkX (speaking)" },
        { value: "raga", label: "CuttrRAGA (music)" },
        { value: "high", label: "CuttrHIGH (6th to 12th grade) · Coming soon" },
        { value: "uni", label: "CuttrUNI (university) · Coming soon" }
      ] },

    { id: "plan", type: "single", required: true,
      when: a => a.role === "school",
      title: "Which upcoming plan interests you?",
      options: [
        { value: "basic", label: "Learner · Coming soon" },
        { value: "architect", label: "Architect · Coming soon" },
        { value: "innovator", label: "Innovator · Coming soon" },
        { value: "undecided", label: "Current programmes only" }
      ] },

    { id: "launch", type: "single", required: true,
      title: "Be part of Cûttr's launch?",
      note: "Stay tuned for launch news, messages and an exclusive invitation when Cûttr goes live.",
      options: [ { value: "accept", label: "I accept" }, { value: "decline", label: "I don't accept" } ] },

    { id: "newsletter", type: "single", required: true, submit: true,
      title: "Subscribe to our newsletter for Cûttr's latest developments?",
      legal: 'By subscribing, you agree to our <a href="/privacy/">Privacy Policy</a>.',
      options: [ { value: "yes", label: "Yes" }, { value: "no", label: "No" } ] }
  ]
};
