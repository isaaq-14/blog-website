export default function Contact() {
  return (
    <div className="container contact-wrapper">
      <div className="contact-content">
        <h1 className="hero-title" style={{ marginBottom: '2rem' }}>Contact Me</h1>
        
        <form action="https://formspree.io/f/mzdwjbak" method="POST" className="contact-form">
          <label className="form-label">
            Name:
            <input type="text" name="name" required className="form-input" />
          </label>
          
          <label className="form-label">
            Email:
            <input type="email" name="email" required className="form-input" />
          </label>
          
          <label className="form-label">
            Message:
            <textarea name="message" required rows="5" className="form-input" style={{ resize: 'vertical' }}></textarea>
          </label>
          
          <input type="text" name="_gotcha" style={{ display: 'none' }} />
          
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}