import { ObjectId } from 'mongodb';
import { getDB } from '../config/database.js';

const COLLECTION_NAME = 'items';

export class Item {
  static getCollection() {
    return getDB().collection(COLLECTION_NAME);
  }

  // Create
  static async create(itemData) {
    const collection = this.getCollection();
    const item = {
      ...itemData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const result = await collection.insertOne(item);
    return { _id: result.insertedId, ...item };
  }

  // Read all
  static async findAll() {
    const collection = this.getCollection();
    return await collection.find({}).toArray();
  }

  // Read one
  static async findById(id) {
    const collection = this.getCollection();
    return await collection.findOne({ _id: new ObjectId(id) });
  }

  // Update
  static async updateById(id, updateData) {
    const collection = this.getCollection();
    const update = {
      ...updateData,
      updatedAt: new Date()
    };
    delete update._id; // Remove _id from update data if present

    const result = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: update },
      { returnDocument: 'after' }
    );
    return result;
  }

  // Delete
  static async deleteById(id) {
    const collection = this.getCollection();
    const result = await collection.deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }

  // Delete all
  static async deleteAll() {
    const collection = this.getCollection();
    const result = await collection.deleteMany({});
    return result.deletedCount;
  }
}
