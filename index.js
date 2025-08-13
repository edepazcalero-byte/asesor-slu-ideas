const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8787;
const API_KEY = process.env.API_KEY || "dev-key";

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.post("/ideas/daily", (req, res) => {
  const key = req.headers["x-api-key"];
  if (key !== API_KEY) return res.status(401).json({ error: "Unauthorized" });

  const now = new Date();
  const channel = (req.body?.channels?.[0]) || "linkedin";
  const utm = req.body?.utm || {};
  const landingBase = req.body?.extras?.landing_url || "https://tu-dominio.com/psc/benchmark";
  const landing = `${landingBase}?utm_source=${utm.source || channel}&utm_medium=${utm.medium || "paid_social"}&utm_campaign=${utm.campaign || "psc_leads"}`;

  const response = {
    id: `idea_${now.toISOString().slice(0,10)}_001`,
    focus: req.body?.focus || "PSC",
    recommended_channel: channel,
    score: { virality: 0.62, conversion_intent: 0.78, compliance_risk: 0.12 },
    headline: "Tu plan de empleo en 90 días: menos rotación, más compromiso",
    copy_main: "Implementa un plan de empleo colectivo en 90 días: eficiente fiscalmente y atractivo para tu pyme. Te hacemos un benchmark gratuito y sin compromiso.",
    copy_short: "PSC en 90 días. Benchmark gratis. ¿Hablamos?",
    hook: req.body?.extras?.offer_hook || "Benchmark gratuito de beneficios sociales",
    cta: "Reserva una demo de 15 minutos",
    hashtags: ["#PrevisiónSocial","#PlanesDeEmpleo","#RRHH","#Pymes","#Beneficios"],
    format: {
      type: channel === "linkedin" ? "single_image" : "short_video",
      aspect_ratio: channel === "linkedin" ? "1.91:1" : "9:16",
      length_seconds: channel === "linkedin" ? null : 20,
      asset_prompts: [
        "Creativo estático con gráfico 'Coste vs Valor percibido' y claim: 'PSC en 90 días'."
      ]
    },
    ab_tests: [
      { variant: "A", headline: "PSC que ficha y retiene talento", copy: "Menos rotación, más compromiso. Benchmark gratuito.", cta: "Solicitar benchmark" },
      { variant: "B", headline: "Fiscalidad inteligente para cuidar a tu equipo", copy: "Optimiza costes sin perder atractivo. Demo 15’.", cta: "Reservar demo" }
