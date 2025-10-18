import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import './FAQ.css'

interface FAQItem {
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    question: "How does Ai-genda work?",
    answer: "Ai-genda uses advanced artificial intelligence to handle your business communications. Our Ai assistant can answer calls, schedule appointments, send text reminders, and manage your calendar - all automatically. Simply connect your Google Calendar and we'll handle the rest."
  },
  {
    question: "What types of businesses can use Ai-genda?",
    answer: "Ai-genda is perfect for businesses of all sizes - from solo entrepreneurs and small businesses to large enterprises with multiple locations. Our platform serves healthcare providers, salons and spas, law firms, consulting agencies, fitness studios, home services, real estate agents, financial advisors, therapists, contractors, and any business that relies on appointments or customer calls. Whether you're just starting out or managing a large team, Ai-genda scales to meet your needs."
  },
  {
    question: "Do I need any special equipment or software?",
    answer: "No special equipment needed! Ai-genda works with your existing phone number and Google Calendar. You can access your dashboard from any device with a web browser. We handle all the technical infrastructure so you can focus on your business."
  },
  {
    question: "Can I try Ai-genda before committing?",
    answer: "Absolutely! All our plans include a 14-day free trial. This gives you full access to test all features and see how Ai-genda can transform your business communications. If you're not satisfied, you can cancel anytime during the trial period."
  },
  {
    question: "What happens if I exceed my plan limits?",
    answer: "We'll notify you when you're approaching your plan limits. You can easily upgrade to a higher tier at any time to get more calls, messages, and features. There are no overage charges - we'll work with you to find the right plan for your needs."
  },
  {
    question: "How accurate is the Ai scheduling?",
    answer: "Our Ai is highly accurate and continuously learning. It understands natural language, handles complex scheduling requests, and checks your calendar availability in real-time. The Ai can handle multiple appointment types, buffer times, and your specific business rules. You maintain full control and can override any scheduling decisions."
  },
  {
    question: "Is my data secure and private?",
    answer: "Yes, security is our top priority. We use bank-level encryption for all data transmission and storage. Your customer information is never shared with third parties. We're fully compliant with GDPR and HIPAA regulations. All our systems undergo regular security audits."
  },
  {
    question: "Can I customize the Ai's responses?",
    answer: "Yes! You can personalize your Ai assistant with custom greetings, choose the gender of the voice, define appointment types, and configure how the Ai handles different scenarios. The more you use it, the better it adapts to your business needs."
  },
  {
    question: "What if a call requires human intervention?",
    answer: "The Ai is smart enough to recognize when a situation needs human attention. It can seamlessly transfer calls to you or take detailed messages. You can also set specific keywords or scenarios that trigger immediate escalation to your team."
  },
  {
    question: "How does billing work?",
    answer: "We offer simple, transparent monthly pricing with no hidden fees. Choose from our Starter ($99), Professional ($199), or Enterprise ($399) plans. All plans include a 14-day free trial. You can upgrade, downgrade, or cancel anytime. We accept all major credit cards."
  },
  {
    question: "Can I integrate Ai-genda with my existing tools?",
    answer: "Yes! Ai-genda integrates seamlessly with Google Calendar. We're continuously adding more integrations based on customer feedback. Our API also allows for custom integrations if you have specific needs."
  },
  {
    question: "What kind of support do you offer?",
    answer: "We provide email support for all plans, with priority support for Professional and Enterprise customers. Enterprise plans also include a dedicated account manager. Our comprehensive documentation and video tutorials help you get started quickly. Most questions are answered within 24 hours."
  },
  {
    question: "How quickly can I get started?",
    answer: "You can be up and running in minutes! Simply sign up, connect your Google Calendar, and configure your basic settings. Our onboarding wizard guides you through the process step by step. Most customers are accepting their first Ai-handled appointment within 30 minutes."
  },
  {
    question: "Can I use my existing phone number?",
    answer: "Yes! You can forward your existing business number to Ai-genda, or we can provide you with a new dedicated number. The setup process is simple and we provide detailed instructions for all major phone carriers."
  },
  {
    question: "What if I need to cancel or pause my service?",
    answer: "You can cancel anytime with no penalties or fees. Your data remains accessible for 30 days after cancellation. If you need to pause your service temporarily, contact our support team and we'll work out a solution that fits your situation."
  },
  {
    question: "Does Ai-genda work for multiple locations or team members?",
    answer: "Yes! Our Professional and Enterprise plans support multiple calendars, team members, and locations. Each can have custom settings, schedules, and availability. The system intelligently routes appointments based on your configured rules."
  },
  {
    question: "How does the text messaging feature work?",
    answer: "Ai-genda automatically sends appointment confirmations and reminders via text message. You can customize the timing (24 hours before, 1 hour before, etc.) and message content. The system also handles two-way texting, so customers can respond to confirm or reschedule."
  },
  {
    question: "What languages does Ai-genda support?",
    answer: "Ai-genda supports all languages! Our intelligent assistant automatically detects the language your customer is speaking and seamlessly responds in the same language. Whether your customers speak English, Spanish, French, Mandarin, or any other language, Ai-genda adapts instantly to provide a natural conversation experience."
  }
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about Ai-genda</p>
        </div>
        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <ChevronDown className={`faq-icon ${openIndex === index ? 'rotated' : ''}`} />
              </button>
              <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="faq-footer">
          <h3>Still have questions?</h3>
          <p>Can't find the answer you're looking for? Our support team is here to help.</p>
          <a href="/contact" className="btn btn-primary">Contact Support</a>
        </div>
      </div>
    </section>
  )
}

export default FAQ
