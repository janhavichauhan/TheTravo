import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth } from '../firebase';

export const authService = {
  // Register new user
  async registerUser(email, password, displayName) {
    try {
      console.log('🔐 AUTH: Starting user registration...');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('📧 Email:', email);
      console.log('👤 Display Name:', displayName);
      
      // Create user account
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update user profile with display name
      if (displayName) {
        await updateProfile(user, {
          displayName: displayName
        });
      }
      
      console.log('✅ AUTH: User registered successfully!');
      console.log('🆔 User ID:', user.uid);
      console.log('📧 Email:', user.email);
      console.log('👤 Display Name:', user.displayName);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      
      return {
        success: true,
        user: {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
        }
      };
      
    } catch (error) {
      console.error('❌ AUTH: Registration error:', error);
      
      let errorMessage = 'Registration failed. Please try again.';
      
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'This email is already registered. Please use a different email or try logging in.';
          break;
        case 'auth/weak-password':
          errorMessage = 'Password is too weak. Please use at least 6 characters.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;
        case 'auth/operation-not-allowed':
          errorMessage = 'Email/password accounts are not enabled. Please contact support.';
          break;
        default:
          errorMessage = error.message;
      }
      
      return {
        success: false,
        error: errorMessage
      };
    }
  },

  // Sign in existing user
  async signInUser(email, password) {
    try {
      console.log('🔐 AUTH: Starting user sign in...');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('📧 Email:', email);
      
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      console.log('✅ AUTH: User signed in successfully!');
      console.log('🆔 User ID:', user.uid);
      console.log('📧 Email:', user.email);
      console.log('👤 Display Name:', user.displayName);
      console.log('⏰ Last Sign In:', user.metadata.lastSignInTime);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      
      return {
        success: true,
        user: {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
        }
      };
      
    } catch (error) {
      console.error('❌ AUTH: Sign in error:', error);
      
      let errorMessage = 'Sign in failed. Please try again.';
      
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email. Please check your email or sign up.';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password. Please try again.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;
        case 'auth/user-disabled':
          errorMessage = 'This account has been disabled. Please contact support.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed attempts. Please try again later.';
          break;
        default:
          errorMessage = error.message;
      }
      
      return {
        success: false,
        error: errorMessage
      };
    }
  },

  // Sign out user
  async signOutUser() {
    try {
      console.log('🔐 AUTH: Signing out user...');
      
      await signOut(auth);
      
      console.log('✅ AUTH: User signed out successfully!\n');
      
      return {
        success: true
      };
      
    } catch (error) {
      console.error('❌ AUTH: Sign out error:', error);
      
      return {
        success: false,
        error: 'Failed to sign out. Please try again.'
      };
    }
  },

  // Reset password
  async resetPassword(email) {
    try {
      console.log('🔐 AUTH: Sending password reset email...');
      console.log('📧 Email:', email);
      
      await sendPasswordResetEmail(auth, email);
      
      console.log('✅ AUTH: Password reset email sent successfully!\n');
      
      return {
        success: true
      };
      
    } catch (error) {
      console.error('❌ AUTH: Password reset error:', error);
      
      let errorMessage = 'Failed to send reset email. Please try again.';
      
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email address.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;
        default:
          errorMessage = error.message;
      }
      
      return {
        success: false,
        error: errorMessage
      };
    }
  },

  // Get current user
  getCurrentUser() {
    return auth.currentUser;
  },

  // Check if user is signed in
  isUserSignedIn() {
    return !!auth.currentUser;
  }
};