import QRCode from "qrcode";

const generateQRCode = async (text: string) => {
  try {
    return await QRCode.toDataURL(text);
  } catch (err) {
    console.error(err);
    return null;
  }
};

export default generateQRCode;
