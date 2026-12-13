import { User } from "../models/user";
import { HttpError } from "../lib/errors";

async function getUser(userId: string) {
  const user = new User(userId);
  await user.pull();
  if (!user.data) {
    throw new HttpError(404, "No existe el user");
  }
  return user;
}

export async function getMe(userId: string) {
  const user = await getUser(userId);
  return { id: user.id, ...user.data };
}

export async function updateMe(userId: string, newData: object) {
  const user = await getUser(userId);
  user.data = { ...user.data, ...newData };
  await user.push();
  return { id: user.id, ...user.data };
}

export async function updateAddress(userId: string, address: object) {
  const user = await getUser(userId);
  user.data.address = address;
  await user.push();
  return { id: user.id, ...user.data };
}