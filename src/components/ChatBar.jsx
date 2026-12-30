import { useState } from "react";
import { Plus, Mic, Send, ChevronDown } from "lucide-react";

export default function ChatBar() {
  const [msg, setMsg] = useState("");

  return (
    <div className="chat-bar" style={s.bar}>
      <div style={s.inner}>
        <div style={s.inputRow}>
          <input
            className="text-input"
            style={s.input}
            placeholder="Ask about today’s news…"
            value={msg}
            onChange={e => setMsg(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") setMsg(""); }}
          />
          {msg && (
            <button style={s.sendBtn} onClick={() => setMsg("")}>
              <Send size={14} color="#fff" />
            </button>
          )}
        </div>
        <div style={s.actions}>
          <div style={s.iconBtn}><Plus size={15} color="#666" /></div>
          <div style={s.modelBtn}>
            Smart <ChevronDown size={12} />
          </div>
          <div style={s.spacer} />
          <div style={s.iconBtn}><Mic size={15} color="#666" /></div>
        </div>
      </div>
    </div>
  );
}

const s = {
  bar: { flexShrink: 0 },
  inner: { background: "#fff", border: "1px solid #cfd5c4", borderRadius: 26, padding: "12px 18px 10px", boxShadow: "0 2px 10px rgba(36,48,80,.05)", width: "100%", maxWidth: 860, margin: "0 auto" },
  inputRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 8 },
  input: { flex: 1, background: "none", border: "none", outline: "none", minWidth: 0, fontFamily: "inherit", color: "#333" },
  sendBtn: { width: 28, height: 28, borderRadius: "50%", background: "#1a1a1a", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 },
  actions: { display: "flex", alignItems: "center", gap: 7 },
  iconBtn: { width: 28, height: 28, borderRadius: "50%", background: "#f6f8f1", border: "1px solid #ddd", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
  modelBtn: { background: "#f6f8f1", border: "1px solid #ddd", borderRadius: 20, padding: "4px 11px", fontSize: 13, color: "#555", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit" },
  spacer: { flex: 1 },
};