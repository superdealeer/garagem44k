/* Persistência por adaptadores: modo local de estudo ou Firebase real.
   A API de domínio não depende de nenhuma destas duas implementações. */
import { firebaseConfig } from "./firebase-config.js";
import { worth } from "./engine.js";
const KEY = "garagem44k-v1-";
const read = (key, def) => {
  try {
    return JSON.parse(localStorage.getItem(KEY + key)) ?? def;
  } catch {
    return def;
  }
};
const write = (key, data) =>
  localStorage.setItem(KEY + key, JSON.stringify(data));
export const localGuest = () => read("guest", null);
export const saveGuest = (s) => write("guest", s);
export const removeGuest = () => localStorage.removeItem(KEY + "guest");
const summary = (s, id) => ({
  uid: id,
  name: s.name,
  score: s.score,
  sales: s.sales,
  wealth: worth(s),
  updated: Date.now(),
});
async function hash(password, salt) {
  if (!crypto.subtle)
    throw Error("Use localhost ou HTTPS para cadastrar contas de teste.");
  const data = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  return Array.from(
    new Uint8Array(
      await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: new TextEncoder().encode(salt),
          iterations: 120000,
          hash: "SHA-256",
        },
        data,
        256,
      ),
    ),
  )
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
}
class LocalStore {
  mode = "local";
  user = null;
  async init() {
    const id = read("session", null);
    const users = read("accounts", {});
    this.user = id && users[id] ? { uid: id, email: users[id].email } : null;
    return this.user;
  }
  async register(email, password, s) {
    email = email.trim().toLowerCase();
    const users = read("accounts", {});
    if (Object.values(users).some((u) => u.email === email))
      throw Error("Já existe conta com este e-mail neste navegador.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6)
      throw Error("Informe e-mail válido e senha de pelo menos 6 caracteres.");
    const id = crypto.randomUUID(),
      salt = crypto.randomUUID();
    users[id] = { email, salt, digest: await hash(password, salt) };
    write("accounts", users);
    this.user = { uid: id, email };
    write("session", id);
    await this.save(s);
    return this.user;
  }
  async login(email, password) {
    const users = read("accounts", {});
    const entry = Object.entries(users).find(
      ([, a]) => a.email === email.trim().toLowerCase(),
    );
    if (!entry || (await hash(password, entry[1].salt)) !== entry[1].digest)
      throw Error("E-mail ou senha incorretos.");
    this.user = { uid: entry[0], email: entry[1].email };
    write("session", entry[0]);
    return this.user;
  }
  async load() {
    return this.user ? read("state-" + this.user.uid, null) : null;
  }
  async save(s) {
    if (!this.user) return;
    write("state-" + this.user.uid, s);
    const ranks = read("rank", {});
    ranks[this.user.uid] = summary(s, this.user.uid);
    write("rank", ranks);
  }
  async rank() {
    return Object.values(read("rank", {}));
  }
  async logout() {
    this.user = null;
    write("session", null);
  }
}
class FirebaseStore {
  mode = "firebase";
  user = null;
  queue = Promise.resolve();
  async init() {
    const base = "https://www.gstatic.com/firebasejs/12.6.0/";
    const [app, auth, db] = await Promise.all([
      import(base + "firebase-app.js"),
      import(base + "firebase-auth.js"),
      import(base + "firebase-firestore.js"),
    ]);
    this.a = auth;
    this.d = db;
    const { enabled, ...config } = firebaseConfig;
    this.app = app.initializeApp(config);
    this.auth = auth.getAuth(this.app);
    this.db = db.getFirestore(this.app);
    return new Promise((resolve, reject) => {
      const unsub = auth.onAuthStateChanged(
        this.auth,
        (user) => {
          unsub();
          this.user = user;
          resolve(user);
        },
        reject,
      );
    });
  }
  async register(email, password, s) {
    let r = await this.a.createUserWithEmailAndPassword(
      this.auth,
      email,
      password,
    );
    this.user = r.user;
    await this.save(s);
    return this.user;
  }
  async login(email, password) {
    this.user = (
      await this.a.signInWithEmailAndPassword(this.auth, email, password)
    ).user;
    return this.user;
  }
  async load() {
    if (!this.user) return null;
    const doc = await this.d.getDoc(
      this.d.doc(this.db, "players", this.user.uid),
    );
    return doc.exists() ? doc.data().state : null;
  }
  async save(s) {
    if (!this.user) return;
    const id = this.user.uid,
      copy = JSON.parse(JSON.stringify(s)),
      pub = summary(copy, id);
    // Serializa writes no mesmo cliente; o batch evita estado e ranking divergentes.
    const run = async () => {
      const b = this.d.writeBatch(this.db);
      b.set(this.d.doc(this.db, "players", id), { state: copy });
      b.set(this.d.doc(this.db, "leaderboard", id), pub);
      await b.commit();
    };
    const next = this.queue.catch(() => {}).then(run);
    this.queue = next;
    return next;
  }
  async rank() {
    const snap = await this.d.getDocs(
      this.d.query(
        this.d.collection(this.db, "leaderboard"),
        this.d.orderBy("score", "desc"),
        this.d.limit(100),
      ),
    );
    return snap.docs.map((x) => x.data());
  }
  async logout() {
    await this.queue.catch(() => {});
    await this.a.signOut(this.auth);
    this.user = null;
  }
}
export const storage = firebaseConfig.enabled
  ? new FirebaseStore()
  : new LocalStore();
