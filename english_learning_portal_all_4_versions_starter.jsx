// English Learning Portal - All-in-One Starter (single-file React)
// Filename: EnglishLearningPortal.jsx
// Description: A single-file React app that includes:
// 1) A downloadable static HTML/CSS/JS demo (for simple sites)
// 2) A React + Firebase starter (auth, upload, grades) with placeholders
// 3) A simple assignment submission & grading demo (uses Firestore/Storage)
// 4) A small game (Word Match) implemented in React
// Styling: Tailwind utility classes are used (assumes Tailwind is configured in the project).
// --- IMPORTANT ---
// Replace the Firebase config object below with your project's credentials.

import React, { useEffect, useState, useRef } from 'react';

// -------------------
// FIREBASE PLACEHOLDER
// -------------------
// To enable the Firebase features, install firebase:
// npm install firebase
// Then replace the config object and uncomment firebase imports below.

/*
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
*/

// -------------------
// STATIC HTML DEMO (string) - downloadable for quick simple site
// -------------------
const staticHtmlDemo = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>English Mini - Static Demo</title>
  <style>
    body{font-family: Arial, Helvetica, sans-serif;background:#f7fbff;margin:0;padding:24px}
    .card{background:white;border-radius:12px;padding:20px;box-shadow:0 6px 20px rgba(20,40,80,0.08);max-width:640px;margin:24px auto}
    .vocab{display:flex;gap:12px;align-items:center}
    .vocab img{width:64px;height:64px;object-fit:cover;border-radius:8px}
    .play{background:#6cc0a8;color:white;padding:8px 12px;border-radius:8px;border:none}
  </style>
</head>
<body>
  <div class="card">
    <h1>Welcome to English Mini</h1>
    <p>Simple static page for primary learners: flashcards + listen button.</p>
    <div class="vocab">
      <img src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=200&q=80" alt="apple"/>
      <div>
        <div><strong>Apple</strong></div>
        <div><button class="play" onclick="new Audio('https://ssl.gstatic.com/dictionary/static/sounds/oxford/apple--_gb_1.mp3').play()">🔊 Play</button></div>
      </div>
    </div>
  </div>
</body>
</html>`;

// -------------------
// Helper: create blob download
// -------------------
function downloadFile(filename, content, type = 'text/html') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// -------------------
// Simple fake backend data for demo if Firebase is not connected
// -------------------
const fakeUsers = [
  { id: 'u1', email: 'student1@example.com', name: 'Student 1' },
  { id: 'u2', email: 'student2@example.com', name: 'Student 2' }
];

const sampleAssignments = [
  { id: 'a1', title: 'Vocabulary - Animals', points: 10 },
  { id: 'a2', title: 'Listening - Greetings', points: 15 }
];

// -------------------
// Game: Word Match component (simple drag & drop)
// -------------------
function WordMatchGame() {
  const [pairs] = useState([
    { word: 'apple', img: '🍎' },
    { word: 'dog', img: '🐶' },
    { word: 'cat', img: '🐱' }
  ]);
  const [shuffledWords, setShuffledWords] = useState([]);
  const [shuffledImgs, setShuffledImgs] = useState([]);
  const [matches, setMatches] = useState({});

  useEffect(() => {
    const words = pairs.map(p => p.word).sort(() => Math.random() - 0.5);
    const imgs = pairs.map(p => ({ word: p.word, img: p.img })).sort(() => Math.random() - 0.5);
    setShuffledWords(words);
    setShuffledImgs(imgs);
  }, [pairs]);

  function tryMatch(word, targetWord) {
    setMatches(prev => ({ ...prev, [word]: targetWord }));
  }

  const score = Object.values(matches).filter(v => v).reduce((s, v) => {
    return s + (Object.keys(matches).includes(v) ? 0 : 0); // placeholder
  }, 0);

  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold">Game: Word Match</h3>
      <p className="text-sm mb-4">Drag the word to its matching picture (tap to match on mobile).</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <h4 className="font-medium">Words</h4>
            <div className="mt-2 space-y-2">
              {shuffledWords.map(w => (
                <button key={w} className="w-full text-left p-2 rounded border" onClick={() => {
                  const target = prompt(`Match '${w}' with which picture word? Enter word:`);
                  if (target) tryMatch(w, target);
                }}>{w}</button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <h4 className="font-medium">Pictures</h4>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {shuffledImgs.map(i => (
                <div key={i.word} className="p-2 text-center rounded border" onClick={() => {
                  alert(`Picture: ${i.img} (word: ${i.word})`);
                }}>{i.img}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 text-sm">Matches: {Object.keys(matches).length}</div>
    </div>
  );
}

// -------------------
// Main App Component
// -------------------
export default function EnglishLearningPortal() {
  const [tab, setTab] = useState('home');
  const [user, setUser] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(sampleAssignments[0]);
  const fileRef = useRef(null);
  const [submissions, setSubmissions] = useState([]);

  // Note: If you enable Firebase, replace below with real onAuthStateChanged etc.
  useEffect(() => {
    // fake sign-in for demo
    setUser({ id: 'guest', name: 'Guest Student', email: 'guest@example.com' });
  }, []);

  async function handleDownloadStatic() {
    downloadFile('english-mini-demo.html', staticHtmlDemo, 'text/html');
  }

  async function handleUploadDemo() {
    const f = fileRef.current.files[0];
    if (!f) return alert('Chọn file để nộp (ví dụ: ảnh, pdf, audio).');
    // If Firebase storage is enabled, upload file there and save a submission doc in Firestore.
    // Otherwise keep locally in demo state.
    const fake = { id: Date.now().toString(), filename: f.name, uploadedAt: new Date().toLocaleString(), student: user?.name || 'Guest' };
    setSubmissions(prev => [fake, ...prev]);
    alert('Nộp bài thành công (demo). Nếu bạn cấu hình Firebase, mã sẽ upload thực tế lên Storage).');
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-400 flex items-center justify-center text-white font-bold text-xl">EL</div>
            <div>
              <h1 className="text-2xl font-bold">English Learning Portal</h1>
              <p className="text-sm text-gray-600">Cute, kid-friendly UI inspired by IOE & Duolingo</p>
            </div>
          </div>
          <div>
            {user ? (
              <div className="text-right">
                <div className="font-medium">{user.name}</div>
                <div className="text-sm text-gray-500">{user.email}</div>
              </div>
            ) : (
              <button className="px-3 py-1 rounded bg-blue-500 text-white">Sign in</button>
            )}
          </div>
        </header>

        <nav className="mb-6">
          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'home', label: 'Home' },
              { id: 'static', label: 'Static HTML Demo' },
              { id: 'react', label: 'React + Firebase Starter' },
              { id: 'assign', label: 'Assignments' },
              { id: 'game', label: 'Game' }
            ].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} className={`px-3 py-1 rounded ${tab===t.id? 'bg-green-500 text-white':'bg-white border'}`}>{t.label}</button>
            ))}
          </div>
        </nav>

        <main className="bg-white p-6 rounded-2xl shadow-md">
          {tab === 'home' && (
            <div>
              <h2 className="text-xl font-semibold">Start here</h2>
              <p className="mt-2 text-gray-600">Chọn một phần ở trên: bạn có thể tải bản demo tĩnh, hoặc dùng React starter để kết nối Firebase và bật tính năng đăng nhập, nộp bài, chấm điểm.</p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium">Quick features</h3>
                  <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
                    <li>Flashcards với âm thanh</li>
                    <li>Trò chơi nhỏ tăng tính tương tác</li>
                    <li>Hệ thống nộp bài và ghi điểm</li>
                    <li>Giao diện thân thiện trẻ em (big buttons)</li>
                  </ul>
                </div>
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium">Tech stack</h3>
                  <div className="mt-2 text-sm text-gray-700">
                    React + Tailwind CSS<br/>
                    Firebase (Auth, Firestore, Storage)<br/>
                    Optional: Phaser.js cho game mạnh hơn
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'static' && (
            <div>
              <h2 className="text-lg font-semibold">Static HTML/CSS/JS Demo</h2>
              <p className="text-sm text-gray-600">Tải file demo để dùng làm trang tĩnh cho lớp nhỏ.</p>
              <div className="mt-4 flex gap-2">
                <button onClick={handleDownloadStatic} className="px-4 py-2 bg-blue-500 text-white rounded">Download demo</button>
                <button className="px-4 py-2 border rounded" onClick={() => {
                  const w = window.open();
                  w.document.write(staticHtmlDemo);
                  w.document.close();
                }}>Open in new tab</button>
              </div>
            </div>
          )}

          {tab === 'react' && (
            <div>
              <h2 className="text-lg font-semibold">React + Firebase Starter</h2>
              <p className="text-sm text-gray-600">Hướng dẫn nhanh:</p>
              <ol className="list-decimal list-inside text-sm mt-2 text-gray-700">
                <li>Tạo project Firebase, enable Email/Password Auth, Firestore và Storage.</li>
                <li>Copy cấu hình Firebase vào file, cài đặt firebase SDK (npm i firebase).</li>
                <li>Cho phép CORS (nếu host trên domain khác) và cấu hình rules phù hợp.</li>
              </ol>
              <div className="mt-3 p-3 border rounded bg-gray-50 text-sm">
                <strong>Note:</strong> Trong file gốc mình có placeholder firebaseConfig — thay vào để bật tính năng đầy đủ.
              </div>
            </div>
          )}

          {tab === 'assign' && (
            <div>
              <h2 className="text-lg font-semibold">Assignment: Upload & Grades (Demo)</h2>
              <p className="text-sm text-gray-600">Nộp bài (demo). Nếu dùng Firebase, sẽ upload file vào Storage và lưu thông tin vào Firestore.</p>
              <div className="mt-4">
                <label className="block text-sm mb-1">Chọn bài:</label>
                <select className="border p-2 rounded" value={selectedAssignment.id} onChange={(e) => setSelectedAssignment(sampleAssignments.find(a => a.id === e.target.value))}>
                  {sampleAssignments.map(a => <option key={a.id} value={a.id}>{a.title} ({a.points} pts)</option>)}
                </select>

                <div className="mt-3">
                  <input ref={fileRef} type="file" />
                  <button onClick={handleUploadDemo} className="ml-2 px-3 py-1 bg-green-500 text-white rounded">Nộp bài</button>
                </div>

                <div className="mt-4">
                  <h4 className="font-medium">Submissions (demo)</h4>
                  <ul className="mt-2">
                    {submissions.map(s => (
                      <li key={s.id} className="text-sm">{s.filename} — {s.student} — {s.uploadedAt}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 p-3 border rounded bg-yellow-50 text-sm">
                  <strong>How to implement grading (suggestion):</strong>
                  <ul className="list-disc list-inside">
                    <li>Teacher opens submissions in admin dashboard</li>
                    <li>Teacher enters score (0 - assignment.points) which is saved to Firestore</li>
                    <li>Student dashboard shows total points and badges</li>
                  </ul>
                </div>

              </div>
            </div>
          )}

          {tab === 'game' && (
            <div>
              <WordMatchGame />
            </div>
          )}

        </main>

        <footer className="mt-6 text-center text-gray-500 text-sm">Made with ❤️ — customize colors / mascot to look like Duolingo/IOE (use big friendly mascot, round shapes)</footer>
      </div>
    </div>
  );
}

// -------------------
// USAGE NOTES (short):
// - This file is a starter. To run:
//    1) Create a React app (Vite or Create React App)
//    2) Add Tailwind CSS or remove Tailwind classes and use your own CSS
//    3) Replace Firebase config placeholders and uncomment imports to enable backend
//    4) Expand the Game into Phaser.js for advanced gameplay
// - If you want, I can also export separate files (index.html static demo, React app structure, Firebase cloud rules) or create a zip.
// -------------------
