// Current logged-in user
export const currentUser = {
  id: 1,
  name: "Oz Keisar",
  role: "Solution Architect",
  avatar: "OK",
  email: "oz@company.com"
};

// Team Members (8 members)
export const team = [
  { id: 1, name: "Sarah Cohen", role: "Team Lead", avatar: "SC", online: true },
  { id: 2, name: "Dan Levy", role: "Frontend Dev", avatar: "DL", online: true },
  { id: 3, name: "Maya Rosen", role: "Backend Dev", avatar: "MR", online: false },
  { id: 4, name: "Yoni Katz", role: "Designer", avatar: "YK", online: true },
  { id: 5, name: "Noa Shapira", role: "QA Engineer", avatar: "NS", online: false },
  { id: 6, name: "Amit Ben-David", role: "DevOps", avatar: "AB", online: true },
  { id: 7, name: "Tal Goldstein", role: "Product Manager", avatar: "TG", online: true },
  { id: 8, name: "Ori Mizrachi", role: "Full Stack Dev", avatar: "OM", online: false }
];

// Tasks (10 tasks with different statuses)
export const tasks = [
  { id: 1, title: "Fix login bug", status: "done", priority: "high", assignee: "Dan Levy" },
  { id: 2, title: "Design new dashboard", status: "in-progress", priority: "high", assignee: "Yoni Katz" },
  { id: 3, title: "Write API tests", status: "todo", priority: "medium", assignee: "Noa Shapira" },
  { id: 4, title: "Update dependencies", status: "in-progress", priority: "low", assignee: "Amit Ben-David" },
  { id: 5, title: "Code review PR #42", status: "todo", priority: "high", assignee: "Maya Rosen" },
  { id: 6, title: "Deploy to staging", status: "done", priority: "medium", assignee: "Amit Ben-David" },
  { id: 7, title: "User research analysis", status: "in-progress", priority: "medium", assignee: "Tal Goldstein" },
  { id: 8, title: "Implement dark mode", status: "todo", priority: "low", assignee: "Dan Levy" },
  { id: 9, title: "Database optimization", status: "todo", priority: "high", assignee: "Maya Rosen" },
  { id: 10, title: "Mobile responsive fix", status: "in-progress", priority: "medium", assignee: "Ori Mizrachi" }
];

// Notifications (6 notifications)
export const notifications = [
  { id: 1, type: "mention", message: "Sarah mentioned you in a comment", time: "5 min ago", read: false },
  { id: 2, type: "task", message: "Task 'Fix login bug' was completed", time: "1 hour ago", read: false },
  { id: 3, type: "pr", message: "New PR ready for review", time: "2 hours ago", read: true },
  { id: 4, type: "deploy", message: "Deployment to staging successful", time: "3 hours ago", read: true },
  { id: 5, type: "comment", message: "New comment on your task", time: "5 hours ago", read: false },
  { id: 6, type: "system", message: "System maintenance scheduled", time: "1 day ago", read: true }
];

// Recent Activities (8 activities)
export const activities = [
  { id: 1, user: "Sarah Cohen", action: "created", target: "new sprint", time: "10 min ago" },
  { id: 2, user: "Dan Levy", action: "pushed", target: "3 commits to main", time: "25 min ago" },
  { id: 3, user: "Maya Rosen", action: "merged", target: "PR #41", time: "1 hour ago" },
  { id: 4, user: "Yoni Katz", action: "uploaded", target: "design mockups", time: "2 hours ago" },
  { id: 5, user: "Noa Shapira", action: "completed", target: "test suite", time: "3 hours ago" },
  { id: 6, user: "Amit Ben-David", action: "deployed", target: "v2.1.0 to staging", time: "4 hours ago" },
  { id: 7, user: "Tal Goldstein", action: "updated", target: "sprint backlog", time: "5 hours ago" },
  { id: 8, user: "Ori Mizrachi", action: "fixed", target: "critical bug #123", time: "6 hours ago" }
];

// Sprint Progress
export const sprint = {
  name: "Sprint 14",
  startDate: "2024-01-15",
  endDate: "2024-01-29",
  totalPoints: 50,
  completedPoints: 32,
  daysRemaining: 5
};

// Calendar Events (5 upcoming events)
export const calendar = [
  { id: 1, title: "Daily Standup", date: "Today", time: "09:00" },
  { id: 2, title: "Sprint Review", date: "Today", time: "14:00" },
  { id: 3, title: "1:1 with Manager", date: "Tomorrow", time: "10:00" },
  { id: 4, title: "Tech Talk: React 19", date: "Tomorrow", time: "15:00" },
  { id: 5, title: "Sprint Planning", date: "Thursday", time: "09:00" }
];

// Weather (mock)
export const weather = {
  location: "Tel Aviv",
  temperature: 22,
  condition: "Sunny",
  humidity: 65,
  icon: "☀️"
};

// Performance Metrics
export const performance = {
  velocity: [42, 38, 45, 50, 32],
  labels: ["Sprint 10", "Sprint 11", "Sprint 12", "Sprint 13", "Sprint 14"],
  avgCycleTime: 3.2,
  deployFrequency: "2/week"
};
