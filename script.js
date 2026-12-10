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
      <p class="packet-note"><a href="#step-5" data-go-step="4">Read additional outreach tips</a>.</p>
      <p class="action">When you finish this step, report back to Ethan to see what's next.</p>
    `,
  },
  {
    eyebrow: "Step 4",
    title: "Make a sponsorship call.",
    lede: "Practice the script, then make the call. If you do not know an answer, ask Ethan instead of guessing.",
    body: `
      <h2 class="call-steps-heading">Call steps</h2>
      <ol class="call-steps">
        <li><strong>Choose a contact.</strong> Ask Ethan for a phone number and company name, or get approval for a company you found.</li>
        <li><strong>Practice.</strong> Read the script and decide what you want to say. Relax, and don't make up answers—ask Ethan if you are unsure.</li>
        <li><strong>Call.</strong> Introduce yourself, explain why you're calling, and ask if they'd consider sponsoring the team.</li>
      </ol>
      <h2 class="call-steps-heading">Call script</h2>
      <pre class="email" id="callTemplate">Hi, this is [Your name], from the Grant High School robotics team. We are a 50-person FIRST Robotics Competition team based in Portland, Oregon. We've been competing since 2011 and teaching students about robotics.

This year, we are wondering if you would be interested in sponsoring us. We are looking for financial or in-kind support and have a sponsorship packet with more information that we can email you if you would like.

If they want the packet: "Great! What email should we send it to?"

If they ask what a sponsorship is: "A sponsorship is a donation. It could be money or tools and materials. Restaurants can also hold dine-in fundraisers where a portion of each order supports the team."

If they say no: "That's alright. Thank you so much for talking with me. Have a good day!"</pre>
      <button class="copy-button" id="copyCallButton" type="button">Copy call script</button>
      <p class="packet-note"><a href="#step-5" data-go-step="4">Read the additional outreach tips</a>.</p>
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

  const copyCallButton = document.querySelector("#copyCallButton");
  if (copyCallButton) {
    copyCallButton.addEventListener("click", copyCallTemplate);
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

async function copyCallTemplate() {
  const template = document.querySelector("#callTemplate");
  const copyButton = document.querySelector("#copyCallButton");
  if (!template || !copyButton) return;

  try {
    await navigator.clipboard.writeText(template.textContent);
    copyButton.textContent = "Copied!";
  } catch {
    copyButton.textContent = "Select the script";
  }

  window.setTimeout(() => {
    copyButton.textContent = "Copy call script";
  }, 1800);
}

backButton.addEventListener("click", () => renderStep(currentStep - 1));
nextButton.addEventListener("click", () => {
  renderStep(currentStep === steps.length - 1 ? 0 : currentStep + 1);
});

const hashMatch = window.location.hash.match(/^#step-(\d+)$/);
renderStep(hashMatch ? Number(hashMatch[1]) - 1 : 0);
