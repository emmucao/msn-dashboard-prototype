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
              <Send size={14} color="#fffbf3" />
            </button>
          )}
        </div>
        <div style={s.actions}>
          <div style={s.iconBtn}><Plus size={15} color="#6b6056" /></div>
          <div style={s.modelBtn}>
            Smart <ChevronDown size={12} />
          </div>
          <div style={s.spacer} />
          <div style={s.iconBtn}><Mic size={15} color="#6b6056" /></div>
        </div>
      </div>
    </div>
  );
}

const s = {
  bar: { flexShrink: 0 },
  inner: { background: "#fffefb", border: "1px solid #dcd3c2", borderRadius: 26, padding: "12px 18px 10px", boxShadow: "0 2px 10px rgba(74,58,40,.06)", width: "100%", maxWidth: 860, margin: "0 auto" },
  inputRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 8 },
  input: { flex: 1, background: "none", border: "none", outline: "none", minWidth: 0, fontFamily: "inherit", color: "#3a332e" },
  sendBtn: { width: 28, height: 28, borderRadius: "50%", background: "#4a413b", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 },
  actions: { display: "flex", alignItems: "center", gap: 7 },
  iconBtn: { width: 28, height: 28, borderRadius: "50%", background: "#f6f2ea", border: "1px solid #e2dbcc", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
  modelBtn: { background: "#f6f2ea", border: "1px solid #e2dbcc", borderRadius: 20, padding: "4px 11px", fontSize: 13, color: "#5d524b", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit" },
  spacer: { flex: 1 },
};