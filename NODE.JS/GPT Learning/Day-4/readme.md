In Day-4, I'll learn about advance middlewares 


Key patterns & best practices

Order matters — app.use(express.json()) must be registered before routes that read req.body.

Always call next() (or return a response). If you forget, request will hang.

Don’t both res.send() and next() — that causes “Cannot set headers after they are sent” or double responses. Either send or call next.

Use async wrapper for async route handlers to forward rejections to error middleware. (wrap above)

Keep middleware single-purpose — logger logs, auth checks only auth, validation only validates. Smaller = easier to test.

Mount routers with app.use('/api', apiRouter) to isolate middleware per area.

Error middleware signature must be 4 args (err, req, res, next) otherwise Express won’t treat it as error handler.

Use res.locals to pass data between middlewares (per-request storage):
res.locals.user = userObj; next(); then req handler can use res.locals.user.