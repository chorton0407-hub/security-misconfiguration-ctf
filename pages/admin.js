import { useState } from "react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResponse(null);

    try {
      const res = await fetch(`/api/flag?password=${encodeURIComponent(password)}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setResponse(data);
      }
    } catch (err) {
      setError("Network error");
    }
  };

  return (
    <main
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: "600px",
        margin: "40px auto",
        padding: "0 16px"
      }}
    >
      <h1>Admin Panel</h1>
      <p>
        Only administrators with the correct password can access the secret flag.
      </p>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <label style={{ display: "block", marginBottom: "8px" }}>
          Admin Password:
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: "8px",
            width: "100%",
            maxWidth: "300px",
            marginBottom: "12px",
            boxSizing: "border-box"
          }}
        />
        <br />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            cursor: "pointer",
            borderRadius: "4px",
            border: "1px solid #333",
            backgroundColor: "#f0f0f0"
          }}
        >
          Submit
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: "16px" }}>
          <strong>Error:</strong> {error}
        </p>
      )}

      {response && (
        <div
          style={{
            marginTop: "24px",
            padding: "16px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            background: "#f9f9f9"
          }}
        >
          <h2>Flag</h2>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              margin: 0
            }}
          >
{response.flag}
          </pre>
        </div>
      )}
    </main>
  );
}