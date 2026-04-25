import { cookies } from "next/headers";
import {
  createHmac,
  randomBytes,
  randomUUID,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
};

export type PublicUser = Pick<User, "id" | "email" | "name">;

const usersFile = path.join(process.cwd(), "data", "users.json");
const sessionCookie = "abcd_session";
const sessionMaxAge = 60 * 60 * 24 * 7;

function getSecret() {
  return process.env.AUTH_SECRET ?? "dev-only-change-this-secret";
}

function encode(value: unknown) {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}

function sign(payload: string) {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

async function readUsers(): Promise<User[]> {
  try {
    const raw = await readFile(usersFile, "utf8");
    return JSON.parse(raw) as User[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeUsers(users: User[]) {
  await mkdir(path.dirname(usersFile), { recursive: true });
  await writeFile(usersFile, `${JSON.stringify(users, null, 2)}\n`);
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("base64url");
  const hash = scryptSync(password, salt, 64).toString("base64url");

  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string) {
  const [salt, hash] = storedHash.split(":");

  if (!salt || !hash) {
    return false;
  }

  const expected = Buffer.from(hash, "base64url");
  const actual = scryptSync(password, salt, 64);

  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function findUserByEmail(email: string) {
  const users = await readUsers();

  return users.find((user) => user.email === normalizeEmail(email)) ?? null;
}

export async function findUserById(id: string) {
  const users = await readUsers();

  return users.find((user) => user.id === id) ?? null;
}

export async function createUser(input: {
  email: string;
  name: string;
  password: string;
}) {
  const users = await readUsers();
  const email = normalizeEmail(input.email);

  if (users.some((user) => user.email === email)) {
    return null;
  }

  const user: User = {
    id: randomUUID(),
    email,
    name: input.name.trim(),
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  await writeUsers(users);

  return user;
}

export function createSessionToken(user: PublicUser) {
  const payload = encode({
    sub: user.id,
    email: user.email,
    name: user.name,
    exp: Math.floor(Date.now() / 1000) + sessionMaxAge,
  });

  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string) {
  if (!token) {
    return null;
  }

  const [payload, signature] = token.split(".");

  if (!payload || !signature || sign(payload) !== signature) {
    return null;
  }

  const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
    sub: string;
    email: string;
    name: string;
    exp: number;
  };

  if (session.exp < Math.floor(Date.now() / 1000)) {
    return null;
  }

  return session;
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const session = verifySessionToken(cookieStore.get(sessionCookie)?.value);

  if (!session) {
    return null;
  }

  const user = await findUserById(session.sub);

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
}

export const authCookie = {
  name: sessionCookie,
  maxAge: sessionMaxAge,
};
