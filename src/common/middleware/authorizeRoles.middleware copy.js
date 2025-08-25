// auth.middleware.js
export const auth = async (req, res, next) => {
  // JWT یا session رو بررسی کن و req.user رو ست کن
  // ...
  next();
};

// authorize.middleware.js
export const authorizeRoles =
  (...allowedRoles) =>
  (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: "توکن موجود نیست" });

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "دسترسی غیرمجاز" });
    }

    next();
  };
