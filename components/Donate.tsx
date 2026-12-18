"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

// public values, set in vercel environment variables (NEXT_PUBLIC_*), then redeploy
const UPI_ID = process.env.NEXT_PUBLIC_UPI_ID ?? "";
const UPI_NAME = process.env.NEXT_PUBLIC_UPI_NAME ?? "";
const AMOUNTS = [100, 500, 1000];

export default function Donate() {
  const [amount, setAmount] = useState<number>(500);
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);

  const valid = Number.isInteger(amount) && amount >= 1 && amount <= 100000;

  // upi deep link: opens paytm / phonepe / google pay / any upi app on phone
  const uri = useMemo(() => {
    if (!UPI_ID) return "";
    const enc = (s: string) => encodeURIComponent(s);
    const parts = [`pa=${enc(UPI_ID).replace(/%40/g, "@")}`, `pn=${enc(UPI_NAME || "donation")}`, "cu=INR", "tn=donation"];
    if (valid) parts.push(`am=${amount}`);
    return `upi://pay?${parts.join("&")}`;
  }, [amount, valid]);

  useEffect(() => {
    if (!uri) return setQr("");
    let live = true;
    QRCode.toDataURL(uri, { width: 240, margin: 1 })
      .then((d) => live && setQr(d))
      .catch(() => live && setQr(""));
    return () => {
      live = false;
    };
  }, [uri]);

  if (!UPI_ID) return <p className="muted">donations will start soon.</p>;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div className="donate">
      <div className="chips" role="group" aria-label="amount">
        {AMOUNTS.map((a) => (
          <button key={a} type="button" className={a === amount ? "chip on plain-font" : "chip plain-font"} onClick={() => setAmount(a)}>
            ₹{a}
          </button>
        ))}
        <label className="custom plain-font">
          ₹
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={100000}
            value={Number.isFinite(amount) ? amount : ""}
            onChange={(e) => setAmount(e.target.value === "" ? NaN : Number(e.target.value))}
            aria-label="custom amount"
          />
        </label>
      </div>

      <a className={valid ? "btn" : "btn off"} href={valid ? uri : undefined} aria-disabled={!valid}>
        pay with UPI app (paytm, phonepe, google pay)
      </a>

      <p className="muted">on computer: scan this code with any UPI app</p>
      {qr && valid && <img src={qr} width={240} height={240} alt="UPI QR code for donation" className="qr" />}

      <p className="muted">
        UPI id: <code className="plain-font">{UPI_ID}</code>{" "}
        <button type="button" className="link" onClick={copy}>{copied ? "copied" : "copy"}</button>
      </p>
      <p className="muted small">money goes directly to the school's UPI account.</p>
    </div>
  );
}
