// 관리자용 스크립트 (본인 PC에서만 실행. serviceAccount.json 은 GitHub에 올리지 마세요)
//   npm i firebase-admin
//   node admin.js import members.csv
//
// condo 프로젝트와 동일한 Firebase·SALT·members 를 쓰면 조합원 명부를 공유합니다.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SALT = 'makingsaltforthefirsttime'; // index.html 과 반드시 동일

const saPath = path.join(__dirname, 'serviceAccount.json');
if (!fs.existsSync(saPath)) {
  console.error('serviceAccount.json 이 없습니다. 이 폴더에 두세요.');
  process.exit(1);
}
const serviceAccount = JSON.parse(fs.readFileSync(saPath, 'utf8'));

const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();
const sha = s => crypto.createHash('sha256').update(s, 'utf8').digest('hex');

async function importMembers(file) {
  const lines = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim());
  const seen = new Set();
  let added = 0, kept = 0, bad = 0;
  for (const line of lines) {
    const [rawName, rawPhone] = line.split(',').map(s => (s || '').trim());
    if (rawName === '이름') continue;
    const name = rawName.normalize('NFC').replace(/\s+/g, '');
    const phone = (rawPhone || '').replace(/\D/g, '');
    if (!name || phone.length !== 4) { console.warn('형식 오류:', line); bad++; continue; }
    const key = sha(`${SALT}|${name}|${phone}`);
    if (seen.has(key)) { bad++; continue; }
    seen.add(key);
    const ref = db.collection('members').doc(key);
    if ((await ref.get()).exists) { kept++; continue; }
    await ref.set({ name: rawName, authorId: crypto.randomUUID() });
    added++;
  }
  console.log(`완료: 신규 ${added}, 기존 유지 ${kept}, 제외 ${bad}`);
}

const [cmd, arg] = process.argv.slice(2);
(cmd === 'import' && arg ? importMembers(arg) : Promise.reject(new Error('사용법: node admin.js import members.csv')))
  .catch(e => { console.error(e.message || e); process.exit(1); });
