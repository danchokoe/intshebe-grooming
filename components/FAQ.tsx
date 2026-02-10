import React, { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-dark-800 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-dark-700 transition-colors"
      >
        <span className="font-semibold text-white">{question}</span>
        <span className="text-gold-500 text-xl">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="px-6 py-4 text-gray-400 border-t border-dark-700">
          {answer}
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "What makes Intshebe products different from other beard oils?",
      answer: "Intshebe products are specifically formulated for African hair textures using premium natural ingredients like Argan, Jojoba, and African essential oils. We use no fillers or synthetic additives, ensuring pure, potent grooming essentials that deliver real results."
    },
    {
      question: "How often should I use beard oil?",
      answer: "For best results, apply beard oil daily after showering when your beard is slightly damp. This helps lock in moisture and keeps your beard soft, manageable, and healthy-looking throughout the day."
    },
    {
      question: "Will beard oil make my beard grow faster?",
      answer: "While beard oil doesn't directly speed up hair growth, it creates optimal conditions for healthy growth by nourishing the skin beneath your beard, reducing irritation, and preventing breakage. Consistent use supports your beard's natural growth cycle."
    },
    {
      question: "How much product should I use?",
      answer: "Start with 3-5 drops for short beards, 5-8 drops for medium beards, and 8-12 drops for longer beards. You can adjust based on your beard's thickness and length. Remember, a little goes a long way!"
    },
    {
      question: "Are your products suitable for sensitive skin?",
      answer: "Yes! Our products are made with natural, skin-friendly ingredients. However, we recommend doing a patch test if you have very sensitive skin or known allergies. Apply a small amount to your inner wrist and wait 24 hours to check for any reaction."
    },
    {
      question: "Do you ship outside South Africa?",
      answer: "Currently, we ship nationwide across South Africa and to selected SADC countries. Contact our support team for international shipping availability and rates."
    },
    {
      question: "How long will one bottle last?",
      answer: "A 30ml bottle typically lasts 1-2 months with daily use, depending on your beard length and thickness. Our 50ml bottles can last 2-3 months for most users."
    },
    {
      question: "Can women use your products?",
      answer: "Absolutely! While our products are marketed for beards, the natural oils and ingredients are beneficial for all hair types. Many customers use our oils for scalp health, eyebrows, and general skin moisturizing."
    },
    {
      question: "What's the shelf life of your products?",
      answer: "Our products have a shelf life of 12-18 months when stored properly in a cool, dry place away from direct sunlight. Each product has a batch number and expiry date on the label."
    },
    {
      question: "Do you offer wholesale or bulk pricing?",
      answer: "Yes! We offer special pricing for barbershops, salons, and retailers. Contact us at wholesale@intshebe.co.za for more information about our wholesale program."
    },
    {
      question: "Are your products tested on animals?",
      answer: "Never. Intshebe is proudly cruelty-free. We do not test our products on animals at any stage of development or production."
    },
    {
      question: "Can I use beard oil if I have acne-prone skin?",
      answer: "Yes! Our non-comedogenic formula won't clog pores. Jojoba oil, one of our key ingredients, actually helps balance skin's natural oil production. However, ensure you're applying the right amount and massaging it thoroughly into your beard."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard), debit cards, EFT, SnapScan, and Zapper. All transactions are secure and encrypted."
    },
    {
      question: "How do I track my order?",
      answer: "Once your order ships, you'll receive a tracking number via email. You can use this to track your package on our Track Order page or directly on the courier's website."
    },
    {
      question: "What if I'm not satisfied with my purchase?",
      answer: "We offer a 30-day satisfaction guarantee. If you're not happy with your purchase, contact us for a return or exchange. See our Shipping & Returns page for full details."
    }
  ];

  return (
    <div className="min-h-screen bg-dark-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-white mb-4">Frequently Asked Questions</h1>
        <p className="text-gray-400 mb-12">
          Find answers to common questions about our products, shipping, and more.
        </p>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="mt-12 bg-dark-800 p-8 rounded-lg text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">Still Have Questions?</h2>
          <p className="text-gray-400 mb-6">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <a 
            href="mailto:support@intshebe.co.za"
            className="inline-block bg-gold-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-gold-400 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
