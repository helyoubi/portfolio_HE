// Builds the French and English CV PDFs with an installed Chrome: node tools/cv/build-cv.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const image = name => `data:image/png;base64,${readFileSync(join(here, name)).toString('base64')}`;

const cvs = {
    fr: {
        file: 'Hamza-Elyoubi-Tech-Lead-Java-2026.pdf',
        title: 'Tech Lead Backend Java | Senior Software Engineer',
        summary: 'Tech Lead Backend Java avec 9+ ans d’expérience depuis octobre 2017 (alternance comprise), dont 4 ans en leadership technique depuis octobre 2022. Expertise Java/JVM : Java 21, Spring Boot, Quarkus, Kafka, APIs REST, Kubernetes et CI/CD/GitOps. Référent d’une équipe de 6 développeurs, impliqué dans la conception, le code, les revues et le mentorat. Participation aux ateliers client pour les choix de technologies et de solutions sur les projets Build. Expérience d’applications critiques, avec une attention portée à la fiabilité et à la maintenabilité.',
        skillsTitle: 'Compétences techniques',
        skills: [
            ['Backend', 'Java 21, Spring Boot, Quarkus, Spring, REST APIs, Hibernate, Kafka'],
            ['Cloud & Delivery', 'Kubernetes, Docker, Jenkins, Argo CD (GitOps), Rancher, GitLab, SonarQube, Maven, Git'],
            ['Frontend', 'Angular 17-20, JavaScript/TypeScript, HTML/CSS'],
            ['Data', 'PostgreSQL, Oracle, SQL, PL/SQL'],
            ['Engineering', 'Clean Code, DDD, TDD, BDD, code reviews, CI/CD, APIs, Agile/Scrum'],
            ['Leadership', 'conception technique, choix d’architecture, mentoring, coaching, partage de bonnes pratiques']
        ],
        aiTitle: 'IA & outils',
        ai: 'GenAI Champion : intégration de SovBox, l’IA souveraine de Capgemini, sur ASP (assistant IntelliJ, 2025) puis MAASA SINEMA (version agentique, modèles Mistral AI, 2026), des bêta-tests au déploiement. GitHub Copilot Expert Certified. En projet personnel : Claude Code, Codex, Copilot. Avant-vente d’une formation à GitHub Copilot pour un grand compte du secteur aérien, avec des équipes en Inde.',
        certifications: ['Claude Certified Associate – Foundations (Anthropic, déc. 2026)', 'GitHub Copilot Certification', 'PSM I - Professional Scrum Master (Scrum.org)', 'Claude Code in Action'],
        educationTitle: 'Formation',
        education: [
            ['Master - Industrie 4.0', 'Université de Pau et des Pays de l’Adour | 2020', 'IoT, microservices, cloud computing, architecture logicielle'],
            ['Master 1 - Systèmes d’Information (SIGLIS)', 'Université de Pau et des Pays de l’Adour | 2018']
        ],
        languagesTitle: 'Langues',
        languages: [['Français', 'Langue maternelle'], ['Anglais', 'Professionnel - EF SET 82/100, C2 (2024)'], ['Arabe', 'Langue maternelle']],
        scan: 'Scanner pour voir le portfolio',
        experienceTitle: 'Expérience professionnelle',
        experience: [
            ['Tech Lead Java | Capgemini, Nantes | Mai 2026 - Aujourd’hui', 'Programme MAASA SINEMA - Ministère de l’Agriculture', 'Java 21 | Quarkus | Kafka | Kubernetes | Jenkins | Argo CD | Rancher | SonarQube', [
                'Leadership technique auprès de 6 développeurs, avec une implication directe dans la conception, le développement et les revues de code.',
                'Participation, en tant que Tech Lead, aux réunions et ateliers client pour les choix de technologies et de solutions sur les projets Build. Contribution au backend Java 21 / Quarkus, avec Kafka et Kubernetes.',
                'Accompagnement de l’équipe sur la qualité du code, les bonnes pratiques et la résolution de sujets techniques complexes.',
                'Contribution aux livraisons et à la chaîne CI/CD / GitOps avec Jenkins, Argo CD, Rancher et SonarQube.']],
            ['Tech Lead Java | Capgemini, Nantes | Août 2025 - Mai 2026', 'Projet CNAF MCP - Portail Compte Partenaire', 'Java 17 | Spring Boot 3.3 | Angular 17 | GitLab | Jenkins', [
                'Pilotage de la conception technique et du développement d’un portail replatformé from scratch, du backend aux interfaces Angular.',
                'Collaboration avec les architectes client pour fiabiliser les choix techniques, la maintenabilité et la continuité de service.']],
            ['Tech Lead Java (Oct. 2022 - Juil. 2025) | Software Engineer (Oct. 2019 - Sept. 2022) | Capgemini', 'Projet ASP - Agence de Services et de Paiement', 'Java 8/11 | Hibernate | Oracle | Jenkins | SIG', [
                'Évolution et modernisation d’applications critiques à fort volume dans un environnement métier complexe.',
                'Référent technique : code reviews, partage des bonnes pratiques et montée en compétences de 5 développeurs juniors.',
                'Participation à la conception technique, à l’analyse des besoins et à la fiabilisation des composants essentiels.',
                'Chiffrage des évolutions et des dizaines d’entretiens techniques menés pour évaluer des candidats développeurs.']],
            ['Développeur Java (alternance) | Data Syscom, Le Mans | Sept. 2018 - Sept. 2019', 'Projet ScopIOM - Gestion centralisée de flux documentaires', 'Java 7 | EJB 3.0 | REST Jersey | JavaFX | Maven | Git', [
                'Migration de la communication client-serveur d’une architecture EJB 3.0 vers des services REST avec Jersey.',
                'Développement d’interfaces JavaFX et amélioration des échanges client-serveur.']]
        ],
        earlyTitle: 'Développement web et Java | Oct. 2016 - Sept. 2018',
        early: 'FRC Nouvelle-Aquitaine (alternance, 2017-2018) : plateforme JavaEE / PrimeFaces, des besoins métier au déploiement. BMA Biarritz School (stage, 2016-2017) : plateforme web d’inscription au Triathlon Côte Basque, paiement et mise en production.'
    },
    en: {
        file: 'Hamza-Elyoubi-Java-Tech-Lead-2026-EN.pdf',
        title: 'Java Backend Tech Lead | Senior Software Engineer',
        summary: 'Java Backend Tech Lead with 9+ years of experience since October 2017 (apprenticeships included), including 4 years in technical leadership since October 2022. Java/JVM expertise: Java 21, Spring Boot, Quarkus, Kafka, REST APIs, Kubernetes and CI/CD/GitOps. Technical lead for a team of 6 developers, hands-on in design, coding, code reviews and mentoring. Contributor to client workshops on technology and solution choices for new projects. Experienced in business-critical applications, with a focus on reliability and maintainability.',
        skillsTitle: 'Technical skills',
        skills: [
            ['Backend', 'Java 21, Spring Boot, Quarkus, Spring, REST APIs, Hibernate, Kafka'],
            ['Cloud & Delivery', 'Kubernetes, Docker, Jenkins, Argo CD (GitOps), Rancher, GitLab, SonarQube, Maven, Git'],
            ['Frontend', 'Angular 17-20, JavaScript/TypeScript, HTML/CSS'],
            ['Data', 'PostgreSQL, Oracle, SQL, PL/SQL'],
            ['Engineering', 'Clean Code, DDD, TDD, BDD, code reviews, CI/CD, APIs, Agile/Scrum'],
            ['Leadership', 'technical design, architecture decisions, mentoring, coaching, knowledge sharing']
        ],
        aiTitle: 'AI & tools',
        ai: 'GenAI Champion: led the integration of SovBox, Capgemini’s sovereign development AI, on ASP (IntelliJ assistant, 2025) then MAASA SINEMA (agentic version, Mistral AI models, 2026), from beta testing to deployment. GitHub Copilot Expert Certified. Personal projects with Claude Code, Codex and GitHub Copilot. Pre-sales for a GitHub Copilot training program for a major airline-sector client, with teams in India.',
        certifications: ['Claude Certified Associate – Foundations (Anthropic, Dec. 2026)', 'GitHub Copilot Certification', 'PSM I - Professional Scrum Master (Scrum.org)', 'Claude Code in Action'],
        educationTitle: 'Education',
        education: [
            ['Master’s degree - Industry 4.0', 'Université de Pau et des Pays de l’Adour | 2020', 'IoT, microservices, cloud computing, software architecture'],
            ['Master’s, first year - Information Systems (SIGLIS)', 'Université de Pau et des Pays de l’Adour | 2018']
        ],
        languagesTitle: 'Languages',
        languages: [['French', 'Native'], ['English', 'Professional proficiency - EF SET 82/100, C2 (2024)'], ['Arabic', 'Native']],
        scan: 'Scan to view the portfolio',
        experienceTitle: 'Professional experience',
        experience: [
            ['Java Tech Lead | Capgemini, Nantes | May 2026 - Present', 'MAASA SINEMA program - French Ministry of Agriculture', 'Java 21 | Quarkus | Kafka | Kubernetes | Jenkins | Argo CD | Rancher | SonarQube', [
                'Lead 6 developers on technical matters, with hands-on involvement in design, development and code reviews.',
                'Take part in client meetings and workshops on technology and solution choices for new projects. Contribute to the Java 21 / Quarkus backend, with Kafka and Kubernetes.',
                'Support the team on code quality, best practices and complex technical issues.',
                'Contribute to releases and the CI/CD / GitOps pipeline with Jenkins, Argo CD, Rancher and SonarQube.']],
            ['Java Tech Lead | Capgemini, Nantes | Aug. 2025 - May 2026', 'CNAF MCP project - Partner account portal', 'Java 17 | Spring Boot 3.3 | Angular 17 | GitLab | Jenkins', [
                'Led the technical design and development of a portal rebuilt from scratch, from the backend to the Angular UI.',
                'Worked with client architects to ensure sound technical choices, maintainability and service continuity.']],
            ['Java Tech Lead (Oct. 2022 - July 2025) | Software Engineer (Oct. 2019 - Sept. 2022) | Capgemini', 'ASP project - Agence de Services et de Paiement (French public payment agency)', 'Java 8/11 | Hibernate | Oracle | Jenkins | GIS', [
                'Enhanced and modernized business-critical, high-volume applications in a complex business environment.',
                'Acted as technical lead: ran code reviews, shared best practices and mentored 5 junior developers.',
                'Contributed to technical design, requirements analysis and the reliability of core components.',
                'Estimated project costs and conducted dozens of technical interviews to assess developer candidates.']],
            ['Java Developer (apprenticeship) | Data Syscom, Le Mans | Sept. 2018 - Sept. 2019', 'ScopIOM project - Centralized document flow management', 'Java 7 | EJB 3.0 | REST Jersey | JavaFX | Maven | Git', [
                'Migrated client-server communication from an EJB 3.0 architecture to REST services with Jersey.',
                'Built JavaFX interfaces and improved client-server communication.']]
        ],
        earlyTitle: 'Web and Java development | Oct. 2016 - Sept. 2018',
        early: 'FRC Nouvelle-Aquitaine (apprenticeship, 2017-2018): JavaEE / PrimeFaces platform, from business requirements to deployment. BMA Biarritz School (internship, 2016-2017): online registration platform for the Côte Basque Triathlon, payment and production launch.'
    }
};

const esc = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const list = items => `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;

function render(cv, lang) {
    const sep = lang === 'fr' ? ' :' : ':';
    const pairs = items => items.map(([label, value]) => `<p class="pair"><b>${esc(label)}${sep}</b> ${esc(value)}</p>`).join('');
    return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>Hamza El Youbi - ${esc(cv.title)}</title><style>
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 210mm; height: 296mm; overflow: hidden; padding: 21pt 16pt 0; font: 8.5pt/1.36 Calibri, Carlito, sans-serif; color: #222; -webkit-print-color-adjust: exact; }
.bar { height: 11pt; background: #28237f; }
header { display: grid; grid-template-columns: 107pt 1fr; gap: 12pt; padding: 5pt 10pt 5pt 51pt; }
header img { width: 107pt; height: 107pt; margin-top: 13pt; }
h1 { font-size: 21.5pt; font-weight: 400; line-height: 1.2; }
h1 b { display: block; font-size: 23pt; color: #28237f; }
.role { margin: 2pt 0; font-size: 10pt; font-weight: 700; }
.contact { display: grid; grid-template-columns: repeat(3, 1fr); padding: 2.5pt 0; border-block: 1.2pt solid #28237f; font-weight: 700; font-size: 9pt; text-align: center; }
.contact a, .qr a { color: inherit; text-decoration: none; }
.cols { display: grid; grid-template-columns: 269pt 1fr; }
.left { padding: 8pt 4pt 8pt; background: #f2f3f8; }
.right { padding: 8pt 4pt 0; }
h2 { margin: 7pt 0 5pt; padding-bottom: 2pt; border-bottom: .6pt solid #cfd2de; font-size: 11pt; line-height: 1.2; color: #28237f; text-transform: uppercase; }
.left h2 { margin-top: 8pt; }
.pair { margin-bottom: 3pt; }
h3 { margin-top: 6pt; font-size: 10pt; line-height: 1.22; }
h4 { font-size: 9pt; line-height: 1.4; }
.stack { font-size: 8pt; }
ul { list-style: none; }
li { position: relative; margin: 1pt 0 2.6pt; padding-left: 6pt; }
li::before { content: "•"; position: absolute; left: 0; }
.muted { color: #666b78; }
.qr { margin-top: 6pt; text-align: center; font-size: 7.4pt; color: #666b78; }
.qr img { display: block; width: 62pt; margin: 0 auto 3pt; }
</style></head><body>
<div class="bar"></div>
<header><img src="${image('photo.png')}" alt="Hamza El Youbi"><div><h1>HAMZA <b>EL YOUBI</b></h1><p class="role">${esc(cv.title)}</p><p>${esc(cv.summary)}</p></div></header>
<div class="contact"><a href="mailto:hamzaelyoubi1993@gmail.com">hamzaelyoubi1993@gmail.com</a><span>+33 7 85 36 11 56</span><span>Nantes, France</span></div>
<div class="cols"><div class="left">
<h2>${esc(cv.skillsTitle)}</h2>${pairs(cv.skills)}
<h2>${esc(cv.aiTitle)}</h2><p>${esc(cv.ai)}</p>
<h2>Certifications</h2>${list(cv.certifications)}
<h2>${esc(cv.educationTitle)}</h2>${cv.education.map(([name, school, detail]) => `<h4>${esc(name)}</h4><p class="muted">${esc(school)}</p>${detail ? `<p class="stack">${esc(detail)}</p>` : ''}`).join('')}
<h2>${esc(cv.languagesTitle)}</h2>${pairs(cv.languages)}
<h2>Portfolio</h2><div class="qr"><img src="${image('qr.png')}" alt="QR code"><p>${esc(cv.scan)}</p><a href="https://helyoubi.github.io/portfolio_HE/">helyoubi.github.io/portfolio_HE</a></div>
</div><div class="right">
<h2>${esc(cv.experienceTitle)}</h2>
${cv.experience.map(([role, project, stack, items]) => `<h3>${esc(role)}</h3><h4>${esc(project)}</h4><p class="stack">${esc(stack)}</p>${list(items)}`).join('')}
<h3>${esc(cv.earlyTitle)}</h3><p>${esc(cv.early)}</p>
</div></div></body></html>`;
}

const temp = mkdtempSync(join(tmpdir(), 'cv-'));
try {
    for (const [lang, cv] of Object.entries(cvs)) {
        const html = join(temp, `${lang}.html`);
        const pdf = resolve(here, '../../assets/resumes', cv.file);
        writeFileSync(html, render(cv, lang));
        execFileSync(chrome, ['--headless=new', '--disable-gpu', `--user-data-dir=${join(temp, 'profile')}`, '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: 'ignore', timeout: 40000 });
        console.log(cv.file, statSync(pdf).size);
    }
} finally {
    rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
