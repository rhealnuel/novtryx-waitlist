import mongoose from "mongoose";

type MongooseType = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var _mongooseGlobal: MongooseType | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

/**
 * Use a cached connection during development to prevent
 * creating multiple connections when hot-reloading.
 */
let cached: MongooseType = global._mongooseGlobal ?? { conn: null, promise: null };

if (!cached.promise) {
  const opts = {
    // recommended options
    bufferCommands: false,
    // add other options as needed
  };

  cached.promise = mongoose.connect(MONGODB_URI, opts).then(m => m);
  global._mongooseGlobal = cached;
}

export default async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }
  cached.conn = await cached.promise!;
  return cached.conn;
}
