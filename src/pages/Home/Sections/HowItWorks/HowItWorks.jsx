import "./HowItWorks.css";
function HowItWorks() {
  const steps = [
    {
      id: 1,
      number: "01",
      icon: "📝",
      title: "Create a Poll",
      description:
        "Create your own poll by adding a question and multiple answer options.",
    },
    {
      id: 2,
      number: "02",
      icon: "📢",
      title: "Share with Others",
      description:
        "Share your poll with friends and community members to collect votes.",
    },
    {
      id: 3,
      number: "03",
      icon: "📊",
      title: "See Results",
      description:
        "Track live voting results and discover what the community really thinks.",
    },
  ];

  return (
    <section className="how-it-works">
      <div className="how-container">
        {/* Section Heading */}
        <div className="how-heading">
          <span>Simple Process</span>
          <h2>How Pollify Works</h2>
          <p>
            Create, share, and discover opinions in just three simple steps.
          </p>
        </div>

        {/* Steps */}
        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.id}>
              <div className="step-top">
                <span className="step-icon">{step.icon}</span>
                <span className="step-number">{step.number}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default HowItWorks;
