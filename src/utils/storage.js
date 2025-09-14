const REPORTS_KEY = "cw_reports_v1";
const USERS_KEY = "cw_users_v1";
const SESSION_KEY = "cw_session_v1";

export function saveReport(report) {
  const all = JSON.parse(localStorage.getItem(REPORTS_KEY) || "[]");
  all.unshift(report);
  localStorage.setItem(REPORTS_KEY, JSON.stringify(all));
}

export function getReports() {
  return JSON.parse(localStorage.getItem(REPORTS_KEY) || "[]");
}

export function saveUser(user) {
  const all = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  all.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(all));
}

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
