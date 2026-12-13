import { DocumentReference } from "firebase-admin/firestore";
import { firestore } from "../lib/firestore";

const collection = firestore.collection("orders");

export class Order {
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

  static async createNewOrder(data: any) {
    const newOrderSnap = await collection.add(data);
    const newOrder = new Order(newOrderSnap.id);
    newOrder.data = data;
    return newOrder;
  }

  static async findByUserId(userId: string) {
    const results = await collection.where("userId", "==", userId).get();
    return results.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }
}