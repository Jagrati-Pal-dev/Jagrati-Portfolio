import Arrow from "./Arrow";
import SectionTitle from "./SectionTitle";

export default function ContactSection() {
  const handleContact = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const subject = data.get("subject");
    const body = [
      "Hello Jagrati,",
      "",
      data.get("message"),
      "",
      `From: ${data.get("name")}`,
      `Reply email: ${data.get("email")}`,
    ].join("\n");

    const composeUrl = new URL("https://mail.google.com/mail/");
    composeUrl.search = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: "jagratipal91@gmail.com",
      su: String(subject),
      body,
    }).toString();

    window.open(composeUrl.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionTitle
          number="05"
          label="Let's connect"
          title="Have something in mind?"
          description="Let's connect about development, learning opportunities, or ideas worth exploring."
        />

        <div className="contact-panel">
          <div className="contact-copy">
            <span className="contact-eyebrow">Open to conversations</span>
            <h3>Every good project starts somewhere.</h3>
            <p>
              I'm interested in meeting fellow developers, exploring opportunities
              to learn, and working on ideas that make technology useful.
            </p>

            <a className="contact-item" href="mailto:jagratipal91@gmail.com">
              <span className="contact-icon">@</span>
              <span>
                <small>Email me</small>
                <strong>jagratipal91@gmail.com</strong>
              </span>
            </a>

            <a
              className="contact-item"
              href="https://www.linkedin.com/in/jagrati-pal-17233b378/?skipRedirect=true"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon">in</span>
              <span>
                <small>Professional network</small>
                <strong>Connect on LinkedIn ↗</strong>
              </span>
            </a>

            <a
              className="contact-item"
              href="https://github.com/Jagrati-Pal-dev"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon">⌘</span>
              <span>
                <small>Code & projects</small>
                <strong>Explore GitHub ↗</strong>
              </span>
            </a>
          </div>

          <form className="contact-form" onSubmit={handleContact}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What would you like to discuss?"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="message">Your message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write a few lines..."
                required
              />
            </div>

            <button className="button button-dark" type="submit">
              Prepare email <Arrow diagonal />
            </button>

            <p className="form-note">
              This opens a prefilled Gmail draft in a new tab. You need to be
              signed in to Gmail to send it; the form doesn't send or store messages.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}