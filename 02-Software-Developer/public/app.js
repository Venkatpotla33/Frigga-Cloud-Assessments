let token = localStorage.getItem("pipelineToken");
let isRegister = false;
let editingId = null;
const $ = (s) => document.querySelector(s);
const authForm = $("#authForm");

async function api(path, options = {}) {
  const res = await fetch(path, { ...options, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) } });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}
function showDashboard(show) { $("#auth").hidden = show; $("#dashboard").hidden = !show; $("#logout").hidden = !show; if (show) refresh(); }
$("#authToggle").onclick = () => { isRegister = !isRegister; $("#authTitle").textContent = isRegister ? "Create account" : "Sign in"; authForm.elements.name.hidden = !isRegister; $("#authToggle").textContent = isRegister ? "Already have an account?" : "Create an account"; };
authForm.onsubmit = async (event) => { event.preventDefault(); $("#authError").textContent = ""; const body = Object.fromEntries(new FormData(authForm)); try { const data = await api(`/api/auth/${isRegister ? "register" : "login"}`, { method:"POST", body:JSON.stringify(body) }); token = data.token; localStorage.setItem("pipelineToken", token); showDashboard(true); } catch (error) { $("#authError").textContent = error.message; } };
$("#logout").onclick = () => { token = null; localStorage.removeItem("pipelineToken"); showDashboard(false); };
$("#search").oninput = refresh;
$("#statusFilter").onchange = refresh;
$("#add").onclick = () => { editingId = null; $("#applicationForm").reset(); $("#formTitle").textContent = "Add application"; $("#formDialog").showModal(); };
$("#cancelForm").onclick = () => $("#formDialog").close();
$("#applicationForm").onsubmit = async (event) => { event.preventDefault(); $("#formError").textContent = ""; const body = Object.fromEntries(new FormData(event.currentTarget)); try { await api(editingId ? `/api/applications/${editingId}` : "/api/applications", { method:editingId ? "PUT":"POST", body:JSON.stringify(body) }); $("#formDialog").close(); refresh(); } catch (error) { $("#formError").textContent = error.message; } };

async function refresh() {
  try {
    const status = $("#statusFilter").value;
    const search = $("#search").value;
    const [list, summary] = await Promise.all([api(`/api/applications?status=${encodeURIComponent(status)}&search=${encodeURIComponent(search)}`), api("/api/applications/stats/summary")]);
    $("#stats").innerHTML = Object.entries(summary.stats).map(([key,value]) => `<div class="stat"><span>${key}</span><strong>${value}</strong></div>`).join("");
    $("#rows").innerHTML = list.applications.map(row => `<tr><td>${esc(row.company)}</td><td>${esc(row.role)}</td><td>${esc(row.status)}</td><td>${esc(row.appliedDate)}</td><td>${esc(row.location)}</td><td class="actions"><button data-edit="${row.id}">Edit</button><button data-delete="${row.id}">Delete</button></td></tr>`).join("");
    $("#empty").hidden = list.applications.length > 0;
  } catch (error) {
    if (error.message.includes("Authentication")) { token = null; showDashboard(false); }
  }
}
function esc(value) { return String(value || "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" }[c])); }
$("#rows").onclick = async (event) => { const edit = event.target.dataset.edit; const del = event.target.dataset.delete; if (edit) { const data = await api(`/api/applications`); const row = data.applications.find(x => x.id === edit); editingId = edit; for (const [key,value] of Object.entries(row)) if ($("#applicationForm").elements[key]) $("#applicationForm").elements[key].value = value ?? ""; $("#formTitle").textContent = "Edit application"; $("#formDialog").showModal(); } if (del && confirm("Delete this application?")) { await api(`/api/applications/${del}`, { method:"DELETE" }); refresh(); } };
showDashboard(Boolean(token));
