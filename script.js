const steps = [
  {
    eyebrow: "Step 1",
    title: "Find a company or person to sponsor us.",
    lede: "Start with a connection. You can find a new lead or ask for help identifying one.",
    body: `<p class="action">Ask Ethan for a sponsor!</p>`,
  },
  {
    eyebrow: "Step 2",
    title: "Research them before you email.",
    lede: "This is why these emails work. Spend a few minutes learning what matters to them.",
    body: `
      <ul class="checklist">
        <li>What does their company actually do?</li>
        <li>What projects are they proud of?</li>
        <li>What's their personal background? Check LinkedIn.</li>
        <li>How does your event connect to their values?</li>
      </ul>
    `,
  },
  {
    eyebrow: "Step 3",
    title: "Use this email template.",
    lede: "Replace every bracketed detail with something specific and personal.",
    body: `
      <pre class="email" id="emailTemplate">Hi [Name],

My name is [your name], and I am a high school student from Portland, Oregon. I'm part of FIRST Robotics Team 3636. We are a registered 501(c)(3) charity organization.

We have heard great things about [Company Name]. [Add specific research here—mention products, initiatives, or things you genuinely admire. Be detailed and personal.]

We are looking for sponsors and need help participating in the FIRST Robotics Competition. Would [Company] like to support us through a financial donation or raw materials?

Our team and subteams give us a community to belong to, and I want future students to have the chance to experience it too.

I'd love to send you more information and schedule a call. I am available next Tuesday afternoon on [date]. Let me know if another time works for you.

Thanks and warm regards,
[Your Name]

P.S. If you are the wrong person to reach out to, please direct me to the appropriate person.</pre>
      <button class="copy-button" id="copyButton" type="button">Copy email</button>
      <p class="packet-note">Ask Ethan if you need to include the <a href="https://docs.google.com/document/d/1NlX8s9NCuroZgcrCJ6rTBGrAQN5hp6aZUWMbwR0hqGk/edit?tab=t.0" target="_blank" rel="noreferrer">sponsorship packet</a>. If so, download it as a PDF and attach it. CC <a href="mailto:3636businessteam@gmail.com">3636businessteam@gmail.com</a>.</p>
      <p class="packet-note"><a href="#step-4" data-go-step="3">Read additional outreach tips</a>.</p>
      <p class="action">When you finish this step, report back to Ethan to see what's next.</p>
    `,
  },
  {
    eyebrow: "Additional info",
    title: "More outreach tips.",
    lede: "Use these details to find leads, follow up, and improve your email.",
    body: `
      <div class="extra-section">
        <h2>Find sponsors</h2>
        <p>Search for <strong>frc "sponsorship"</strong>. Target companies you know and local businesses. Do not spam CEOs.</p>
      </div>
      <div class="extra-section">
        <h2>Follow up</h2>
        <p>Send the first email, follow up 5 days later, again 4–5 days later, and one final time 2–3 weeks later. Then stop.</p>
      </div>
      <div class="extra-section">
        <h2>Ask for an email review</h2>
        <p>Research a real company, write your draft, and email <a href="mailto:3636businessteam@gmail.com">3636businessteam@gmail.com</a> with the subject "Email Review - [Company Name]", your draft, and a few sentences about your research.</p>
      </div>
      <div class="extra-section">
        <h2>Do not</h2>
        <p>Do not use general support addresses, send LinkedIn messages, be generic, lie, follow up more than three times, or try to sound older. Being a teenager is an advantage.</p>
      </div>
      <p class="action">When you finish this step, report back to Ethan to see what's next.</p>
    `,
  },
];

const stepContent = document.querySelector("#stepContent");
const stepCount = document.querySelector("#stepCount");
const backButton = document.querySelector("#backButton");
const nextButton = document.querySelector("#nextButton");
let currentStep = 0;

function renderStep(index) {
  currentStep = Math.max(0, Math.min(index, steps.length - 1));
  const step = steps[currentStep];

  stepContent.innerHTML = `
    <p class="eyebrow">${step.eyebrow}</p>
    <h1>${step.title}</h1>
    <p class="lede">${step.lede}</p>
    ${step.body}
  `;

  stepCount.textContent = `Step ${currentStep + 1} of ${steps.length}`;
  backButton.disabled = currentStep === 0;
  nextButton.textContent = currentStep === steps.length - 1 ? "Start over" : "Next";
  history.replaceState(null, "", `#step-${currentStep + 1}`);
  stepContent.scrollTop = 0;

  const copyButton = document.querySelector("#copyButton");
  if (copyButton) {
    copyButton.addEventListener("click", copyTemplate);
  }

  document.querySelectorAll("[data-go-step]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      renderStep(Number(link.dataset.goStep));
    });
  });
}

async function copyTemplate() {
  const template = document.querySelector("#emailTemplate");
  const copyButton = document.querySelector("#copyButton");
  if (!template || !copyButton) return;

  try {
    await navigator.clipboard.writeText(template.textContent);
    copyButton.textContent = "Copied!";
  } catch {
    copyButton.textContent = "Select the email";
  }

  window.setTimeout(() => {
    copyButton.textContent = "Copy email";
  }, 1800);
}

backButton.addEventListener("click", () => renderStep(currentStep - 1));
nextButton.addEventListener("click", () => {
  renderStep(currentStep === steps.length - 1 ? 0 : currentStep + 1);
});

const hashMatch = window.location.hash.match(/^#step-(\d+)$/);
renderStep(hashMatch ? Number(hashMatch[1]) - 1 : 0);
