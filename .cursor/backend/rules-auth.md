# 🔐 Reglas de Autenticación

## 🎯 Stack de Autenticación

- **Google OAuth 2.0** - Login principal
- **JWT** - Access tokens (15 min)
- **Refresh Tokens** - (7 días)
- **Cookies httpOnly** - Almacenamiento seguro
- **Passport.js** - Estrategias de auth

---

## 🔑 Google OAuth

### Configuración

```typescript
// config/passport.ts
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  callbackURL: process.env.GOOGLE_OAUTH_CALLBACK_URL!
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const googleUser = {
      id: profile.id,
      displayName: profile.displayName,
      emails: profile.emails,
      photos: profile.photos
    };
    return done(null, googleUser);
  } catch (error) {
    return done(error, false);
  }
}));
```

### Rutas OAuth

```typescript
// Login con Google
router.get('/auth/google', passport.authenticate('google', {
  scope: ['profile', 'email']
}));

// Callback
router.get('/auth/google/callback', 
  passport.authenticate('google'),
  async (req, res) => {
    // Generar tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    
    // Configurar cookies
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000
    });
    
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    
    res.redirect(process.env.FRONTEND_URL + '/dashboard');
  }
);
```

---

## 🎫 JWT Tokens

### Generación

```typescript
import jwt from 'jsonwebtoken';

export const generateAccessToken = (user: IUser) => {
  return jwt.sign(
    { userId: user._id, email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: '15m' }
  );
};

export const generateRefreshToken = (user: IUser) => {
  return jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }
  );
};
```

### Verificación

```typescript
export const verifyToken = (token: string) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!);
  } catch (error) {
    throw new Error('Token inválido');
  }
};
```

---

## 🛡️ Middleware de Autenticación

```typescript
// middleware/auth.ts
export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = req.cookies.accessToken || 
                  req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      res.status(401).json({
        success: false,
        error: 'Token requerido'
      });
      return;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    const user = await User.findById(decoded.userId);

    if (!user || user.estado !== 'activo') {
      res.status(401).json({
        success: false,
        error: 'Usuario no válido'
      });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      error: 'Token inválido'
    });
  }
};
```

---

## 👤 Roles y Permisos

### Middleware de Roles

```typescript
export const requireRole = (roles: UserRole | UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Autenticación requerida'
      });
      return;
    }

    const userRoles = Array.isArray(roles) ? roles : [roles];
    
    if (!userRoles.includes(req.user.rol)) {
      res.status(403).json({
        success: false,
        error: 'Permisos insuficientes'
      });
      return;
    }

    next();
  };
};

// Uso
router.post('/usuarios/invite', requireAuth, requireRole('admin'), inviteUser);
```

---

## 🔄 Refresh Token

```typescript
export const refreshToken = asyncHandler(async (req, res, next) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return next(createError('Refresh token no encontrado', 401));
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET!) as any;
    const user = await User.findById(decoded.userId);

    if (!user || user.estado !== 'activo') {
      return next(createError('Usuario no válido', 401));
    }

    const newAccessToken = generateAccessToken(user);

    res.cookie('accessToken', newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000
    });

    res.json({
      success: true,
      data: { accessToken: newAccessToken }
    });
  } catch (error) {
    return next(createError('Refresh token inválido', 401));
  }
});
```

---

## 🚪 Logout

```typescript
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  
  res.json({
    success: true,
    message: 'Sesión cerrada exitosamente'
  });
});
```

---

## ✅ Mejores Prácticas

1. **Cookies httpOnly** - Prevenir XSS
2. **Tokens con expiración corta** - Access: 15min, Refresh: 7días
3. **HTTPS en producción** - secure: true
4. **Refresh token automático** en interceptor
5. **Verificar estado del usuario** en cada request
6. **Rate limiting** en rutas de auth

---

## 📚 Recursos

- [Passport.js Docs](http://www.passportjs.org/)
- [JWT.io](https://jwt.io/)

---

**Última actualización:** 2025-10-03

