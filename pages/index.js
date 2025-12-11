export default function Home() {
  return (
    <main
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: "600px",
        margin: "40px auto",
        padding: "0 16px"
      }}
    >
      <h1>Security Misconfiguration CTF</h1>
      <p>
        Your goal is to find a misconfiguration on this site and retrieve the
        hidden flag.
      </p>

      <h2>Scenario</h2>
      <p>
        A junior developer deployed this app in a hurry. Something about the
        configuration isn&apos;t quite right...
      </p>

      <ul>
        <li>No brute force is required.</li>
        <li>No SQL injection or XSS.</li>
        <li>Just misconfigured security.</li>
      </ul>

      <p>
        Once you find the right information, you&apos;ll probably want to visit
        the <code>/admin</code> panel.
      </p>

      <p style={{ marginTop: "24px", fontSize: "0.9rem", color: "#666" }}>
        Hint: Developers sometimes leave sensitive configuration or backup files
        where they shouldn&apos;t be.
      </p>
    </main>
  );
}