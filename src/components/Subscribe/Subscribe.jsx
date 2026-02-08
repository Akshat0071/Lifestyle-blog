import React, { useState } from 'react';

const Subscribe = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setEmail('');
      setMessage('');

      // Reset success message after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    }, 1000);
  };

  return (
    <section className="py-5xl bg-background">
      <div className="max-w-[600px] mx-auto px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-normal text-primary mb-3xl text-center">Subscribe</h2>

        {isSuccess ? (
          <div className="bg-primary/10 border border-primary rounded-md p-xl text-center">
            <p className="font-primary text-base text-primary m-0">Thank you for subscribing!</p>
          </div>
        ) : (
          <form className="space-y-xl" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-sm">
              <label htmlFor="email" className="font-primary text-sm text-text-secondary">Your e-mail:</label>
              <input
                type="email"
                id="email"
                className="w-full px-lg py-md font-primary text-base text-text-primary bg-white border border-border rounded-sm transition-all duration-fast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="address@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-sm">
              <label htmlFor="message" className="font-primary text-sm text-text-secondary">Message:</label>
              <textarea
                id="message"
                className="w-full px-lg py-md font-primary text-base text-text-primary bg-white border border-border rounded-sm resize-y transition-all duration-fast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Enter your message here"
                rows="6"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full py-md px-xl font-primary text-sm font-medium text-white bg-primary rounded-sm transition-all duration-fast hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'SENDING...' : 'SEND'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Subscribe;
