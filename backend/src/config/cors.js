export const corsOptions = {
  origin: (origin, callback) => {
    const allowed = process.env.CORS_ORIGIN;

    // allow server-to-server or no-origin requests
    if (!origin) return callback(null, true);

    return callback(null, origin === allowed);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
