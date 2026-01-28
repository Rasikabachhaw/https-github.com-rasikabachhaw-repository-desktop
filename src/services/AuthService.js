import axios from 'axios';

class AuthService {
  constructor() {
    this.baseURL = '/api'; // Change this to your actual API base URL
    this.token = localStorage.getItem('token');
    
    // Set up axios defaults
    axios.defaults.headers.common['Authorization'] = this.token ? `Bearer ${this.token}` : '';
  }

  async login(email, password) {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));

      // Validate credentials
      if (!this.validateCredentials(email, password)) {
        throw new Error('Invalid email or password');
      }
      
      // Find the user to get their data
      let user = null;
      
      // First check predefined users
      const predefinedCredentials = [
        { email: 'admin@getnaukri.co', password: 'admin123', id: 1, name: 'Admin', role: 'admin', permissions: ['read', 'write', 'admin'] },
        { email: 'admin@example.com', password: 'password', id: 2, name: 'Admin', role: 'admin', permissions: ['read', 'write', 'admin'] },
        { email: 'test@example.com', password: 'test123', id: 3, name: 'Test User', role: 'admin', permissions: ['read', 'write', 'admin'] }
      ];
      
      const predefinedUser = predefinedCredentials.find(cred => 
        cred.email.toLowerCase() === email.toLowerCase() && 
        cred.password === password
      );
      
      if (predefinedUser) {
        user = {
          id: predefinedUser.id,
          email: email,
          name: predefinedUser.name,
          role: predefinedUser.role,
          permissions: predefinedUser.permissions
        };
      } else {
        // Check registered users
        try {
          const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
          const registeredUser = users.find(user => 
            user.email.toLowerCase() === email.toLowerCase() && 
            user.password === password
          );
          
          if (registeredUser) {
            user = {
              id: registeredUser.id,
              email: registeredUser.email,
              name: registeredUser.name,
              role: registeredUser.role || 'user',
              permissions: registeredUser.permissions || ['read']
            };
          }
        } catch (error) {
          console.error('Error finding registered user:', error);
          throw new Error('Authentication error');
        }
      }
      
      if (!user) {
        throw new Error('Invalid email or password');
      }
      
      // Generate response
      const response = {
        success: true,
        token: this.generateToken(),
        user: user
      };

      this.setToken(response.token);
      this.setUser(response.user);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  }

  async register(userData) {
    try {
      // In a real application, this would make an API call to register a new user
      // For now, we'll simulate registration and store the user locally
      
      // Get existing users from localStorage or initialize empty array
      let users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      
      // Check if user already exists
      const userExists = users.some(user => user.email.toLowerCase() === userData.email.toLowerCase());
      if (userExists) {
        throw new Error('User with this email already exists');
      }
      
      // Create new user
      const newUser = {
        id: Date.now(),
        email: userData.email,
        name: userData.name,
        password: userData.password, // In a real app, this would be hashed
        role: 'user',
        permissions: ['read'],
        createdAt: new Date().toISOString()
      };
      
      // Add new user to the list
      users.push(newUser);
      
      // Save updated users list to localStorage
      localStorage.setItem('registeredUsers', JSON.stringify(users));
      
      const response = {
        success: true,
        message: 'Registration successful',
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          role: newUser.role,
          permissions: newUser.permissions
        }
      };

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));

      return response;
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  }

  async forgotPassword(email) {
    try {
      // In a real application, this would send a password reset email
      // For now, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 800));
      
      return {
        success: true,
        message: 'Password reset link sent to your email'
      };
    } catch (error) {
      throw new Error(error.message || 'Failed to send reset link');
    }
  }

  async resetPassword(token, newPassword) {
    try {
      // In a real application, this would verify the token and reset password
      // For now, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 800));
      
      return {
        success: true,
        message: 'Password reset successful'
      };
    } catch (error) {
      throw new Error(error.message || 'Failed to reset password');
    }
  }

  logout() {
    this.removeToken();
    this.removeUser();
    delete axios.defaults.headers.common['Authorization'];
  }

  isAuthenticated() {
    const token = localStorage.getItem('token');
    if (!token) return false;

    // Check if token is expired
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp > currentTime;
    } catch (error) {
      return false;
    }
  }

  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  getUserPermissions() {
    const user = this.getCurrentUser();
    return user ? user.permissions || [] : [];
  }

  hasPermission(permission) {
    const permissions = this.getUserPermissions();
    return permissions.includes(permission);
  }

  // Private methods
  setToken(token) {
    localStorage.setItem('token', token);
    this.token = token;
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  removeToken() {
    localStorage.removeItem('token');
    this.token = null;
    delete axios.defaults.headers.common['Authorization'];
  }

  setUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  removeUser() {
    localStorage.removeItem('user');
  }

  generateToken() {
    // In a real app, tokens would come from your backend
    // This is just for simulation purposes
    const payload = {
      exp: Math.floor(Date.now() / 1000) + (60 * 60), // Token expires in 1 hour
      user: 'admin'
    };
    
    // Simple JWT-like token generation (not secure, just for demo)
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = btoa(JSON.stringify(payload));
    const signature = btoa('signature'); // In real app, this would be properly signed
    
    return `${header}.${body}.${signature}`;
  }

  validateCredentials(email, password) {
    // In a real application, this validation would happen on the server
    // First check predefined admin credentials
    const predefinedCredentials = [
      { email: 'admin@getnaukri.co', password: 'admin123' },
      { email: 'admin@example.com', password: 'password' },
      { email: 'test@example.com', password: 'test123' }
    ];
    
    // Check if it's a predefined credential
    const isPredefinedUser = predefinedCredentials.some(cred => 
      cred.email.toLowerCase() === email.toLowerCase() && 
      cred.password === password
    );
    
    if (isPredefinedUser) {
      return true;
    }
    
    // Check if it's a registered user
    try {
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const registeredUser = users.find(user => 
        user.email.toLowerCase() === email.toLowerCase() && 
        user.password === password
      );
      
      return !!registeredUser;
    } catch (error) {
      console.error('Error validating registered users:', error);
      return false;
    }
  }
}

export default new AuthService();