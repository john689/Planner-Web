import { useState } from "react";

type HelloResponse = { message: string };

export default function App() {
  const [msg, setMsg] = useState<string>("");
  const [err, setErr] = useState<string>("");

  async function callApi() {
    setErr("");
    setMsg("");

    try {
      const res = await fetch("https://localhost:7238/api/hello");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = (await res.json()) as HelloResponse;
      setMsg(data.message);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    }
  }

  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1>Planner</h1>
      <button onClick={callApi}>Call API</button>

      {msg && <p>API says: {msg}</p>}
      {err && <p style={{ color: "crimson" }}>Error: {err}</p>}
    </div>
  );
}
