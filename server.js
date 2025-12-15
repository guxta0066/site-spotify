const express = require("express");
const axios = require("axios");
const cors = require("cors");
const path = require("path");
const querystring = require("querystring");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Serve arquivos estáticos da pasta public
app.use(express.static(path.join(__dirname, "public")));

// Rota raiz - serve index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Rota de login com Spotify
app.get("/login", (req, res) => {
    const scope = "playlist-modify-public playlist-modify-private playlist-read-private";
    const redirect_uri = process.env.REDIRECT_URI;
    const client_id = process.env.CLIENT_ID;

    const authURL = `https://accounts.spotify.com/authorize?response_type=code&client_id=${client_id}&scope=${encodeURIComponent(scope)}&redirect_uri=${encodeURIComponent(redirect_uri)}`;
    res.redirect(authURL);
});

// Rota callback do Spotify
app.get("/callback", async (req, res) => {
    const code = req.query.code || null;
    const client_id = process.env.CLIENT_ID;
    const client_secret = process.env.CLIENT_SECRET;
    const redirect_uri = process.env.REDIRECT_URI;

    try {
        const tokenResponse = await axios({
            method: "post",
            url: "https://accounts.spotify.com/api/token",
            data: querystring.stringify({
                grant_type: "authorization_code",
                code: code,
                redirect_uri: redirect_uri
            }),
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Basic ${Buffer.from(client_id + ":" + client_secret).toString("base64")}`
            }
        });

        const access_token = tokenResponse.data.access_token;
        res.send(`Login feito! Access token: ${access_token}`);
    } catch (err) {
        console.error(err);
        res.send("Erro ao pegar o token");
    }
});

// Inicia servidor
app.listen(3000, () => {
    console.log("Servidor ligado em http://127.0.0.1:3000");
});
