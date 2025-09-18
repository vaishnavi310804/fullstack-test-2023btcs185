import React from 'react'

const Faq = () => {
    const faqs = [
         {
    question: "What courses are available on LearnHub?",
    answer: "We offer a wide range of courses including programming, design, marketing, and personal development."
  },
  {
    question: "Can I learn at my own pace?",
    answer: "Yes! All our courses are self-paced, so you can learn whenever and wherever you want."
  },
  {
    question: "Do you provide certificates?",
    answer: "Yes, after completing a course, you will receive a certificate of completion."
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept credit/debit cards, PayPal, and other major online payment methods."
  }
];

  return (
    <div className='bg-gray-100 py-10'>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="px-6 py-4 cursor-pointer flex justify-between items-center font-medium text-gray-800 list-none">
                {faq.question}
              </div>
              <div className="px-6 py-4 text-gray-600 border-t border-gray-200">
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Faq
