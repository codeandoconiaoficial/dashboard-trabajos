import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { User } from '../models';

// Configuración de Google OAuth
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  callbackURL: process.env.GOOGLE_OAUTH_CALLBACK_URL!
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // El perfil de Google contiene la información del usuario
    const googleUser = {
      id: profile.id,
      displayName: profile.displayName,
      emails: profile.emails,
      photos: profile.photos
    };

    return done(null, googleUser as unknown as Express.User);
  } catch (error) {
    console.error('Error in Google OAuth strategy:', error);
    return done(error, false);
  }
}));

// Configuración de JWT Strategy
passport.use(new JwtStrategy({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET!
}, async (payload, done) => {
  try {
    const user = await User.findById(payload.userId).select('-invitationToken -invitationExpiresAt');
    
    if (user && user.estado === 'activo') {
      return done(null, user);
    }
    
    return done(null, false);
  } catch (error) {
    console.error('Error in JWT strategy:', error);
    return done(error, false);
  }
}));

// Serialización del usuario para la sesión
passport.serializeUser((user: Express.User, done) => {
  done(null, user);
});

passport.deserializeUser((user: Express.User, done) => {
  done(null, user);
});

export default passport;

