/* ===== Shared code: storage, categories, helpers (loaded by every page) ===== */
const CATS = {
  Salary:"income", Freelance:"income",
  Rent:"needs", Food:"needs", Transport:"needs", Bills:"needs",
  Shopping:"wants", Fun:"wants", Subscriptions:"wants",
  Savings:"savings"
};

function getTx(){ return JSON.parse(localStorage.getItem("tx") || "[]"); }
function saveTx(list){ localStorage.setItem("tx", JSON.stringify(list)); }
function getRule(){ return JSON.parse(localStorage.getItem("rule") || '{"needs":50,"wants":30,"savings":20}'); }
function saveRule(r){ localStorage.setItem("rule", JSON.stringify(r)); }

function money(n){ return n.toLocaleString("en-US",{maximumFractionDigits:0}) + " EGP"; }
function today(){ return new Date().toISOString().slice(0,10); }
function thisMonth(){ return today().slice(0,7); }
function inMonth(list, month){ return list.filter(t => t.date.slice(0,7) === month); }
function total(list, type){ return list.filter(t => t.type === type).reduce((s,t) => s + t.amount, 0); }

// builds one <li> for a transaction; onDelete is optional
function txItem(t, onDelete){
  const li = document.createElement("li"); li.className = "tx";
  const left = document.createElement("div");

  const badge = document.createElement("span");
  badge.className = "tx-cat"; badge.textContent = t.category;

  const name = document.createElement("b"); name.textContent = t.text;
  const meta = document.createElement("small");
  meta.append(badge, t.date);

  left.append(name, meta);

  const right = document.createElement("div");
  right.style.cssText = "display:flex;align-items:center;gap:10px;flex-shrink:0";
  const amt = document.createElement("b");
  amt.className = t.type;
  amt.style.cssText = "font-size:15px;font-weight:700;letter-spacing:-0.2px";
  amt.textContent = (t.type === "income" ? "+" : "−") + money(t.amount);
  right.append(amt);

  if (onDelete){
    const b = document.createElement("button");
    b.className = "danger"; b.textContent = "Delete";
    b.onclick = () => onDelete(t.id);
    right.append(b);
  }
  li.append(left, right); return li;
}
