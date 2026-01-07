# 📊 Dashboard Workshop

סדנת Git מעשית - בניית פיצ'רים ב-Dashboard

## 🚀 התקנה מהירה

```bash
# Clone the repo
git clone <repo-url>
cd dashboard-workshop

# Install all dependencies
npm run install:all

# Run both server and client
npm run dev
```

- 🖥️ Client: http://localhost:5173
- 🔌 Server: http://localhost:3001

## 📁 מבנה הפרויקט

```
dashboard-workshop/
├── client/          # React frontend
│   └── src/
│       ├── components/
│       │   └── Dashboard.jsx  ← פה מוסיפים קומפוננטות
│       └── services/
│           └── api.js         ← פה מוסיפים קריאות API
└── server/          # Fastify backend
    └── src/
        ├── routes/
        │   └── index.js       ← פה מוסיפים routes
        └── data/
            └── mockData.js    ← הדאטא (לא לשנות!)
```

## 🎯 המשימה שלך

לבנות פיצ'ר מקצה לקצה:

### שלב 1: הוספת Route בשרת
`server/src/routes/index.js`

```javascript
import { tasks } from '../data/mockData.js';

// בתוך הפונקציה routes:
fastify.get('/tasks', async (request, reply) => {
  return tasks;
});
```

### שלב 2: הוספת API Method בקליינט
`client/src/services/api.js`

```javascript
export const api = {
  getMe: () => fetchApi('/me'),

  // הוסף כאן:
  getTasks: () => fetchApi('/tasks'),
};
```

### שלב 3: הוספת קומפוננטה בדשבורד
`client/src/components/Dashboard.jsx`

```jsx
const Dashboard = () => {
  const { data: tasks, loading } = useApi(api.getTasks);

  return (
    // ... בתוך stats-row או main-grid:
    <Card title="Tasks" className="feature-card">
      {loading ? 'Loading...' : (
        <ul>
          {tasks?.map(task => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      )}
    </Card>
  );
};
```

## 📦 דאטא זמין

| Endpoint | תיאור |
|----------|--------|
| `/api/me` | המשתמש המחובר |
| ⬇️ **להוסיף** | |
| `/api/team` | חברי הצוות |
| `/api/tasks` | משימות |
| `/api/notifications` | התראות |
| `/api/activities` | פעילות אחרונה |
| `/api/sprint` | התקדמות ספרינט |
| `/api/calendar` | אירועים קרובים |
| `/api/weather` | מזג אוויר |
| `/api/performance` | מדדי ביצועים |

## 🔧 פקודות Git

```bash
# יצירת branch חדש
git checkout -b feature/my-feature

# שמירת שינויים
git add .
git commit -m "feat: add my feature"

# דחיפה לשרת
git push origin feature/my-feature

# עדכון מ-main (כשיש קונפליקטים)
git fetch origin
git merge origin/main
# פתרון קונפליקטים...
git add .
git commit -m "merge: resolve conflicts"
```

## 🎨 CSS Classes זמינים

| Class | שימוש |
|-------|-------|
| `.stat-card` | כרטיס סטטיסטיקה קטן |
| `.feature-card` | כרטיס פיצ'ר גדול |
| `.badge`, `.badge-primary` | תגיות |
| `.avatar`, `.avatar-sm` | תמונות פרופיל |
| `.progress-bar` | בר התקדמות |
| `.list-item` | פריט ברשימה |
| `.btn`, `.btn-primary` | כפתורים |
| `.online-indicator` | נקודת סטטוס |

בהצלחה! 🚀
