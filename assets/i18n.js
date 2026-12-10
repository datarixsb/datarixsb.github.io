// Gemeinsame Texte der Entwürfe (DE/EN). Platzhalter-Texte, keine finalen Aussagen.
const T = {
 de: {
  nav_bi:"Datenplattform & BI", nav_ecom:"E-Commerce Analytics", nav_training:"Schulungen", nav_blog:"Wissen", nav_contact:"Kontakt",
  cta:"Kostenlosen Shop-Check anfragen", cta2:"Gespräch per E-Mail anfragen",
  v1_h:"Daten, die Entscheidungen tragen.", v1_p:"Datarix verbindet Business Intelligence, Datenplattformen und Profit-Analytics für Online-Händler. Technologieunabhängig, vom Datenfundament bis zur Entscheidung.",
  v2_h:"Wo verliert Ihr Shop Deckungsbeitrag?", v2_p:"Retouren, Rabatte und Werbung kosten oft mehr, als die Berichte zeigen. Wir verbinden Ihre Daten, finden die größten Hebel und messen, ob die Lösung wirkt.",
  v3_h:"Zwei Wege zu besseren Entscheidungen", v3_p:"Eine Marke, zwei Schwerpunkte: ein stabiles Datenfundament und Analysen, die den Gewinn Ihres Online-Shops erklären.",
  pillar_bi:"Datenplattform & Business Intelligence", pillar_bi_p:"Von der Datenquelle bis zum Bericht: stabil, nachvollziehbar und unabhängig von einem einzelnen Anbieter.",
  bi_1:"Business Intelligence", bi_2:"Data Engineering", bi_3:"Big Data & Databricks", bi_4:"API-Entwicklung", bi_5:"Web Intelligence",
  pillar_ec:"Profit-Analytics für Online-Händler", pillar_ec_p:"Für Shopify-, Shopware- und Multichannel-Händler: Wir zeigen, wo nach Retouren, Rabatten und Werbung wirklich Gewinn bleibt.",
  ec_1:"Marge & Deckungsbeitrag", ec_2:"Retouren", ec_3:"Marketing-Messung", ec_4:"Marktplätze & Multichannel", ec_5:"KI-Sichtbarkeit",
  steps_h:"So arbeiten wir", s1:"Shop-Check", s1p:"Kostenlose erste Einschätzung Ihrer Daten", s2:"Profit-Diagnose", s2p:"Hebel finden und in Euro beziffern", s3:"Test-Sprint", s3p:"Ursache mit sauberem Test belegen", s4:"Profit-Monitor", s4p:"Laufend messen und Abweichungen melden",
  train_h:"Schulungen", train_p:"Pentaho Data Integration, Grundlagen und Fortgeschrittene, auf Anfrage und direkt am Projekt.",
  blog_h:"Neu im Wissensbereich", blog_note:"Beispielartikel, Entwurf",
  b1:"Dein ROAS lügt: Was Werbung nach Retouren wirklich verdient", b1c:"Marketing-Messung",
  b2:"Welche Artikel kosten dich durch Retouren mehr, als sie bringen?", b2c:"Retouren",
  b3:"Umsatz ist Eitelkeit: Deckungsbeitrag pro Bestellung in drei Schritten", b3c:"Marge",
  read:"Lesen", all_articles:"Alle Artikel",
  footer:"Datarix GmbH · Ratingen", imprint:"Impressum", privacy:"Datenschutz", stats:"Cookiefreie Statistik, keine Weitergabe an Werbenetzwerke",
  chart_h:"Beispiel: Von Umsatz zu Gewinn", chart_note:"Simulierte Daten, nur zur Illustration", t1:"Umsatz", t2:"Nach Retouren", t3:"Nach Werbung", unit:"Anteil am Umsatz"
 },
 en: {
  nav_bi:"Data platform & BI", nav_ecom:"E-commerce analytics", nav_training:"Training", nav_blog:"Insights", nav_contact:"Contact",
  cta:"Request a free shop check", cta2:"Get in touch by email",
  v1_h:"Data that supports decisions.", v1_p:"Datarix combines business intelligence, data platforms and profit analytics for online retailers. Technology-independent, from data foundation to decision.",
  v2_h:"Where does your shop lose contribution margin?", v2_p:"Returns, discounts and advertising often cost more than reports show. We connect your data, find the biggest levers and measure whether the fix works.",
  v3_h:"Two paths to better decisions", v3_p:"One brand, two focus areas: a solid data foundation and analyses that explain the profit of your online shop.",
  pillar_bi:"Data platform & business intelligence", pillar_bi_p:"From data source to report: stable, traceable and independent of any single vendor.",
  bi_1:"Business intelligence", bi_2:"Data engineering", bi_3:"Big data & Databricks", bi_4:"API development", bi_5:"Web intelligence",
  pillar_ec:"Profit analytics for online retailers", pillar_ec_p:"For Shopify, Shopware and multichannel retailers: we show where profit really remains after returns, discounts and advertising.",
  ec_1:"Margin & contribution", ec_2:"Returns", ec_3:"Marketing measurement", ec_4:"Marketplaces & multichannel", ec_5:"AI visibility",
  steps_h:"How we work", s1:"Shop check", s1p:"Free first look at your data", s2:"Profit diagnosis", s2p:"Find levers and put a euro value on them", s3:"Test sprint", s3p:"Prove the cause with a clean test", s4:"Profit monitor", s4p:"Measure continuously and flag deviations",
  train_h:"Training", train_p:"Pentaho Data Integration, basics and advanced, on request and directly on your project.",
  blog_h:"New in insights", blog_note:"Sample articles, draft",
  b1:"Your ROAS is lying: what advertising really earns after returns", b1c:"Marketing measurement",
  b2:"Which items cost you more through returns than they bring in?", b2c:"Returns",
  b3:"Revenue is vanity: contribution margin per order in three steps", b3c:"Margin",
  read:"Read", all_articles:"All articles",
  footer:"Datarix GmbH · Ratingen", imprint:"Legal notice", privacy:"Privacy", stats:"Cookie-free statistics, no sharing with ad networks",
  chart_h:"Example: from revenue to profit", chart_note:"Simulated data, for illustration only", t1:"Revenue", t2:"After returns", t3:"After advertising", unit:"Share of revenue"
 }
};
function setLang(l){document.documentElement.lang=l;document.querySelectorAll('[data-i18n]').forEach(e=>{const k=e.dataset.i18n;if(T[l][k]!==undefined)e.textContent=T[l][k]});
 document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));localStorage.setItem('lang',l)}
document.addEventListener('DOMContentLoaded',()=>{setLang(localStorage.getItem('lang')||'de');document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang))});
