/**
 * review-config.js
 * 
 * Central toggle for review mode. When true, the site hides
 * identifying information for double-blind peer review.
 * 
 * To restore everything after review: set UNDER_REVIEW = false
 */
window.GL_UNDER_REVIEW = false;

/**
 * Google sign-in on the Run Code page. false: nobody signs in, Google's
 * script is not loaded and no sign-in data is stored or sent.
 */
window.GL_GOOGLE_LOGIN = false;

// Forget a sign-in stored in this browser before the login was switched off
if (!window.GL_GOOGLE_LOGIN) {
  try {
    ['gl_google_user', 'gl_user_token', 'gl_user_profile'].forEach(function (key) {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });
  } catch (e) { /* storage blocked */ }
}
