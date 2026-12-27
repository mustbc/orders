export function guard(auth, signIn, onChange) {
  return new Promise(resolve => {
    const box = document.createElement("div");
    box.dir = "rtl";
    box.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#f1f5f9;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:32px;font-family:sans-serif;color:#0f172a";
    box.innerHTML = '<p style="text-align:center;font-size:18px">جاري التحقق...</p>';
    document.body.appendChild(box);
    let shown = false;
    const stop = onChange(auth, user => {
      if (user) { box.remove(); setTimeout(() => stop()); resolve(user); return; }
      if (shown) return;
      shown = true;
      const css = "padding:14px;border-radius:10px;border:1px solid #cbd5e1;font-size:16px";
      box.innerHTML = `<h2 style="text-align:center;margin:0">تسجيل الدخول</h2>
        <input type="email" placeholder="الإيميل" dir="ltr" style="${css}">
        <input type="password" placeholder="كلمة السر" dir="ltr" style="${css}">
        <button type="button" style="${css};background:#2563eb;color:#fff">دخول</button>
        <p style="text-align:center;color:#dc2626"></p>`;
      const [email, pass] = box.querySelectorAll("input");
      const msg = box.querySelector("p");
      box.querySelector("button").onclick = () => {
        msg.textContent = "";
        signIn(auth, email.value.trim(), pass.value)
          .catch(e => msg.textContent = "فشل الدخول: " + e.code);
      };
    });
  });
}
