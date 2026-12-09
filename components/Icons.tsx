const base = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

export const PhoneIcon = () => (
  <svg {...base}><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" /></svg>
);
export const MailIcon = () => (
  <svg {...base}><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.2L4 7.3V17h16V7.3z" /></svg>
);
export const FacebookIcon = () => (
  <svg {...base}><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4a22 22 0 00-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4V13h2.7v8z" /></svg>
);
export const PinIcon = () => (
  <svg {...base}><path d="M12 2a7 7 0 017 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 017-7zm0 4.5A2.5 2.5 0 1012 11.5 2.5 2.5 0 0012 6.5z" /></svg>
);
export const QuoteIcon = () => (
  <svg {...base} viewBox="0 0 32 32"><path d="M13 8C7.5 9.6 4 13.6 4 19.3V25h9v-9H8.6c.4-2.9 2.3-4.9 5.4-6zm15 0c-5.5 1.6-9 5.6-9 11.3V25h9v-9h-4.4c.4-2.9 2.3-4.9 5.4-6z" /></svg>
);
export const SunIcon = () => (
  <svg {...base}><path d="M12 7a5 5 0 110 10 5 5 0 010-10zm0-5l1 3h-2zm0 20l-1-3h2zM2 12l3-1v2zm20 0l-3 1v-2zM4.9 4.9l2.8 1.4-1.4 1.4zm14.2 14.2l-2.8-1.4 1.4-1.4zM4.9 19.1l1.4-2.8 1.4 1.4zM19.1 4.9l-1.4 2.8-1.4-1.4z" /></svg>
);
