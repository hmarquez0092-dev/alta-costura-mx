import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSite } from "@/context/SiteContext";
import { checkSession, getToken, login, saveSettings, setToken } from "@/lib/api";

const FIELDS = [
  ["whatsapp", "WhatsApp", "Sólo dígitos con lada internacional, p. ej. 5212221234567"],
  ["email", "Correo electrónico", "contacto@dominio.com"],
  ["address", "Ciudad / dirección", "Ciudad, estado"],
  ["instagram", "Instagram", "https://www.instagram.com/…"],
  ["facebook", "Facebook", "https://www.facebook.com/…"],
  ["tiktok", "TikTok", "https://www.tiktok.com/@…"],
  ["youtube", "YouTube", "https://www.youtube.com/@…"],
  ["x", "X", "https://x.com/…"],
  ["other_name", "Otra red — nombre", "p. ej. Pinterest"],
  ["other_url", "Otra red — URL", "https://…"],
];

const Login = ({ onDone }) => {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr("");
    try { setToken(await login(pw)); onDone(); } catch { setErr("Contraseña incorrecta"); }
    setBusy(false);
  };
  return (
    <form onSubmit={submit} className="mx-auto mt-24 max-w-sm" data-testid="admin-login-form">
      <h1 className="display text-5xl">Acceso</h1>
      <label htmlFor="admin-pw" className="eyebrow mt-14 block text-stone/80">Contraseña</label>
      <input id="admin-pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} className="field" autoComplete="current-password" data-testid="admin-login-password-input" />
      {err && <p role="alert" className="mt-3 text-sm text-[#E08B7B]" data-testid="admin-login-error">{err}</p>}
      <button type="submit" disabled={busy || !pw} className="hair-link eyebrow mt-10 text-champagne disabled:opacity-40" data-testid="admin-login-submit-btn"><span className="dash" />Entrar</button>
    </form>
  );
};

const SettingsForm = ({ onLogout }) => {
  const { settings, setSettings } = useSite();
  const [form, setForm] = useState(settings);
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  useEffect(() => setForm(settings), [settings]);

  const save = async (e) => {
    e.preventDefault();
    setMsg("");
    const wa = form.whatsapp.trim();
    if (wa && (!/^\d+$/.test(wa) || wa.length < 10)) { setErrors({ whatsapp: "Número inválido" }); return; }
    setErrors({});
    try {
      const saved = await saveSettings(form);
      setSettings(saved);
      setMsg("Ajustes guardados");
    } catch (err) {
      if (err.response?.status === 401) { onLogout(); return; }
      const d = err.response?.data?.detail;
      if (d?.field) setErrors({ [d.field]: d.message });
      else setMsg("No se pudo guardar. Intenta de nuevo.");
    }
  };

  return (
    <form onSubmit={save} className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2" data-testid="admin-settings-form" noValidate>
      {FIELDS.map(([k, label, ph]) => (
        <div key={k}>
          <label htmlFor={`set-${k}`} className="eyebrow block text-stone/80">{label}</label>
          <input id={`set-${k}`} value={form[k] || ""} onChange={(e) => setForm({ ...form, [k]: e.target.value })} placeholder={ph} className="field" inputMode={k === "whatsapp" ? "numeric" : undefined} data-testid={`admin-input-${k}`} />
          {errors[k] && <p role="alert" className="mt-2 text-sm text-[#E08B7B]" data-testid={`admin-error-${k}`}>{errors[k]}</p>}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-10 md:col-span-2">
        <button type="submit" className="hair-link eyebrow text-champagne" data-testid="admin-settings-save-btn"><span className="dash" />Guardar ajustes</button>
        <p aria-live="polite" className="text-sm text-stone" data-testid="admin-settings-status">{msg}</p>
      </div>
      <p className="text-xs text-stone/60 md:col-span-2">Los campos vacíos ocultan su enlace en el sitio público.</p>
    </form>
  );
};

export default function Admin() {
  const [authed, setAuthed] = useState(null);
  useEffect(() => {
    document.title = "Ajustes — René Fosado México";
    if (!getToken()) { setAuthed(false); return; }
    checkSession().then(() => setAuthed(true)).catch(() => { setToken(null); setAuthed(false); });
  }, []);
  const logout = () => { setToken(null); setAuthed(false); };

  return (
    <div className="min-h-screen bg-ink px-5 pb-32 text-ivory md:px-10 lg:px-[8vw]" data-testid="admin-page">
      <header className="flex items-center justify-between py-6">
        <Link to="/" className="eyebrow hair-link" data-testid="admin-home-link">René Fosado México — volver al sitio</Link>
        {authed && <button type="button" onClick={logout} className="eyebrow hair-link" data-testid="admin-logout-btn">Cerrar sesión</button>}
      </header>
      {authed === false && <Login onDone={() => setAuthed(true)} />}
      {authed && (
        <>
          <p className="eyebrow mt-16 text-champagne/80">Panel de administración</p>
          <h1 className="display mt-6 text-5xl lg:text-6xl">Ajustes de contacto y redes</h1>
          <SettingsForm onLogout={logout} />
        </>
      )}
    </div>
  );
}
