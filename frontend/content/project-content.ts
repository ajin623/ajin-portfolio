export const projectContent = {
  en: {
    projects: [
      {
        slug: "processiq",
        title: "ProcessIQ — Purchase-to-Pay Intelligence",
        intro:
          "Where does time disappear in a purchasing process? An investigation of delays, bottlenecks and process behaviour using real event-log data.",
        context:
          "Purchasing processes generate thousands of transactions, but traditional reports do not always reveal where waiting time accumulates or which process patterns require attention.",
        role:
          "I developed a process intelligence workflow using Python, SQL, PM4Py and Power BI to analyse event logs, validate data, examine process behaviour and communicate findings.",
        reflection:
          "A long processing time does not automatically reveal its cause. Reliable process analysis requires careful validation and a clear distinction between observed patterns and causal conclusions.",
        story: [
          "Analysed 1,595,923 events across 251,734 purchase order items using the historical BPI Challenge 2019 dataset.",
          "Investigated process variants, waiting times, payment blocks and conformance patterns to identify areas requiring further investigation.",
          "Developed a four-page Power BI dashboard and validated the analytical workflow through 92 automated tests.",
        ],
      },

      {
        slug: "opspilot-delivery-operations-analytics",
        title: "OpsPilot — Delivery Operations Analytics",
        intro:
          "Why did delivery performance suddenly drop? An operational analytics system designed to detect deteriorating performance and investigate business impact.",
        context:
          "Operational dashboards can show that a KPI changed, but they do not always explain whether the change is material, where the impact is concentrated, or what should be investigated next. OpsPilot was built around this gap using historical Brazilian e-commerce data.",
        role:
          "I designed the data pipeline, PostgreSQL model, SQL KPI logic, incident detection, investigation queries, Power BI reporting layer, read-only FastAPI interface, automated tests, continuous integration and Docker Compose runtime.",
        reflection:
          "Reliable analytics depends on much more than the final chart. Data quality, reproducible calculations, testing and careful interpretation all matter before a dashboard can support a decision.",
        story: [
          "Processed 99,441 orders across seven linked historical e-commerce datasets.",
          "Detected four material delivery deterioration months. In February 2018, on-time delivery fell from 93.44% to 84.01%, a decline of 9.43 percentage points.",
          "Delivered a Power BI dashboard, decision brief, read-only API, 35 automated tests, GitHub Actions validation and a local Docker Compose stack.",
        ],
      },

      {
        slug: "trace-ai",
        title: "TRACE AI — Risk and Readiness Assessment",
        intro:
          "When should a business say no to AI? Exploring how organisations can assess AI use cases before adopting them.",
        context:
          "Introducing AI into an organisation creates questions about data protection, potential harm, security, accountability and organisational readiness.",
        role:
          "I contributed to TRACE AI as part of a three-person academic project exploring structured AI risk assessment and decision support.",
        reflection:
          "Responsible AI adoption is not simply a technical decision. Organisations must consider affected people, available safeguards and the consequences of inappropriate use.",
        story: [
          "Developed a structured assessment approach covering AI use cases, potential harm, evidence and safeguards.",
          "The academic prototype incorporated decision rules, risk assessment and a traffic-light classification approach.",
          "The pre-adoption assessment was implemented as a prototype, with ongoing monitoring and reassessment considered as further development.",
        ],
      },

      {
        slug: "operations-intelligence-dashboard",
        title: "STRIDE-X — ERP and Business Intelligence",
        intro:
          "What happens when your best-selling product is running out of stock? An ERP analytics project exploring the connection between sales, inventory and finance.",
        context:
          "This project simulated a sportswear distributor managing sales, inventory, invoices and payments across European markets. The business problem was limited visibility into stock risk, unpaid invoices and operational performance.",
        role:
          "I worked with the order-to-cash process, structured the business data and developed analytics around revenue, inventory, cash collection, product demand and replenishment risk using Odoo and Power BI.",
        reflection:
          "ERP data becomes more valuable when operational and financial information is connected, allowing business problems to be understood from multiple perspectives.",
        story: [
          "Runner Pro showed the highest demand but reached a low-stock level, creating a clear reorder risk.",
          "One unpaid invoice reduced the cash collection rate and highlighted the connection between finance and operations.",
          "The Power BI dashboard connected sales, inventory, invoices, payments and simple forecast logic in one management view.",
        ],
      },

      {
        slug: "football-performance-fan-intelligence",
        title: "Real Madrid — Matchday Intelligence",
        intro:
          "What can data reveal beyond the final score? Combining football performance analytics, text evaluation and AI-assisted reporting.",
        context:
          "Football match statistics, fan reactions and project findings often exist in separate files. This project explored how these sources could be organised into a clearer analytics and reporting workflow.",
        role:
          "I prepared public La Liga match data with Python, filtered Real Madrid matches, created calculated performance fields and developed a Power BI dashboard. I also compared text-classification prompts and tested a controlled reporting workflow with human approval.",
        reflection:
          "The project showed me that data quality, clear evaluation and focused reporting are more important than unnecessary technical complexity.",
        story: [
          "Analysed 38 matches, including 26 wins, a 68.4% win rate, 78 goals scored and a +40 goal difference.",
          "A more detailed prompt improved topic and intent classification, while sarcasm, neutral language and mixed meanings remained challenging.",
          "A document-retrieval module was evaluated using 20 project questions and prepared project documents as its knowledge base.",
        ],
      },

      {
        slug: "ai-portfolio-platform",
        title: "Behind This Portfolio",
        intro:
          "Can a personal portfolio become an experience rather than a static document? Exploring storytelling, digital design and practical AI integration.",
        context:
          "I wanted to create more than a static CV website. The goal was to build an interactive platform for presenting projects, analytical thinking and professional interests.",
        role:
          "I built the frontend with Next.js and TypeScript, created a Python FastAPI backend, connected them through API requests and deployed the system using Vercel and Render.",
        reflection:
          "Building this portfolio helped me understand how frontend development, backend APIs, deployment, debugging and user experience work together.",
        story: [
          "The website provides English and German content.",
          "Reusable components and structured project pages make the portfolio easier to maintain and expand.",
          "The platform combines frontend development, API integration, an AI assistant and practical deployment experience.",
        ],
      },
    ],

    labels: {
      caseStudy: "Case study",
      backToWork: "Back to projects",
      context: "The challenge",
      role: "My contribution",
      reflection: "What I learned",
      notes: "Key findings",
    },
  },

  de: {
    projects: [
      {
        slug: "processiq",
        title: "ProcessIQ — Purchase-to-Pay Intelligence",
        intro:
          "Wo geht im Einkaufsprozess Zeit verloren? Eine datenbasierte Untersuchung von Verzögerungen, Engpässen und Prozessabläufen.",
        context:
          "Einkaufsprozesse erzeugen zahlreiche Transaktionen. Herkömmliche Berichte zeigen jedoch nicht immer, wo Wartezeiten entstehen und welche Prozessmuster genauer untersucht werden sollten.",
        role:
          "Ich entwickelte einen Analyse-Workflow mit Python, SQL, PM4Py und Power BI zur Untersuchung von Ereignisdaten, Prozessabläufen und operativen Engpässen.",
        reflection:
          "Lange Durchlaufzeiten erklären nicht automatisch ihre Ursachen. Eine zuverlässige Prozessanalyse erfordert sorgfältige Validierung und die Unterscheidung zwischen beobachteten Mustern und kausalen Zusammenhängen.",
        story: [
          "Analyse von 1.595.923 Ereignissen und 251.734 Bestellpositionen anhand des historischen BPI-Challenge-2019-Datensatzes.",
          "Untersuchung von Prozessvarianten, Wartezeiten, Zahlungssperren und Prozesskonformität.",
          "Entwicklung eines vierseitigen Power-BI-Dashboards und Validierung des Analyse-Workflows durch 92 automatisierte Tests.",
        ],
      },

      {
        slug: "opspilot-delivery-operations-analytics",
        title: "OpsPilot — Delivery Operations Analytics",
        intro:
          "Warum verschlechterte sich die Lieferperformance plötzlich? Ein Analytics-System zur Erkennung operativer Probleme und Untersuchung ihrer geschäftlichen Auswirkungen.",
        context:
          "Operative Dashboards zeigen häufig, dass sich eine Kennzahl verändert hat, erklären jedoch nicht immer, wo die Auswirkungen liegen oder welche Ursachen genauer untersucht werden sollten.",
        role:
          "Ich entwickelte die Datenpipeline, das PostgreSQL-Datenmodell, die SQL-KPI-Logik, die Erkennung von Lieferproblemen, Power-BI-Berichte, eine Read-only-FastAPI-Schnittstelle, automatisierte Tests und eine Docker-Compose-Umgebung.",
        reflection:
          "Zuverlässige Analysen erfordern mehr als ein gutes Dashboard. Datenqualität, reproduzierbare Berechnungen, Tests und sorgfältige Interpretation sind entscheidend.",
        story: [
          "Verarbeitung von 99.441 Bestellungen aus sieben verbundenen historischen E-Commerce-Datensätzen.",
          "Identifikation von vier Monaten mit deutlicher Verschlechterung der Lieferperformance. Im Februar 2018 sank die pünktliche Lieferquote von 93,44 % auf 84,01 %.",
          "Entwicklung eines Power-BI-Dashboards, eines Entscheidungsberichts, einer Read-only-API, 35 automatisierter Tests und einer lokalen Docker-Compose-Umgebung mit GitHub-Actions-Validierung.",
        ],
      },

      {
        slug: "trace-ai",
        title: "TRACE AI — Risiko- und Reifegradbewertung",
        intro:
          "Wann sollte ein Unternehmen Nein zu KI sagen? Ein Ansatz zur strukturierten Bewertung von KI-Anwendungsfällen vor ihrer Einführung.",
        context:
          "Die Einführung von KI stellt Organisationen vor Fragen zu Datenschutz, Sicherheit, möglichen Schäden, Verantwortung und organisatorischer Reife.",
        role:
          "Ich arbeitete in einem akademischen Dreierteam an der Entwicklung eines strukturierten Ansatzes zur KI-Risikobewertung und Entscheidungsunterstützung mit.",
        reflection:
          "Verantwortungsvolle KI-Einführung ist nicht nur eine technische Entscheidung. Betroffene Personen, Schutzmaßnahmen und mögliche Folgen müssen berücksichtigt werden.",
        story: [
          "Entwicklung eines strukturierten Bewertungsansatzes für KI-Anwendungsfälle, mögliche Schäden, Nachweise und Schutzmaßnahmen.",
          "Der akademische Prototyp integrierte Entscheidungsregeln, Risikobewertung und ein Ampelsystem.",
          "Die Bewertung vor der KI-Einführung wurde als Prototyp umgesetzt. Monitoring und Neubewertung wurden als weitere Entwicklung betrachtet.",
        ],
      },

      {
        slug: "operations-intelligence-dashboard",
        title: "STRIDE-X — ERP und Business Intelligence",
        intro:
          "Was passiert, wenn das meistverkaufte Produkt knapp wird? Ein ERP-Analytics-Projekt über die Verbindung von Vertrieb, Lagerbestand und Finanzen.",
        context:
          "Das Projekt simulierte einen Sportbekleidungshändler, der Verkäufe, Lagerbestände, Rechnungen und Zahlungen in europäischen Märkten verwaltet.",
        role:
          "Ich arbeitete mit dem Order-to-Cash-Prozess, strukturierte Geschäftsdaten und entwickelte mit Odoo und Power BI Analysen zu Umsatz, Lagerbestand, Zahlungseingängen und Produktnachfrage.",
        reflection:
          "ERP-Daten werden besonders wertvoll, wenn operative und finanzielle Informationen miteinander verbunden werden.",
        story: [
          "Runner Pro zeigte die höchste Nachfrage, erreichte jedoch einen niedrigen Lagerbestand und ein entsprechendes Nachbestellrisiko.",
          "Eine unbezahlte Rechnung reduzierte die Zahlungseingangsquote und verdeutlichte die Verbindung zwischen Finanzen und Operations.",
          "Das Power-BI-Dashboard verband Vertrieb, Lagerbestand, Rechnungen, Zahlungen und einfache Prognoselogik.",
        ],
      },

      {
        slug: "football-performance-fan-intelligence",
        title: "Real Madrid — Matchday Intelligence",
        intro:
          "Was verraten Daten über das Endergebnis hinaus? Eine Kombination aus Fußballanalysen, Textauswertung und KI-gestütztem Reporting.",
        context:
          "Spielstatistiken, Fanreaktionen und Projektergebnisse befinden sich häufig in getrennten Dateien. Dieses Projekt untersuchte, wie diese Datenquellen in einem klaren Analyse- und Reporting-Workflow organisiert werden können.",
        role:
          "Ich bereitete öffentliche La-Liga-Daten mit Python auf, analysierte Spiele von Real Madrid, entwickelte berechnete Kennzahlen und erstellte ein Power-BI-Dashboard. Zusätzlich untersuchte ich Ansätze zur Textklassifikation und kontrollierten Berichterstellung.",
        reflection:
          "Datenqualität, klare Evaluation und verständliche Berichte sind wichtiger als unnötige technische Komplexität.",
        story: [
          "Analyse von 38 Spielen mit 26 Siegen, einer Siegquote von 68,4 %, 78 erzielten Toren und einer Tordifferenz von +40.",
          "Detailliertere Prompts verbesserten die Themen- und Intent-Klassifikation. Sarkasmus und mehrdeutige Aussagen blieben herausfordernd.",
          "Ein Dokumenten-Retrieval-Modul wurde anhand von 20 Projektfragen und vorbereiteten Projektdokumenten evaluiert.",
        ],
      },

      {
        slug: "ai-portfolio-platform",
        title: "Hinter diesem Portfolio",
        intro:
          "Kann ein persönliches Portfolio mehr als eine statische Website sein? Eine Verbindung aus Storytelling, digitalem Design und praktischer KI-Integration.",
        context:
          "Mein Ziel war es, eine interaktive Plattform für meine Projekte, analytische Denkweise und beruflichen Interessen zu entwickeln.",
        role:
          "Ich entwickelte das Frontend mit Next.js und TypeScript, erstellte ein Python-FastAPI-Backend, verband beide über API-Anfragen und deployte das System mit Vercel und Render.",
        reflection:
          "Dieses Projekt half mir zu verstehen, wie Frontend-Entwicklung, Backend-APIs, Deployment, Debugging und User Experience zusammenarbeiten.",
        story: [
          "Die Website bietet englische und deutsche Inhalte.",
          "Wiederverwendbare Komponenten und strukturierte Projektseiten erleichtern die Wartung und Erweiterung.",
          "Die Plattform verbindet Frontend-Entwicklung, API-Integration, einen KI-Assistenten und praktische Deployment-Erfahrung.",
        ],
      },
    ],

    labels: {
      caseStudy: "Fallstudie",
      backToWork: "Zurück zu den Projekten",
      context: "Die Herausforderung",
      role: "Mein Beitrag",
      reflection: "Meine Erkenntnisse",
      notes: "Zentrale Ergebnisse",
    },
  },
} as const;