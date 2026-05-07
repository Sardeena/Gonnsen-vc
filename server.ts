import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import cookieParser from "cookie-parser";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // Mock Notifications State
  const notifications: any[] = [];

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/notifications", (req, res) => {
    res.json(notifications);
  });

  app.post("/api/notifications/clear", (req, res) => {
    notifications.length = 0;
    res.json({ success: true });
  });

  app.post("/api/feedback", (req, res) => {
    const feedback = req.body;
    notifications.push({
      id: Date.now(),
      type: "FEEDBACK",
      title: "NEW CITIZEN REPORT",
      message: `${feedback.name} (#${feedback.charId}) submitted a ${feedback.type} report.`,
      time: new Date().toISOString(),
      priority: feedback.priority
    });
    res.json({ success: true });
  });

  app.post("/api/giveaways/apply", (req, res) => {
    const application = req.body;
    notifications.push({
      id: Date.now(),
      type: "GIVEAWAY_APP",
      title: "GIVEAWAY REQUISITION",
      message: `Citizen requested to host: ${application.prize}`,
      time: new Date().toISOString(),
      priority: "MEDIUM"
    });
    res.json({ success: true });
  });

  // Discord OAuth Endpoints
  app.get("/api/auth/discord/url", (req, res) => {
    const clientId = process.env.DISCORD_CLIENT_ID;
    const redirectUri = `${process.env.APP_URL}/auth/callback`;
    
    if (!clientId) {
      return res.status(500).json({ error: "DISCORD_CLIENT_ID not configured" });
    }

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope: "identify guilds",
    });

    const authUrl = `https://discord.com/api/oauth2/authorize?${params.toString()}`;
    res.json({ url: authUrl });
  });

  app.get("/auth/callback", async (req, res) => {
    const { code } = req.query;
    const clientId = process.env.DISCORD_CLIENT_ID;
    const clientSecret = process.env.DISCORD_CLIENT_SECRET;
    const redirectUri = `${process.env.APP_URL}/auth/callback`;

    if (!code) {
      return res.status(400).send("No code provided");
    }

    try {
      // Exchange code for token
      const tokenResponse = await axios.post(
        "https://discord.com/api/oauth2/token",
        new URLSearchParams({
          client_id: clientId!,
          client_secret: clientSecret!,
          grant_type: "authorization_code",
          code: code as string,
          redirect_uri: redirectUri,
        }),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      );

      const { access_token } = tokenResponse.data;

      // Get User Data
      const userResponse = await axios.get("https://discord.com/api/users/@me", {
        headers: { Authorization: `Bearer ${access_token}` },
      });

      // Get User Guilds to check roles (Simulated logic for this demo)
      // In a real app, you'd check if they are in your specific server
      const user = userResponse.data;

      // Create a session cookie
      res.cookie("discord_user", JSON.stringify({
        id: user.id,
        username: user.username,
        avatar: user.avatar,
        // For demo: randomly assign roles or based on username if needed
        role: user.username.toLowerCase().includes('admin') ? 'ADMIN' : 'MEMBER'
      }), {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Verification successful. Joining territory...</p>
          </body>
        </html>
      `);
    } catch (error: any) {
      console.error("OAuth Exchange Error:", error.response?.data || error.message);
      res.status(500).send("Authentication failed");
    }
  });

  app.get("/api/auth/me", (req, res) => {
    const user = req.cookies.discord_user;
    if (user) {
      res.json(JSON.parse(user));
    } else {
      res.status(401).json({ error: "Not authenticated" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("discord_user", {
      httpOnly: true,
      secure: true,
      sameSite: "none"
    });
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`REDIRECT URI: ${process.env.APP_URL}/auth/callback`);
  });
}

startServer();
