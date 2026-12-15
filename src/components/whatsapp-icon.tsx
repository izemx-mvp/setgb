export function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3a9 9 0 0 0-7.7 13.65L3 21l4.5-1.25A9 9 0 1 0 12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 7.6c.3 0 .5.1.6.4l.7 1.6c.1.3 0 .5-.2.7l-.6.7c.7 1.3 1.6 2.2 3 2.9l.7-.8c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.6-.1 1.3-1.200 2-2.300 1.900-3.300-.4-6.100-3.200-6.500-6.300-.1-1.200.7-2.300 1.900-2.300Z"
        fill="currentColor"
      />
    </svg>
  );
}
