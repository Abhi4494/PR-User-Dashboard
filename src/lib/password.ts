import CryptoJS from "crypto-js";

// Mirrors the main project's legacy .NET DES-CBC scheme (key "r0b1nr0y",
// IV 1234567890abcdef, PKCS7) so existing Registrations.Password values verify.
const KEY = CryptoJS.enc.Utf8.parse("r0b1nr0y");
const IV = CryptoJS.enc.Hex.parse("1234567890abcdef");
const DES_CONFIG = {
  iv: IV,
  mode: CryptoJS.mode.CBC,
  padding: CryptoJS.pad.Pkcs7,
};

export function decryptPassword(stringToDecrypt: string): string {
  if (!stringToDecrypt) return "";
  const cipherParams = CryptoJS.lib.CipherParams.create({
    ciphertext: CryptoJS.enc.Base64.parse(stringToDecrypt),
  });
  return CryptoJS.DES.decrypt(cipherParams, KEY, DES_CONFIG).toString(CryptoJS.enc.Utf8);
}
