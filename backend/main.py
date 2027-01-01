from pathlib import Path
from typing import Literal
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# --------------------------------------------------
# Configuration
# --------------------------------------------------

load_dotenv(Path(__file__).with_name(".env"))

app = FastAPI(title="Ajin Portfolio Assistant")

default_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://initial-portfolio-gamma.vercel.app",
]

configured_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(
        set(default_origins + configured_origins)
    ),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


# --------------------------------------------------
# Request validation
# --------------------------------------------------

class Question(BaseModel):
    message: str = Field(min_length=1, max_length=500)
    locale: Literal["en", "de"] = "en"


# --------------------------------------------------
# Project knowledge
# --------------------------------------------------

PROJECTS = {

    "processiq": {
        "aliases": [
            "processiq",
            "process iq",
            "process mining",
            "purchase-to-pay",
            "purchasing",
            "einkaufsprozess",
        ],

        "en": {
            "overview": (
                "I developed ProcessIQ to investigate how purchasing "
                "processes actually behave. My goal was to identify "
                "waiting times, process variations and operational "
                "bottlenecks that traditional reports might overlook."
            ),

            "data": (
                "I analysed 1,595,923 events across 251,734 purchase "
                "order items using the historical BPI Challenge "
                "2019 event log."
            ),

            "tools": (
                "I used Python, pandas, PM4Py, SciPy, SQL, Power BI "
                "and DAX. I developed a four-page Power BI dashboard "
                "and validated my analytical workflow with "
                "92 passing automated tests."
            ),

            "findings": (
                "One of my most interesting findings was that, "
                "within the selected duration-eligible cohort, "
                "cases with a payment-block marker had a 35.96-day "
                "higher median observed duration. I identified this "
                "as an investigation priority rather than assuming "
                "that the payment block caused the entire difference."
            ),

            "limitations": (
                "I worked with historical observational data, "
                "so my findings identify patterns and investigation "
                "priorities rather than proving causation or "
                "realised financial savings."
            ),
        },

        "de": {
            "overview": (
                "Ich habe ProcessIQ entwickelt, um zu verstehen, "
                "wie Einkaufsprozesse tatsächlich ablaufen. "
                "Mein Ziel war es, Wartezeiten, Prozessvarianten "
                "und operative Engpässe sichtbar zu machen."
            ),

            "data": (
                "Ich analysierte 1.595.923 Ereignisse und "
                "251.734 Bestellpositionen anhand des historischen "
                "BPI-Challenge-2019-Datensatzes."
            ),

            "tools": (
                "Ich verwendete Python, pandas, PM4Py, SciPy, "
                "SQL, Power BI und DAX. Außerdem entwickelte ich "
                "ein vierseitiges Dashboard und validierte meinen "
                "Analyse-Workflow mit 92 bestandenen Tests."
            ),

            "findings": (
                "Eine meiner interessantesten Erkenntnisse war, "
                "dass Fälle mit einer Zahlungssperre innerhalb "
                "der untersuchten Teilgruppe eine um 35,96 Tage "
                "höhere mediane beobachtete Prozessdauer hatten. "
                "Ich betrachte dies als Untersuchungsschwerpunkt "
                "und nicht als Beweis einer Ursache."
            ),

            "limitations": (
                "Ich arbeitete mit historischen Beobachtungsdaten. "
                "Meine Ergebnisse zeigen Zusammenhänge und "
                "Untersuchungsmöglichkeiten, aber keine "
                "nachgewiesenen Ursachen oder realisierten Einsparungen."
            ),
        },
    },


    "opspilot": {
        "aliases": [
            "opspilot",
            "ops pilot",
            "delivery",
            "olist",
            "lieferperformance",
            "lieferleistung",
            "lieferung",
        ],

        "en": {
            "overview": (
                "I built OpsPilot to investigate operational "
                "performance rather than simply display KPIs. "
                "I wanted to understand when delivery performance "
                "deteriorated, where the impact was concentrated "
                "and what a business should investigate next."
            ),

            "data": (
                "I analysed 99,441 orders across seven linked "
                "datasets from the historical Brazilian "
                "e-commerce dataset published by Olist."
            ),

            "tools": (
                "I used Python, pandas, PostgreSQL, SQL, Power BI, "
                "DAX, FastAPI, Docker and GitHub Actions to build "
                "a reproducible operational analytics workflow."
            ),

            "findings": (
                "I found that on-time delivery fell from 93.44% "
                "to 84.01% between January and February 2018. "
                "Carrier-to-customer time increased by 2.91 days, "
                "while seller handling time remained almost unchanged. "
                "This led me to recommend further investigation "
                "of downstream delivery operations."
            ),

            "limitations": (
                "I used historical data rather than live production "
                "data. My analysis identifies patterns, but I cannot "
                "claim that it proves causation or establishes "
                "the responsibility of an individual carrier."
            ),
        },

        "de": {
            "overview": (
                "Ich habe OpsPilot entwickelt, um operative "
                "Leistung nicht nur darzustellen, sondern auch "
                "zu untersuchen. Mein Ziel war es, Verschlechterungen "
                "der Lieferperformance und relevante "
                "Untersuchungsschwerpunkte zu identifizieren."
            ),

            "data": (
                "Ich analysierte 99.441 Bestellungen aus sieben "
                "verbundenen historischen E-Commerce-Datensätzen "
                "von Olist."
            ),

            "tools": (
                "Ich verwendete Python, pandas, PostgreSQL, SQL, "
                "Power BI, DAX, FastAPI, Docker und GitHub Actions."
            ),

            "findings": (
                "Ich stellte fest, dass die pünktliche Lieferquote "
                "zwischen Januar und Februar 2018 von 93,44 % "
                "auf 84,01 % sank. Die Transportzeit nach der "
                "Übergabe stieg um 2,91 Tage, während die "
                "Bearbeitungszeit der Verkäufer nahezu unverändert blieb."
            ),

            "limitations": (
                "Ich verwendete historische Daten und keine "
                "Live-Produktionsdaten. Meine Analyse zeigt Muster, "
                "beweist jedoch keine Ursachen oder die Verantwortung "
                "einzelner Transportdienstleister."
            ),
        },
    },


    "trace": {
        "aliases": [
            "trace ai",
            "trace-ai",
            "traceai",
            "ai governance",
            "responsible ai",
            "ki-risiken",
            "risikobewertung",
        ],

        "en": {
            "overview": (
                "I worked on TRACE AI as part of a three-person "
                "academic team. We explored how organisations "
                "can assess potential harm, security risks, "
                "safeguards and readiness before adopting AI."
            ),

            "data": (
                "My team worked with structured AI use cases, "
                "assessment criteria, evidence and decision rules "
                "rather than live commercial operational data."
            ),

            "tools": (
                "Through TRACE AI, I explored AI governance, "
                "risk assessment, evidence evaluation, decision "
                "rules and traffic-light classification."
            ),

            "findings": (
                "Together with my team, I contributed to a "
                "prototype for assessing AI use cases before "
                "adoption. The project helped me understand "
                "why responsible AI requires more than "
                "technical performance."
            ),

            "limitations": (
                "I consider TRACE AI an academic prototype, "
                "not a certified compliance platform or "
                "a substitute for professional security "
                "and legal assessment."
            ),
        },

        "de": {
            "overview": (
                "Ich arbeitete mit zwei weiteren Studierenden "
                "an TRACE AI. Wir untersuchten, wie Organisationen "
                "KI-Risiken, mögliche Schäden, Schutzmaßnahmen "
                "und organisatorische Reife bewerten können."
            ),

            "data": (
                "Mein Team arbeitete mit strukturierten "
                "KI-Anwendungsfällen, Bewertungskriterien, "
                "Nachweisen und Entscheidungsregeln."
            ),

            "tools": (
                "Im Rahmen von TRACE AI beschäftigte ich mich "
                "mit KI-Governance, Risikobewertung, "
                "Entscheidungsregeln und einem Ampelsystem."
            ),

            "findings": (
                "Gemeinsam mit meinem Team arbeitete ich "
                "an einem Prototyp zur Bewertung von "
                "KI-Anwendungsfällen vor ihrer Einführung."
            ),

            "limitations": (
                "Ich betrachte TRACE AI als akademischen Prototyp, "
                "nicht als zertifizierte Compliance-Plattform "
                "oder Ersatz für professionelle Rechtsberatung."
            ),
        },
    },


    "stride": {
        "aliases": [
            "stride-x",
            "stride",
            "odoo",
            "erp",
            "order-to-cash",
            "inventory",
            "lagerbestand",
        ],

        "en": {
            "overview": (
                "I worked on STRIDE-X to explore how ERP data "
                "can connect sales, inventory, invoices, payments "
                "and operational decision-making."
            ),

            "data": (
                "I worked with simulated sportswear business "
                "transactions across European markets."
            ),

            "tools": (
                "I used Odoo ERP, Power BI and Excel to connect "
                "business transactions with analytical reporting."
            ),

            "findings": (
                "I identified replenishment risk for a high-demand "
                "product and examined how unpaid invoices "
                "affected cash collection."
            ),

            "limitations": (
                "I developed STRIDE-X around a simulated business "
                "case rather than a commercial client implementation."
            ),
        },

        "de": {
            "overview": (
                "Ich arbeitete an STRIDE-X, um zu untersuchen, "
                "wie ERP-Daten Vertrieb, Lagerbestand, Rechnungen "
                "und Zahlungen miteinander verbinden können."
            ),

            "data": (
                "Ich verwendete simulierte Geschäftstransaktionen "
                "eines Sportbekleidungshändlers in europäischen Märkten."
            ),

            "tools": (
                "Ich verwendete Odoo ERP, Power BI und Excel."
            ),

            "findings": (
                "Ich identifizierte Nachbestellrisiken und "
                "untersuchte die Auswirkungen unbezahlter "
                "Rechnungen auf den Zahlungseingang."
            ),

            "limitations": (
                "Ich arbeitete mit einem simulierten Geschäftsfall "
                "und nicht mit einer kommerziellen Kundenimplementierung."
            ),
        },
    },


    "football": {
        "aliases": [
            "real madrid",
            "football",
            "matchday",
            "la liga",
            "fußball",
        ],

        "en": {
            "overview": (
                "As a football fan, I wanted to explore what "
                "data could reveal beyond the final score. "
                "I combined match performance analytics, "
                "text evaluation and AI-assisted reporting."
            ),

            "data": (
                "I analysed 38 La Liga matches involving "
                "Real Madrid. For the separate text analysis, "
                "I used general football content."
            ),

            "tools": (
                "I used Python, Power BI, NLP, prompt engineering "
                "and document retrieval."
            ),

            "findings": (
                "My analysis covered 38 matches, 26 wins, "
                "a 68.4% win rate, 78 goals scored and "
                "a goal difference of +40."
            ),

            "limitations": (
                "My football text dataset was not specifically "
                "about Real Madrid. Sarcasm and ambiguous "
                "language remained challenging to classify."
            ),
        },

        "de": {
            "overview": (
                "Als Fußballfan wollte ich untersuchen, "
                "was Daten über das Endergebnis hinaus verraten. "
                "Ich kombinierte Fußballanalysen, Textauswertung "
                "und KI-gestütztes Reporting."
            ),

            "data": (
                "Ich analysierte 38 La-Liga-Spiele von Real Madrid. "
                "Für die separate Textanalyse verwendete ich "
                "allgemeine Fußballinhalte."
            ),

            "tools": (
                "Ich verwendete Python, Power BI, NLP, "
                "Prompt Engineering und Dokumenten-Retrieval."
            ),

            "findings": (
                "Meine Analyse umfasste 38 Spiele, 26 Siege, "
                "eine Siegquote von 68,4 %, 78 Tore "
                "und eine Tordifferenz von +40."
            ),

            "limitations": (
                "Mein Textdatensatz war nicht ausschließlich "
                "auf Real Madrid ausgerichtet. Sarkasmus und "
                "mehrdeutige Aussagen waren schwer zu klassifizieren."
            ),
        },
    },


    "portfolio": {
        "aliases": [
            "website",
            "portfolio platform",
            "this portfolio",
            "ai portfolio",
            "next.js",
            "vercel",
            "diese website",
            "diese webseite",
        ],

        "en": {
            "overview": (
                "I built this portfolio because I wanted to "
                "create something more meaningful than a "
                "static CV. My goal was to present my work "
                "through storytelling, evidence and interaction."
            ),

            "tools": (
                "I used Next.js, React, TypeScript, Python, "
                "FastAPI, Vercel, Render and GitHub to build "
                "and deploy my portfolio."
            ),
        },

        "de": {
            "overview": (
                "Ich habe dieses Portfolio entwickelt, weil ich "
                "mehr als einen statischen Lebenslauf erstellen "
                "wollte. Mein Ziel war eine interaktive "
                "Präsentation meiner Projekte und Denkweise."
            ),

            "tools": (
                "Ich verwendete Next.js, React, TypeScript, "
                "Python, FastAPI, Vercel, Render und GitHub."
            ),
        },
    },
}


# --------------------------------------------------
# Personal knowledge
# --------------------------------------------------

ABOUT = {

    "en": {
        "intro": (
            "I'm Ajin Babu, currently based in Berlin. "
            "I studied Financial Accounting and Auditing "
            "in Mumbai before pursuing my Master's in "
            "Artificial Intelligence in Business at SRH. "
            "I'm particularly interested in connecting "
            "business problems with data and technology."
        ),

        "projects": (
            "My main projects include ProcessIQ, OpsPilot, "
            "TRACE AI, STRIDE-X, Real Madrid Matchday Intelligence "
            "and this portfolio platform. Each project explores "
            "a different aspect of business analytics, "
            "applied AI or digital systems."
        ),

        "studies": (
            "I'm currently pursuing my MSc in Artificial "
            "Intelligence in Business in Berlin. My studies "
            "cover business analytics, applied AI, digital "
            "transformation, AI governance and customer analytics."
        ),

        "skills": (
            "I've developed practical project experience with "
            "Python, SQL, PostgreSQL, Power BI, DAX, process "
            "mining, ERP analytics, RAG and AI governance. "
            "I enjoy combining analytical thinking with "
            "practical business problem-solving."
        ),

        "career": (
            "I'm interested in AI Business Solutions and "
            "Digital Transformation, combining my foundation "
            "in Business Analytics and BI with applied AI "
            "and business automation. I'm looking for internship "
            "and working-student opportunities in Berlin."
        ),

        "learning": (
            "I'm currently developing my understanding of "
            "SQL, analytical workflows, AI evaluation, "
            "business automation and customer analytics."
        ),

        "contact": (
            "You can reach me through the contact section "
            "of my portfolio, LinkedIn, GitHub or Instagram. "
            "I'd be happy to discuss my projects and "
            "potential opportunities."
        ),

        "unknown": (
            "I haven't included verified information about "
            "that in my portfolio. Feel free to ask about "
            "my projects, technologies, studies, findings "
            "or professional interests."
        ),
    },

    "de": {
        "intro": (
            "Ich bin Ajin Babu und lebe in Berlin. "
            "Ich habe Financial Accounting and Auditing "
            "in Mumbai studiert und absolviere derzeit "
            "meinen Master in Artificial Intelligence "
            "in Business an der SRH."
        ),

        "projects": (
            "Zu meinen wichtigsten Projekten gehören ProcessIQ, "
            "OpsPilot, TRACE AI, STRIDE-X, Real Madrid Matchday "
            "Intelligence und dieses Portfolio."
        ),

        "studies": (
            "Ich studiere derzeit Artificial Intelligence "
            "in Business im Master in Berlin. Meine Schwerpunkte "
            "umfassen Business Analytics, angewandte KI, "
            "digitale Transformation und Customer Analytics."
        ),

        "skills": (
            "Ich habe durch meine Projekte praktische Erfahrung "
            "mit Python, SQL, PostgreSQL, Power BI, DAX, "
            "Process Mining, ERP Analytics, RAG und "
            "KI-Governance gesammelt."
        ),

        "career": (
            "Ich interessiere mich besonders für AI Business "
            "Solutions und digitale Transformation. "
            "Ich möchte Business Analytics und BI mit "
            "angewandter KI und Geschäftsautomatisierung "
            "verbinden. Derzeit suche ich Praktika und "
            "Werkstudententätigkeiten in Berlin."
        ),

        "learning": (
            "Derzeit vertiefe ich meine Kenntnisse in SQL, "
            "analytischen Workflows, KI-Evaluation, "
            "Geschäftsautomatisierung und Customer Analytics."
        ),

        "contact": (
            "Du kannst mich über den Kontaktbereich meines "
            "Portfolios, LinkedIn, GitHub oder Instagram erreichen. "
            "Ich freue mich auf den Austausch."
        ),

        "unknown": (
            "Dazu habe ich keine verifizierten Informationen "
            "in meinem Portfolio hinterlegt. Frag mich gerne "
            "nach meinen Projekten, Technologien, meinem Studium "
            "oder meinen beruflichen Interessen."
        ),
    },
}


# --------------------------------------------------
# Question matching
# --------------------------------------------------

def contains_any(text, keywords):
    return any(keyword in text for keyword in keywords)


def detect_topic(text):

    if contains_any(text, [
        "limitation",
        "weakness",
        "constraint",
        "causal",
        "causation",
        "grenzen",
        "einschränkung",
        "schwäche",
        "kausal",
    ]):
        return "limitations"

    if contains_any(text, [
        "technology",
        "technologies",
        "tools",
        "stack",
        "built with",
        "technologien",
        "werkzeuge",
    ]):
        return "tools"

    if contains_any(text, [
        "finding",
        "result",
        "discover",
        "found",
        "what happened",
        "cause",
        "why",
        "ergebnis",
        "erkenntnis",
        "warum",
    ]):
        return "findings"

    if contains_any(text, [
        "dataset",
        "source data",
        "how many",
        "records",
        "datensatz",
        "datenquelle",
        "wie viele",
    ]):
        return "data"

    return "overview"


def answer_question(message, locale):

    text = " ".join(
        message.lower().strip().split()
    )

    general = ABOUT[locale]

    # Specific project questions

    for project in PROJECTS.values():

        if contains_any(text, project["aliases"]):

            topic = detect_topic(text)
            knowledge = project[locale]

            return knowledge.get(
                topic,
                knowledge["overview"]
            )

    # General portfolio questions

    if contains_any(text, [
        "contact",
        "email",
        "linkedin",
        "instagram",
        "kontakt",
    ]):
        return general["contact"]

    if contains_any(text, [
        "internship",
        "working student",
        "working-student",
        "career",
        "career goal",
        "job",
        "werkstudent",
        "praktikum",
        "beruf",
    ]):
        return general["career"]

    if contains_any(text, [
        "currently learning",
        "what are you learning",
        "learning",
        "lernst",
        "lernschwerpunkte",
    ]):
        return general["learning"]

    if contains_any(text, [
        "skills",
        "technologies",
        "tools",
        "kenntnisse",
        "technologien",
    ]):
        return general["skills"]

    if contains_any(text, [
        "studies",
        "education",
        "university",
        "master",
        "semester",
        "studium",
        "universität",
    ]):
        return general["studies"]

    if contains_any(text, [
        "projects",
        "project",
        "portfolio",
        "your work",
        "projekte",
        "projekt",
        "deine arbeit",
    ]):
        return general["projects"]

    if contains_any(text, [
        "who is ajin",
        "who are you",
        "about ajin",
        "about yourself",
        "tell me about you",
        "background",
        "introduce yourself",
        "wer ist ajin",
        "wer bist du",
        "hintergrund",
    ]):
        return general["intro"]

    if text in [
        "hi",
        "hello",
        "hey",
        "hallo",
        "guten tag",
    ]:
        return general["intro"]

    return general["unknown"]


# --------------------------------------------------
# API endpoints
# --------------------------------------------------

@app.get("/")
def root():
    return {
        "message": "Portfolio assistant is running"
    }


@app.get("/health")
def health():
    return {
        "status": "ok",
        "mode": "verified-knowledge"
    }


@app.post("/ask")
def ask_question(question: Question):

    message = question.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    return {
        "answer": answer_question(
            message,
            question.locale
        ),
        "mode": "verified-knowledge"
    }