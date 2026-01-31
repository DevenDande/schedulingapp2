import { useState, useEffect } from 'react';

interface User {
  employeeCode: string;
  name: string;
  role: 'MD' | 'CRNA';
  status: {
    date: string;
    workingToday: boolean;
    goneHome: boolean;
    breaks: {
      am: boolean;
      lunch: boolean;
      pm: boolean;
    };
    timestamps: {
      signIn: string | null;
      signOut: string | null;
      am: string | null;
      lunch: string | null;
      pm: string | null;
    };
    inCharge: boolean;
  };
}

const DUMMY_USERS: User[] = [
  {
    employeeCode: 'MD1',
    name: 'MD 1',
    role: 'MD',
    status: {
      date: '',
      workingToday: false,
      goneHome: false,
      breaks: { am: false, lunch: false, pm: false },
      timestamps: { signIn: null, signOut: null, am: null, lunch: null, pm: null },
      inCharge: false,
    },
  },
  {
    employeeCode: 'MD2',
    name: 'MD 2',
    role: 'MD',
    status: {
      date: '',
      workingToday: false,
      goneHome: false,
      breaks: { am: false, lunch: false, pm: false },
      timestamps: { signIn: null, signOut: null, am: null, lunch: null, pm: null },
      inCharge: false,
    },
  },
  {
    employeeCode: 'MD3',
    name: 'MD 3',
    role: 'MD',
    status: {
      date: '',
      workingToday: false,
      goneHome: false,
      breaks: { am: false, lunch: false, pm: false },
      timestamps: { signIn: null, signOut: null, am: null, lunch: null, pm: null },
      inCharge: false,
    },
  },
  {
    employeeCode: 'CRNA1',
    name: 'CRNA 1',
    role: 'CRNA',
    status: {
      date: '',
      workingToday: false,
      goneHome: false,
      breaks: { am: false, lunch: false, pm: false },
      timestamps: { signIn: null, signOut: null, am: null, lunch: null, pm: null },
      inCharge: false,
    },
  },
  {
    employeeCode: 'CRNA2',
    name: 'CRNA 2',
    role: 'CRNA',
    status: {
      date: '',
      workingToday: false,
      goneHome: false,
      breaks: { am: false, lunch: false, pm: false },
      timestamps: { signIn: null, signOut: null, am: null, lunch: null, pm: null },
      inCharge: false,
    },
  },
  {
    employeeCode: 'CRNA3',
    name: 'CRNA 3',
    role: 'CRNA',
    status: {
      date: '',
      workingToday: false,
      goneHome: false,
      breaks: { am: false, lunch: false, pm: false },
      timestamps: { signIn: null, signOut: null, am: null, lunch: null, pm: null },
      inCharge: false,
    },
  },
];

function getTodayDate(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

function getCurrentTime(): string {
  const now = new Date();
  return now.toTimeString().split(' ')[0].substring(0, 5);
}

function getStorageKey(date: string): string {
  return `healthapp-statuses-${date}`;
}

function loadTodayStatuses(): User[] {
  const today = getTodayDate();
  const key = getStorageKey(today);
  const stored = localStorage.getItem(key);

  if (stored) {
    return JSON.parse(stored);
  }

  return DUMMY_USERS.map((user) => ({
    ...user,
    status: {
      ...user.status,
      date: today,
    },
  }));
}

function saveTodayStatuses(users: User[]): void {
  const today = getTodayDate();
  const key = getStorageKey(today);
  localStorage.setItem(key, JSON.stringify(users));
}

function loadCurrentUser(): User | null {
  const stored = localStorage.getItem('healthapp-current-user');
  return stored ? JSON.parse(stored) : null;
}

function saveCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem('healthapp-current-user', JSON.stringify(user));
  } else {
    localStorage.removeItem('healthapp-current-user');
  }
}

function LoginScreen({ onLogin }: { onLogin: (user: User) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== 'password') {
      setError('Invalid password');
      return;
    }

    const user = DUMMY_USERS.find((u) => u.employeeCode === username);
    if (!user) {
      setError('Invalid employee code');
      return;
    }

    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Scheduling App Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
              Employee Code
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., MD1, CRNA1"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Login
          </button>
        </form>
        <div className="mt-6 text-sm text-gray-600">
          <p className="font-medium mb-2">Demo accounts:</p>
          <p>MD1, MD2, MD3</p>
          <p>CRNA1, CRNA2, CRNA3</p>
          <p className="mt-2">Password: <span className="font-mono">password</span></p>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ currentUser, onLogout }: { currentUser: User; onLogout: () => void }) {
  const [users, setUsers] = useState<User[]>([]);
  const [reportFromDate, setReportFromDate] = useState(getTodayDate());
  const [reportToDate, setReportToDate] = useState(getTodayDate());

  useEffect(() => {
    const loadedUsers = loadTodayStatuses();
    setUsers(loadedUsers);
  }, []);

  useEffect(() => {
    if (users.length > 0) {
      saveTodayStatuses(users);
    }
  }, [users]);

  const getCurrentUserStatus = (): User => {
    return users.find((u) => u.employeeCode === currentUser.employeeCode) || currentUser;
  };

  const handleWorkingToday = () => {
    setUsers((prev) =>
      prev.map((u) =>
        u.employeeCode === currentUser.employeeCode
          ? {
              ...u,
              status: {
                ...u.status,
                workingToday: true,
                timestamps: {
                  ...u.status.timestamps,
                  signIn: getCurrentTime(),
                },
              },
            }
          : u
      )
    );
  };

  const handleBreak = (breakType: 'am' | 'lunch' | 'pm') => {
    setUsers((prev) =>
      prev.map((u) =>
        u.employeeCode === currentUser.employeeCode
          ? {
              ...u,
              status: {
                ...u.status,
                breaks: {
                  ...u.status.breaks,
                  [breakType]: true,
                },
                timestamps: {
                  ...u.status.timestamps,
                  [breakType]: getCurrentTime(),
                },
              },
            }
          : u
      )
    );
  };

  const handleGoingHome = () => {
    setUsers((prev) =>
      prev.map((u) =>
        u.employeeCode === currentUser.employeeCode
          ? {
              ...u,
              status: {
                ...u.status,
                goneHome: true,
                timestamps: {
                  ...u.status.timestamps,
                  signOut: getCurrentTime(),
                },
              },
            }
          : u
      )
    );
  };

  const handleTakeCharge = () => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.role === 'MD') {
          if (u.employeeCode === currentUser.employeeCode) {
            return {
              ...u,
              status: {
                ...u.status,
                inCharge: true,
              },
            };
          } else {
            return {
              ...u,
              status: {
                ...u.status,
                inCharge: false,
              },
            };
          }
        }
        return u;
      })
    );
  };

  const handleDownloadReport = (fromDate: string, toDate: string) => {
    const header = 'Employee ID,Date,Sign in time,Sign out time,AM break time,Lunch break time,PM break time\n';
    const allRows: string[] = [];

    const start = new Date(fromDate);
    const end = new Date(toDate);

    for (let date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
      const dateStr = date.toISOString().split('T')[0];
      const key = getStorageKey(dateStr);
      const stored = localStorage.getItem(key);

      if (stored) {
        const dayUsers: User[] = JSON.parse(stored);
        dayUsers.forEach((u) => {
          allRows.push([
            u.employeeCode,
            u.status.date || dateStr,
            u.status.timestamps.signIn || '',
            u.status.timestamps.signOut || '',
            u.status.timestamps.am || '',
            u.status.timestamps.lunch || '',
            u.status.timestamps.pm || '',
          ].join(','));
        });
      } else {
        DUMMY_USERS.forEach((u) => {
          allRows.push([
            u.employeeCode,
            dateStr,
            '',
            '',
            '',
            '',
            '',
          ].join(','));
        });
      }
    }

    const csv = header + allRows.join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance-report-${fromDate}-to-${toDate}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const myStatus = getCurrentUserStatus();
  const someoneInCharge = users.some((u) => u.role === 'MD' && u.status.inCharge);
  const canTakeCharge = currentUser.role === 'MD' && myStatus.status.workingToday && !someoneInCharge;

  const handleResetAllStatuses = () => {
    if (confirm('Are you sure you want to reset all statuses for today? This will clear all check-ins, breaks, and sign-outs.')) {
      const today = getTodayDate();
      const resetUsers = DUMMY_USERS.map((user) => ({
        ...user,
        status: {
          date: today,
          workingToday: false,
          goneHome: false,
          breaks: { am: false, lunch: false, pm: false },
          timestamps: { signIn: null, signOut: null, am: null, lunch: null, pm: null },
          inCharge: false,
        },
      }));
      setUsers(resetUsers);
      saveTodayStatuses(resetUsers);
    }
  };

  const mds = users.filter((u) => u.role === 'MD');
  const crnas = users.filter((u) => u.role === 'CRNA');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Scheduling App</h1>
            <div className="flex items-center gap-4">
              <button
                onClick={handleResetAllStatuses}
                className="text-sm px-3 py-1.5 bg-red-100 text-red-700 rounded-md hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                Reset Today
              </button>
              <div className="text-sm text-gray-600">
                <span className="font-medium">{currentUser.name}</span>
                <span className="mx-2">•</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {currentUser.role}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="text-sm text-gray-600 hover:text-gray-900 focus:outline-none focus:underline"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">My Actions</h2>

              <div className="space-y-3">
                <button
                  onClick={handleWorkingToday}
                  disabled={myStatus.status.workingToday}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {myStatus.status.workingToday ? "Already Signed In" : "I'm Working Today"}
                </button>

                {myStatus.status.workingToday && !myStatus.status.goneHome && (
                  <div className="space-y-2 pt-2">
                    <p className="text-sm font-medium text-gray-700">Breaks</p>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={myStatus.status.breaks.am}
                        onChange={() => handleBreak('am')}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500 focus:ring-2 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        AM Break
                        {myStatus.status.timestamps.am && (
                          <span className="ml-2 text-gray-500">({myStatus.status.timestamps.am})</span>
                        )}
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={myStatus.status.breaks.lunch}
                        onChange={() => handleBreak('lunch')}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500 focus:ring-2 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        Lunch Break
                        {myStatus.status.timestamps.lunch && (
                          <span className="ml-2 text-gray-500">({myStatus.status.timestamps.lunch})</span>
                        )}
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={myStatus.status.breaks.pm}
                        onChange={() => handleBreak('pm')}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500 focus:ring-2 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        PM Break
                        {myStatus.status.timestamps.pm && (
                          <span className="ml-2 text-gray-500">({myStatus.status.timestamps.pm})</span>
                        )}
                      </span>
                    </label>
                  </div>
                )}

                <button
                  onClick={handleGoingHome}
                  disabled={!myStatus.status.workingToday || myStatus.status.goneHome}
                  className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {myStatus.status.goneHome ? "Already Gone Home" : "I'm Going Home"}
                </button>

                {currentUser.role === 'MD' && (
                  <button
                    onClick={handleTakeCharge}
                    disabled={!canTakeCharge || myStatus.status.inCharge}
                    className="w-full px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    {myStatus.status.inCharge
                      ? "You're In Charge Today"
                      : someoneInCharge
                      ? "Another MD In Charge"
                      : "Take Charge Today"}
                  </button>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Download Report</h3>
                <div className="space-y-2">
                  <div>
                    <label htmlFor="fromDate" className="block text-xs text-gray-600 mb-1">
                      From Date
                    </label>
                    <input
                      id="fromDate"
                      type="date"
                      value={reportFromDate}
                      onChange={(e) => setReportFromDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="toDate" className="block text-xs text-gray-600 mb-1">
                      To Date
                    </label>
                    <input
                      id="toDate"
                      type="date"
                      value={reportToDate}
                      onChange={(e) => setReportToDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    onClick={() => handleDownloadReport(reportFromDate, reportToDate)}
                    disabled={reportFromDate > reportToDate}
                    className="w-full px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-700 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    Download Report
                  </button>
                  {reportFromDate > reportToDate && (
                    <p className="text-xs text-red-600">From date must be before or equal to To date</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Colleagues</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Physicians (MD)</h3>
                  <div className="space-y-2">
                    {mds.map((user) => (
                      <div
                        key={user.employeeCode}
                        className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 bg-gray-50 rounded-md border border-gray-200"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              user.status.workingToday && !user.status.goneHome
                                ? 'bg-green-500'
                                : 'bg-gray-300'
                            }`}
                          />
                          <span className="font-medium text-gray-900">{user.employeeCode}</span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                            {user.role}
                          </span>
                          {user.status.inCharge && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
                              In Charge Today
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                          {user.status.breaks.am && (
                            <span>AM: {user.status.timestamps.am}</span>
                          )}
                          {user.status.breaks.lunch && (
                            <span>Lunch: {user.status.timestamps.lunch}</span>
                          )}
                          {user.status.breaks.pm && (
                            <span>PM: {user.status.timestamps.pm}</span>
                          )}
                          {user.status.goneHome && user.status.timestamps.signOut && (
                            <span className="text-red-600">Home: {user.status.timestamps.signOut}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Anesthesia Providers (CRNA)</h3>
                  <div className="space-y-2">
                    {crnas.map((user) => (
                      <div
                        key={user.employeeCode}
                        className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 bg-gray-50 rounded-md border border-gray-200"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              user.status.workingToday && !user.status.goneHome
                                ? 'bg-green-500'
                                : 'bg-gray-300'
                            }`}
                          />
                          <span className="font-medium text-gray-900">{user.employeeCode}</span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-100 text-teal-800">
                            {user.role}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                          {user.status.breaks.am && (
                            <span>AM: {user.status.timestamps.am}</span>
                          )}
                          {user.status.breaks.lunch && (
                            <span>Lunch: {user.status.timestamps.lunch}</span>
                          )}
                          {user.status.breaks.pm && (
                            <span>PM: {user.status.timestamps.pm}</span>
                          )}
                          {user.status.goneHome && user.status.timestamps.signOut && (
                            <span className="text-red-600">Home: {user.status.timestamps.signOut}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const user = loadCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    saveCurrentUser(user);
  };

  const handleLogout = () => {
    const today = getTodayDate();
    const key = getStorageKey(today);
    const stored = localStorage.getItem(key);

    if (stored && currentUser) {
      const users: User[] = JSON.parse(stored);
      const updatedUsers = users.map((u) =>
        u.employeeCode === currentUser.employeeCode
          ? {
              ...u,
              status: {
                date: today,
                workingToday: false,
                goneHome: false,
                breaks: { am: false, lunch: false, pm: false },
                timestamps: { signIn: null, signOut: null, am: null, lunch: null, pm: null },
                inCharge: u.status.inCharge,
              },
            }
          : u
      );
      localStorage.setItem(key, JSON.stringify(updatedUsers));
    }

    setCurrentUser(null);
    saveCurrentUser(null);
  };

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <Dashboard currentUser={currentUser} onLogout={handleLogout} />;
}

export default App;
