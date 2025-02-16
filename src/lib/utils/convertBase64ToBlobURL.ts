const convertBase64ToBlobURL = (base64String: string, qrCodeUrl: string) => {
  if (!base64String.startsWith("data:image")) return qrCodeUrl;
  const byteCharacters = atob(base64String.split(",")[1]);
  const byteNumbers = new Array(byteCharacters.length)
    .fill(null)
    .map((_, i) => byteCharacters.charCodeAt(i));
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: "image/png" });
  return URL.createObjectURL(blob);
};

export default convertBase64ToBlobURL;
