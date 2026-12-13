import { DocumentReference } from "firebase-admin/firestore";
import { firestore } from "../lib/firestore";

const collection = firestore.collection("auth");

export class Auth {
  ref: DocumentReference;
  data: any;
  id: string;

  constructor(id: string) {
    this.id = id;
    this.ref = collection.doc(id);
  }

  async pull() {
    const snap = await this.ref.get();
    this.data = snap.data();
  }

  async push() {
    await this.ref.update(this.data);
  }

  isCodeExpired() {
    // Firestore devuelve las fechas como Timestamp, por eso el toDate()
    const expires: Date = this.data.expires.toDate();
    return new Date() > expires;
  }

  static cleanEmail(email: string) {
    return email.trim().toLowerCase();
  }

  static async findByEmail(email: string) {
    const results = await collection
      .where("email", "==", Auth.cleanEmail(email))
      .get();

    if (results.docs.length) {
      const first = results.docs[0];
      const auth = new Auth(first.id);
      auth.data = first.data();
      return auth;
    }
    return null;
  }

  static async findByEmailAndCode(email: string, code: number) {
    const results = await collection
      .where("email", "==", Auth.cleanEmail(email))
      .where("code", "==", code)
      .get();

    if (results.docs.length) {
      const first = results.docs[0];
      const auth = new Auth(first.id);
      auth.data = first.data();
      return auth;
    }
    return null;
  }

  static async createNewAuth(data: any) {
    const newAuthSnap = await collection.add(data);
    const newAuth = new Auth(newAuthSnap.id);
    newAuth.data = data;
    return newAuth;
  }
}
