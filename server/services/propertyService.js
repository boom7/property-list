import { Property } from "../models/Property.js";

export async function getAllProperties() {
  return Property.find(); // returns array of property documents
}
