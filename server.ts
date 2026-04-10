import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("kit_anak_jaya.db");
console.log("Database connected at kit_anak_jaya.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    class TEXT NOT NULL,
    status TEXT DEFAULT 'Not Started',
    parent_phone TEXT
  );

  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    image_url TEXT,
    riasec_type TEXT NOT NULL -- R, I, A, S, E, C
  );

  CREATE TABLE IF NOT EXISTS responses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    question_id INTEGER,
    answer TEXT,
    FOREIGN KEY(student_id) REFERENCES students(id),
    FOREIGN KEY(question_id) REFERENCES questions(id)
  );
`);

// Ensure parent_phone column exists if table was created earlier without it
try {
  db.exec("ALTER TABLE students ADD COLUMN parent_phone TEXT");
} catch (e) {
  // Column already exists, ignore error
}

// Seed questions if empty or not matching the new count
const questionCount = db.prepare("SELECT COUNT(*) as count FROM questions").get() as { count: number };
if (questionCount.count !== 24) {
  db.prepare("DELETE FROM responses").run(); // Clear responses first to avoid FK violation
  db.prepare("DELETE FROM questions").run();
  db.prepare("UPDATE students SET status = 'Not Started'").run(); // Reset student status since questions changed
  
  const insert = db.prepare("INSERT INTO questions (text, image_url, riasec_type) VALUES (?, ?, ?)");
  
  const newQuestions = [
    // Realistic
    { text: "Menyimen bata atau memasang jubin lantai.", type: "R", seed: "construction" },
    { text: "Memasang bahagian-bahagian elektronik.", type: "R", seed: "electronics" },
    { text: "Membaiki paip air yang patah atau bocor.", type: "R", seed: "plumbing" },
    { text: "Memasang produk atau barang di dalam kilang.", type: "R", seed: "factory" },
    // Investigative
    { text: "Mengkaji bentuk dan struktur tubuh badan manusia.", type: "I", seed: "anatomy" },
    { text: "Mengkaji dan memerhati tingkah laku haiwan.", type: "I", seed: "animals" },
    { text: "Membuat kajian tentang alam semula jadi seperti tumbuhan dan haiwan.", type: "I", seed: "nature" },
    { text: "Melakukan kerja dan eksperimen di dalam makmal sains.", type: "I", seed: "laboratory" },
    // Artistic
    { text: "Menyanyi di dalam kumpulan koir muzik.", type: "A", seed: "choir" },
    { text: "Mereka bentuk lukisan atau karya seni.", type: "A", seed: "art" },
    { text: "Menulis lirik, puisi, atau lagu.", type: "A", seed: "writing" },
    { text: "Bermain alat muzik (contohnya gitar, piano atau dram).", type: "A", seed: "music" },
    // Social
    { text: "Melakukan kerja sukarelawan untuk membantu masyarakat.", type: "S", seed: "volunteer" },
    { text: "Mengajar rakan atau orang lain cara bersenam.", type: "S", seed: "exercise" },
    { text: "Mengajar kanak-kanak cara untuk membaca.", type: "S", seed: "teaching" },
    { text: "Membantu orang tua menguruskan aktiviti harian mereka.", type: "S", seed: "elderly" },
    // Enterprising
    { text: "Menjual barang-barang di dalam kedai.", type: "E", seed: "selling" },
    { text: "Mengendalikan salun kecantikan atau kedai gunting rambut.", type: "E", seed: "salon" },
    { text: "Menguruskan operasi kedai pakaian.", type: "E", seed: "boutique" },
    { text: "Menjalankan perniagaan menjual permainan kanak-kanak.", type: "E", seed: "toyshop" },
    // Conventional
    { text: "Menggunakan komputer untuk mengeluarkan bil pelanggan.", type: "C", seed: "billing" },
    { text: "Menyusun dan menyimpan rekod/fail pekerja di pejabat.", type: "C", seed: "filing" },
    { text: "Mengira dan merekod data menggunakan nombor.", type: "C", seed: "accounting" },
    { text: "Menggunakan mesin kira (kalkulator) untuk tugasan pengiraan.", type: "C", seed: "calculator" }
  ];

  for (const q of newQuestions) {
    insert.run(q.text, `https://picsum.photos/seed/${q.seed}/800/600`, q.type);
  }
}

// Seed some students if empty
const studentCount = db.prepare("SELECT COUNT(*) as count FROM students").get() as { count: number };
if (studentCount.count === 0) {
  const insert = db.prepare("INSERT INTO students (name, class, status, parent_phone) VALUES (?, ?, ?, ?)");
  insert.run("Ahmad Zaki", "Kelas Amanah", "Not Started", "012-3456789");
  insert.run("Siti Sarah", "Kelas Bijak", "Not Started", "013-9876543");
  insert.run("Musa Ali", "Kelas Cerdas", "Not Started", "014-5554443");
}

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // API Routes
  app.get("/api/questions", (req, res) => {
    const questions = db.prepare("SELECT * FROM questions ORDER BY RANDOM()").all();
    res.json(questions);
  });

  app.get("/api/students", (req, res) => {
    const students = db.prepare("SELECT * FROM students ORDER BY id DESC").all();
    console.log(`Retrieved ${students.length} students`);
    res.json(students);
  });

  app.post("/api/students", (req, res) => {
    const { name, className, parentPhone } = req.body;
    console.log(`[POST /api/students] Received: name=${name}, class=${className}, phone=${parentPhone}`);
    
    if (!name || !className) {
      console.warn("[POST /api/students] Missing required fields");
      return res.status(400).json({ error: "Nama dan Kelas diperlukan" });
    }

    try {
      const stmt = db.prepare("INSERT INTO students (name, class, status, parent_phone) VALUES (?, ?, 'Not Started', ?)");
      const result = stmt.run(name, className, parentPhone);
      console.log(`[POST /api/students] Success! New ID: ${result.lastInsertRowid}`);
      res.json({ id: result.lastInsertRowid, success: true });
    } catch (err: any) {
      console.error("[POST /api/students] Database Error:", err);
      res.status(500).json({ error: "Ralat pangkalan data: " + err.message });
    }
  });

  app.get("/api/students/:id", (req, res) => {
    const student = db.prepare("SELECT * FROM students WHERE id = ?").get(req.params.id);
    const responses = db.prepare(`
      SELECT q.text as question, q.riasec_type, r.answer 
      FROM responses r 
      JOIN questions q ON r.question_id = q.id 
      WHERE r.student_id = ?
    `).all(req.params.id);
    res.json({ student, responses });
  });

  app.post("/api/submit", (req, res) => {
    const { studentId, responses } = req.body;
    
    // Clear old responses if any
    db.prepare("DELETE FROM responses WHERE student_id = ?").run(studentId);
    
    const insert = db.prepare("INSERT INTO responses (student_id, question_id, answer) VALUES (?, ?, ?)");
    const updateStatus = db.prepare("UPDATE students SET status = 'Completed' WHERE id = ?");
    
    const transaction = db.transaction((data) => {
      for (const r of data.responses) {
        insert.run(data.studentId, r.questionId, r.answer);
      }
      updateStatus.run(data.studentId);
    });

    transaction({ studentId, responses });
    res.json({ success: true });
  });

  // API 404 handler - prevent falling back to HTML for API requests
  app.use("/api/*", (req, res) => {
    res.status(404).json({ error: "API route not found" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
