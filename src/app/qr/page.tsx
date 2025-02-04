"use client";
import React, { useState } from "react";
import generateQRCode from "@/hooks/generate-qr-code";
import filedata from "@/lib/jsons/file";
import { PDFDownloadLink } from "@react-pdf/renderer";
import Receipt from "./receipt";
const QRCodeGenerator: React.FC = () => {
  const [text, setText] = useState("");
  const [qrCode, setQRCode] = useState<string | null>(null);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>QR Code Generator</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text..."
        style={{ padding: "10px", fontSize: "16px", marginBottom: "10px" }}
      />
      <br />
      <button
        onClick={() => generateQRCode(text).then((res) => setQRCode(res))}
        style={{
          padding: "10px 15px",
          fontSize: "16px",
          cursor: "pointer",
          marginBottom: "10px",
        }}
      >
        Generate QR Code
      </button>
      <br />
      {qrCode && (
        <div>
          <h3>Generated QR Code:</h3>
          <img
            src={qrCode}
            alt="QR Code"
            style={{ width: "200px", height: "200px" }}
          />
        </div>
      )}

      {qrCode && (
        <PDFDownloadLink
          document={<Receipt data={filedata} qrCodeUrl={qrCode} />}
          fileName={`receipt-${filedata.fileNo}.pdf`}
          onLoadedData={() => console.log("Loading...")}
        >
          <div>dowload</div>
        </PDFDownloadLink>
      )}
    </div>
  );
};

export default QRCodeGenerator;
