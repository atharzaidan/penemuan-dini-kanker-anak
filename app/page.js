"use client";
import { useState } from "react";

export default function HalamanSimulasi() {
  const pesanAwal = {
    role: "assistant",
    text:
      "Selamat datang di simulasi kasus Workshop Penemuan Dini Kanker Anak bagi Tenaga Kesehatan oleh RSUP Dr. Hasan Sadikin (RSHS) Bandung.\n\n" +
      "Pada kegiatan ini, Anda akan berlatih melakukan anamnesis dan pemeriksaan fisik terarah pada kasus anak berdasarkan Lembar Penilaian Awal PDKA, kemudian mengisi hasil pemeriksaan, menginterpretasikan, serta menentukan rencana tatalaksana sebelum mendapat evaluasi.\n\n" +
      "Fungsi tombol di bagian atas:\n" +
      "- Keadaan Umum, Kesadaran, Tanda Vital, Mata & KGB Leher, Abdomen, Kulit & Neuro: Meminta hasil pemeriksaan fisik per bagian secara spesifik (Anda juga bisa mengetik pertanyaan atau permintaan sendiri).\n" +
      "- Selesai: Mengakhiri tahap anamnesis dan pemeriksaan fisik untuk mulai mengisi hasil pemeriksaan PDKA, lalu interpretasi dan rencana tatalaksana.\n" +
      "- Lanjutkan Anamnesis/Pemeriksaan Fisik: Menandakan Anda ingin melanjutkan sesi tanya jawab atau pemeriksaan fisik.\n" +
      "- Ganti Kasus Lain: Memulai ulang dengan skenario kasus yang berbeda.\n" +
      "- Ulangi dari Awal: Mengembalikan simulasi ke penjelasan awal sebelum pasien masuk.\n\n" +
      "Apabila sudah paham, silakan ketik mengerti untuk memulai dan mempersilakan orang tua pasien masuk.",
  };

  const [pesan, setPesan] = useState([pesanAwal]);
  const [ketikan, setKetikan] = useState("");
  const [sedangMengetik, setSedangMengetik] = useState(false);

  async function kirimPesan(teksKirim) {
    const bersih = teksKirim.replace(/[#*]/g, "").trim();
    if (!bersih || sedangMengetik) return;

    const riwayatBaru = [...pesan, { role: "user", text: bersih }];
    setPesan(riwayatBaru);
    setKetikan("");
    setSedangMengetik(true);

    try {
      const respon = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: riwayatBaru }),
      });
      const data = await respon.json();
      const balasan = (data.reply || data.error || "").replace(/[#*]/g, "");
      setPesan([...riwayatBaru, { role: "assistant", text: balasan }]);
    } catch {
      setPesan([...riwayatBaru, { role: "assistant", text: "Gagal terhubung ke server." }]);
    } finally {
      setSedangMengetik(false);
    }
  }

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", fontFamily: "sans-serif", padding: "15px" }}>
      <div style={{ backgroundColor: "#f0f7ff", padding: "20px", borderRadius: "12px", border: "1px solid #cce3ff", marginBottom: "14px" }}>
        <div style={{ color: "#0056b3", fontWeight: "bold", fontSize: "12px" }}>RSUP DR. HASAN SADIKIN BANDUNG</div>
        <h2 style={{ margin: "5px 0 8px 0", color: "#1a202c" }}>Workshop Penemuan Dini Kanker Anak bagi Tenaga Kesehatan</h2>
        <div style={{ fontSize: "14px", color: "#4a5568", margin: "0 0 12px 0" }}>
          Ketik mengerti pada pesan awal agar orang tua pasien masuk. Gunakan tombol di bawah untuk pemeriksaan fisik per bagian atau mengatur alur sesi.
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
          <button onClick={() => kirimPesan("Periksa keadaan umum pasien.")} style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #90cdf4", background: "#ebf8ff", color: "#1a365d", fontSize: "12px", cursor: "pointer" }}>
            Keadaan Umum
          </button>
          <button onClick={() => kirimPesan("Periksa kesadaran pasien.")} style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #90cdf4", background: "#ebf8ff", color: "#1a365d", fontSize: "12px", cursor: "pointer" }}>
            Kesadaran
          </button>
          <button onClick={() => kirimPesan("Periksa tanda-tanda vital pasien.")} style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #90cdf4", background: "#ebf8ff", color: "#1a365d", fontSize: "12px", cursor: "pointer" }}>
            Tanda Vital
          </button>
          <button onClick={() => kirimPesan("Periksa mata dan leher / kelenjar getah bening.")} style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #90cdf4", background: "#ebf8ff", color: "#1a365d", fontSize: "12px", cursor: "pointer" }}>
            Mata & KGB Leher
          </button>
          <button onClick={() => kirimPesan("Periksa abdomen dan kulit / ekstremitas / neurologis.")} style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #90cdf4", background: "#ebf8ff", color: "#1a365d", fontSize: "12px", cursor: "pointer" }}>
            Abdomen, Kulit & Neuro
          </button>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button onClick={() => kirimPesan("[SELESAI]")} style={{ padding: "8px 14px", borderRadius: "6px", border: "none", background: "#0056b3", color: "white", fontWeight: "bold", cursor: "pointer" }}>
            Selesai
          </button>
          <button onClick={() => kirimPesan("Saya ingin melanjutkan anamnesis / pemeriksaan fisik.")} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #90cdf4", background: "white", color: "#0056b3", cursor: "pointer" }}>
            Lanjutkan Anamnesis/Pemeriksaan Fisik
          </button>
          <button onClick={() => kirimPesan("[GANTI KASUS]")} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e0", background: "white", cursor: "pointer" }}>
            Ganti Kasus Lain
          </button>
          <button onClick={() => setPesan([pesanAwal])} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e0", background: "white", cursor: "pointer" }}>
            Ulangi dari Awal
          </button>
        </div>
      </div>

      <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "15px", minHeight: "360px", maxHeight: "520px", overflowY: "auto", backgroundColor: "#fafafa", marginBottom: "15px" }}>
        {pesan.map((item, index) => (
          <div key={index} style={{ marginBottom: "12px", textAlign: item.role === "user" ? "right" : "left" }}>
            <div style={{
              display: "inline-block",
              padding: "10px 15px",
              borderRadius: "12px",
              maxWidth: "85%",
              textAlign: "left",
              whiteSpace: "pre-line",
              fontSize: "14px",
              lineHeight: "1.5",
              backgroundColor: item.role === "user" ? "#0056b3" : "white",
              color: item.role === "user" ? "white" : "#1a202c",
              border: item.role === "user" ? "none" : "1px solid #e2e8f0"
            }}>
              {item.text}
            </div>
          </div>
        ))}
        {sedangMengetik && <div style={{ fontSize: "13px", color: "#718096" }}>Memproses respons...</div>}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); kirimPesan(ketikan); }} style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={ketikan}
          onChange={(e) => setKetikan(e.target.value)}
          placeholder="Ketik 'mengerti' untuk memulai, lalu ajukan anamnesis atau pemeriksaan fisik..."
          style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e0", fontSize: "14px" }}
        />
        <button type="submit" disabled={sedangMengetik} style={{ padding: "12px 20px", borderRadius: "8px", border: "none", background: "#0056b3", color: "white", fontWeight: "bold", cursor: "pointer" }}>
          Kirim
        </button>
      </form>
    </div>
  );
}
