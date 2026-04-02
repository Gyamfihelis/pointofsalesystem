/* 
  Simulated Database for SwiftPOS Users 
  Persistence is handled via localStorage for demo purposes.
*/

// Roles Definition
export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  CASHIER: 'cashier'
};

// Default User Records
const INITIAL_USERS = [
  { 
    id: 'usr_001', 
    username: 'admin', 
    password: 'admin123', 
    name: 'Admin User', 
    role: ROLES.ADMIN, 
    email: 'admin@swiftpos.gh',
    status: 'active',
    lastLogin: '2026-04-02T13:00:00Z',
    avatar: 'A',
    permissions: ['all']
  },
  { 
    id: 'usr_002', 
    username: 'manager', 
    password: 'mgr123', 
    name: 'Store Manager', 
    role: ROLES.MANAGER, 
    email: 'manager@swiftpos.gh',
    status: 'active',
    lastLogin: '2026-04-02T14:30:00Z',
    avatar: 'M',
    permissions: ['manage_inventory', 'view_reports', 'manage_staff']
  },
  { 
    id: 'usr_003', 
    username: 'cashier', 
    password: 'cash123', 
    name: 'Cashier One', 
    role: ROLES.CASHIER, 
    email: 'cashier1@swiftpos.gh',
    status: 'active',
    lastLogin: '2026-04-02T08:15:00Z',
    avatar: 'C',
    permissions: ['point_of_sale']
  }
];

// DB Operations
export const UsersDB = {
  // Initialize DB in localStorage if it doesn't exist
  init: () => {
    if (!localStorage.getItem('swiftpos_users')) {
      localStorage.setItem('swiftpos_users', JSON.stringify(INITIAL_USERS));
    }
  },

  // Get all users
  getAll: () => {
    UsersDB.init();
    return JSON.parse(localStorage.getItem('swiftpos_users'));
  },

  // Authenticate user
  authenticate: (username, password) => {
    const users = UsersDB.getAll();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      // Update lastLogin
      user.lastLogin = new Date().toISOString();
      UsersDB.update(user);
      return { ...user };
    }
    return null;
  },

  // Update user record
  update: (updatedUser) => {
    const users = UsersDB.getAll();
    const index = users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem('swiftpos_users', JSON.stringify(users));
      return true;
    }
    return false;
  },

  // Create new user
  create: (userData) => {
    const users = UsersDB.getAll();
    const newUser = {
      ...userData,
      id: `usr_${Date.now()}`,
      status: 'active',
      lastLogin: null
    };
    users.push(newUser);
    localStorage.setItem('swiftpos_users', JSON.stringify(users));
    return newUser;
  }
};
