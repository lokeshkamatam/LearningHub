
import { useMemo, useState } from "react";
import {
  Search, Eye, Download, FileText, X, Briefcase,
  GraduationCap, Building2, ArrowUpRight
} from "lucide-react";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";

type Company = {
  name: string;
  domain: string;
  roles: string[];
  category: string;
};

const companies: Company[] = [
  { name: "TCS", domain: "tcs.com", roles: ["Software Engineer", "Java Developer", "System Engineer"], category: "IT Services" },
  { name: "Infosys", domain: "infosys.com", roles: ["Systems Engineer", "Java Developer", "Specialist Programmer"], category: "IT Services" },
  { name: "Wipro", domain: "wipro.com", roles: ["Project Engineer", "Software Developer"], category: "IT Services" },
  { name: "Accenture", domain: "accenture.com", roles: ["Associate Software Engineer", "Application Developer"], category: "Consulting" },
  { name: "Cognizant", domain: "cognizant.com", roles: ["Programmer Analyst", "Java Developer"], category: "IT Services" },
  { name: "Capgemini", domain: "capgemini.com", roles: ["Analyst", "Software Engineer"], category: "IT Services" },
  { name: "Deloitte", domain: "deloitte.com", roles: ["Analyst", "Technology Consultant"], category: "Consulting" },
  { name: "HCLTech", domain: "hcltech.com", roles: ["Graduate Engineer Trainee", "Software Developer"], category: "IT Services" },
  { name: "IBM", domain: "ibm.com", roles: ["Associate System Engineer", "Software Developer"], category: "Technology" },
  { name: "Amazon", domain: "amazon.jobs", roles: ["Software Development Engineer", "Support Engineer"], category: "Product" },
  { name: "Google", domain: "google.com", roles: ["Software Engineer", "Technical Solutions Engineer"], category: "Product" },
  { name: "Microsoft", domain: "microsoft.com", roles: ["Software Engineer", "Support Engineer"], category: "Product" },
  { name: "Tech Mahindra", domain: "techmahindra.com", roles: ["Associate Software Engineer", "Graduate Engineer Trainee"], category: "IT Services" },
  { name: "Genpact", domain: "genpact.com", roles: ["Process Associate", "Data Analyst"], category: "IT Services" },
  { name: "PwC", domain: "pwc.com", roles: ["Associate", "Technology Consultant"], category: "Consulting" },
  { name: "EY", domain: "ey.com", roles: ["Technology Consultant", "Analyst"], category: "Consulting" },
  { name: "KPMG", domain: "kpmg.com", roles: ["Analyst", "Technology Associate"], category: "Consulting" },
  { name: "Oracle", domain: "oracle.com", roles: ["Associate Consultant", "Software Developer"], category: "Technology" },
  { name: "LTIMindtree", domain: "ltimindtree.com", roles: ["Graduate Engineer Trainee", "Software Engineer"], category: "IT Services" },
  { name: "Hexaware", domain: "hexaware.com", roles: ["Trainee Engineer", "Software Developer"], category: "IT Services" }
];

const roles = Array.from(
  new Set(companies.flatMap((company) => company.roles))
).sort();

function ResumeServices() {
  const [search, setSearch] = useState("");
  const [experience, setExperience] = useState("All");
  const [role, setRole] = useState("All");
  const [selected, setSelected] = useState<Company | null>(null);
  const [candidateName, setCandidateName] = useState("Your Name");
  const [email, setEmail] = useState("your.email@example.com");
  const [phone, setPhone] = useState("+91 00000 00000");
  const [skills, setSkills] = useState("Java, SQL, HTML, CSS, JavaScript");
  const [summary, setSummary] = useState(
    "Motivated candidate with a strong foundation in programming, problem-solving and software development. Eager to contribute to a professional team."
  );

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesSearch =
        `${company.name} ${company.category} ${company.roles.join(" ")}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesRole =
        role === "All" || company.roles.includes(role);

      return matchesSearch && matchesRole;
    });
  }, [search, role]);

  const escapeHTML = (value: string) =>
    value.replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char] || char);

  const resumeHTML = () => `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${escapeHTML(candidateName)} - Resume</title>
      <style>
        body{font-family:Arial,sans-serif;color:#222;margin:45px;line-height:1.5}
        h1{font-size:26px;margin-bottom:5px}
        h2{font-size:15px;border-bottom:1px solid #333;padding-bottom:5px;margin-top:24px}
        p{font-size:12px;margin:6px 0}
        .contact{color:#444;font-size:11px}
        .role{font-weight:bold;margin-top:15px}
        @media print{body{margin:20mm}}
      </style>
    </head>
    <body>
      <h1>${escapeHTML(candidateName)}</h1>
      <p class="contact">${escapeHTML(email)} | ${escapeHTML(phone)}</p>
      <h2>PROFESSIONAL SUMMARY</h2>
      <p>${escapeHTML(summary)}</p>
      <h2>TECHNICAL SKILLS</h2>
      <p>${escapeHTML(skills)}</p>
      <h2>EDUCATION</h2>
      <p>Degree / University / Graduation Year</p>
      <h2>PROJECTS</h2>
      <p>Project Name – Add your project description and technologies used.</p>
      <h2>EXPERIENCE</h2>
      <p>Fresher / Add your professional experience here.</p>
      <h2>CERTIFICATIONS</h2>
      <p>Add relevant certifications.</p>
    </body>
    </html>
  `;

  const downloadPDF = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow pop-ups to download your resume.");
      return;
    }

    printWindow.document.write(resumeHTML());
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };
  };

  const downloadDOCX = async () => {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            text: candidateName,
            heading: HeadingLevel.TITLE
          }),
          new Paragraph(`${email} | ${phone}`),
          new Paragraph({ text: "PROFESSIONAL SUMMARY", heading: HeadingLevel.HEADING_1 }),
          new Paragraph(summary),
          new Paragraph({ text: "TECHNICAL SKILLS", heading: HeadingLevel.HEADING_1 }),
          new Paragraph(skills),
          new Paragraph({ text: "EDUCATION", heading: HeadingLevel.HEADING_1 }),
          new Paragraph("Degree / University / Graduation Year"),
          new Paragraph({ text: "PROJECTS", heading: HeadingLevel.HEADING_1 }),
          new Paragraph("Project Name – Add your project description and technologies used."),
          new Paragraph({ text: "EXPERIENCE", heading: HeadingLevel.HEADING_1 }),
          new Paragraph("Fresher / Add your professional experience here."),
          new Paragraph({ text: "CERTIFICATIONS", heading: HeadingLevel.HEADING_1 }),
          new Paragraph("Add relevant certifications.")
        ]
      }]
    });

    const blob = await Packer.toBlob(doc);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selected?.name || "Professional"}-Resume.docx`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="resume-section section-wrap" id="resume-services">
      <div className="resume-hero">
        <div className="eyebrow">CAREER DEVELOPMENT</div>
        <h2>Build a resume that <span>stands out.</span></h2>
        <p>
          Explore company-specific resume formats and create a professional,
          ATS-friendly resume for your next opportunity.
        </p>
        <div className="resume-stats">
          <div><strong>{companies.length}+</strong><span>Companies</span></div>
          <div><strong>ATS</strong><span>Friendly formats</span></div>
          <div><strong>2</strong><span>Download formats</span></div>
        </div>
      </div>

      <div className="resume-heading">
        <div>
          <div className="eyebrow">EXPLORE TEMPLATES</div>
          <h2>Company-wise resume templates</h2>
          <p>Choose your target company and customize your resume.</p>
        </div>
      </div>

      <div className="resume-filters">
        <label className="resume-search">
          <Search size={18}/>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies or job roles..."
          />
        </label>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="All">All Job Roles</option>
          {roles.map((item) => <option key={item}>{item}</option>)}
        </select>

        <select value={experience} onChange={(e) => setExperience(e.target.value)}>
          <option value="All">All Experience</option>
          <option value="Fresher">Fresher</option>
          <option value="Experienced">Experienced</option>
        </select>
      </div>

      <div className="resume-company-grid">
        {filteredCompanies.map((company) => (
          <article className="resume-company-card" key={company.name}>
            <div className="resume-company-top">
              <img
                src={`https://www.google.com/s2/favicons?domain=${company.domain}&sz=128`}
                alt={`${company.name} logo`}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span>{company.category}</span>
            </div>
            <h3>{company.name}</h3>
            <p>{company.roles.slice(0, 2).join(" · ")}</p>
            <div className="resume-card-bottom">
              <span><FileText size={14}/> ATS-friendly format</span>
              <button onClick={() => setSelected(company)}>
                View template <ArrowUpRight size={15}/>
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredCompanies.length === 0 && (
        <div className="empty-state">No matching companies found.</div>
      )}

      {selected && (
        <div className="resume-modal-backdrop" onClick={() => setSelected(null)}>
          <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
            <div className="resume-modal-header">
              <div>
                <div className="eyebrow">RESUME BUILDER</div>
                <h2>{selected.name} Resume Template</h2>
                <p>Customize the sample details before downloading.</p>
              </div>
              <button className="resume-close" onClick={() => setSelected(null)}>
                <X/>
              </button>
            </div>

            <div className="resume-modal-body">
              <div className="resume-editor">
                <label>Full name
                  <input value={candidateName} onChange={(e) => setCandidateName(e.target.value)}/>
                </label>
                <label>Email
                  <input value={email} onChange={(e) => setEmail(e.target.value)}/>
                </label>
                <label>Phone
                  <input value={phone} onChange={(e) => setPhone(e.target.value)}/>
                </label>
                <label>Professional summary
                  <textarea value={summary} onChange={(e) => setSummary(e.target.value)}/>
                </label>
                <label>Technical skills
                  <textarea value={skills} onChange={(e) => setSkills(e.target.value)}/>
                </label>
              </div>

              <div className="resume-paper">
                <h2>{candidateName || "Your Name"}</h2>
                <p>{email} | {phone}</p>
                <hr/>
                <h3>PROFESSIONAL SUMMARY</h3>
                <p>{summary}</p>
                <h3>TECHNICAL SKILLS</h3>
                <p>{skills}</p>
                <h3>EDUCATION</h3>
                <p>Degree / University / Graduation Year</p>
                <h3>PROJECTS</h3>
                <p>Project Name – Add your project details.</p>
                <h3>EXPERIENCE</h3>
                <p>Fresher / Add your experience.</p>
                <h3>CERTIFICATIONS</h3>
                <p>Add relevant certifications.</p>
              </div>
            </div>

            <div className="resume-download-actions">
              <button className="button button-secondary" onClick={downloadPDF}>
                <Download size={16}/> Download PDF
              </button>
              <button className="button button-primary" onClick={downloadDOCX}>
                <FileText size={16}/> Download DOCX
              </button>
            </div>
            <p className="resume-disclaimer">
              This is an editable sample format, not an official company template
              or a guarantee of shortlisting. Replace all sample details before applying.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default ResumeServices;
