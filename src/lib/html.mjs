// Mini moteur de gabarits : les valeurs interpolées sont échappées,
// sauf si elles proviennent de html`` ou de raw() (contenu de confiance, écrit dans le dépôt).

class Safe {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
}

export const raw = (s) => new Safe(String(s ?? ""));

export function escape(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function render(v) {
  if (v === null || v === undefined || v === false || v === true) return "";
  if (Array.isArray(v)) return v.map(render).join("");
  if (v instanceof Safe) return v.value;
  return escape(v);
}

export function html(strings, ...values) {
  let out = "";
  strings.forEach((s, i) => {
    out += s;
    if (i < values.length) out += render(values[i]);
  });
  return new Safe(out);
}

/** Attributs HTML à partir d'un objet (valeurs false/null ignorées). */
export function attrs(obj) {
  return raw(
    Object.entries(obj)
      .filter(([, v]) => v !== false && v !== null && v !== undefined)
      .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${escape(v)}"`))
      .join("")
  );
}
