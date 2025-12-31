import { createMMKV } from "react-native-mmkv";

const LocalStorage = createMMKV({
  id: "local-storage",
  encryptionKey: "local-storage-encryption-key",
});

const Storage = {
  setItem: (key: string, value: any) => {
    const jsonValue = JSON.stringify(value);
    LocalStorage.set(key, jsonValue);
  },
  getItem: (key: string) => {
    const jsonValue = LocalStorage.getString(key);
    return jsonValue ? JSON.parse(jsonValue) : null;
  },
  removeItem: (key: string) => {
    LocalStorage.remove(key);
  },
  clear: () => {
    LocalStorage.clearAll();
  },
};

export default Storage;
