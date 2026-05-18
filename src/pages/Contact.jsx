import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log(formData);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="min-h-screen w-full bg-no-repeat bg-cover bg-fixed bg-center relative pt-24 sm:pt-28 md:pt-32 px-4 sm:px-6 md:px-8"
      style={{ backgroundImage: "url('/images/homebg.png')" }}
    >
      {/* Heading */}
      <div className="text-center mb-8 sm:mb-10 md:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600">
          Contact Us
        </h2>
        <p className="text-gray-600 mt-2 text-sm sm:text-base px-4">
          Get in touch with us for any queries or support
        </p>
      </div>

      {/* Contact Info - Mobile responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
        {/* Location */}
        <div className="bg-white/50 backdrop-blur-sm p-4 sm:p-5 md:p-6 rounded-xl shadow hover:shadow-lg transition">
          <h4 className="font-semibold text-base sm:text-lg mb-2 text-orange-800">📍 Location</h4>
          <p className="text-gray-600 text-sm sm:text-base">
            Shree Mahalaxmi Jagdamba Sansthan, Koradi <br />
            Nagpur, Maharashtra - 441111
          </p>
        </div>

        {/* Phone */}
        <div className="bg-white/50 backdrop-blur-sm p-4 sm:p-5 md:p-6 rounded-xl shadow hover:shadow-lg transition">
          <h4 className="font-semibold text-base sm:text-lg mb-2 text-orange-800">📞 Phone</h4>
          <p className="text-gray-600 text-sm sm:text-base">(+91) 960-7979-333</p>
        </div>

        {/* Email */}
        <div className="bg-white/50 backdrop-blur-sm p-4 sm:p-5 md:p-6 rounded-xl shadow hover:shadow-lg transition sm:col-span-2 md:col-span-1">
          <h4 className="font-semibold text-base sm:text-lg mb-2 text-orange-800">✉️ Email</h4>
          <p className="text-gray-600 text-sm sm:text-break">koraditemple@gmail.com</p>
        </div>
      </div>

      {/* Map + Form - Mobile responsive layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
        {/* Map - Adjust height for mobile */}
        <div className="w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[470px] rounded-xl overflow-hidden shadow order-2 lg:order-1">
          <iframe
            title="map"
            src="https://maps.google.com/maps?q=koradi%20temple%20nagpur&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>

        {/* Form - Adjust padding for mobile */}
        <div className="bg-white/50 backdrop-blur-sm p-5 sm:p-6 md:p-7 lg:p-8 rounded-xl shadow mb-6 sm:mb-8 order-1 lg:order-2">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-5 md:mb-6 text-orange-700">
            Send Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Form fields - responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-white/50 backdrop-blur-md p-3 sm:p-4 rounded-xl shadow text-orange-700 placeholder-orange-700 outline-none text-sm sm:text-base"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-white/50 backdrop-blur-md p-3 sm:p-4 rounded-xl shadow text-orange-700 placeholder-orange-700 outline-none text-sm sm:text-base"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="bg-white/50 backdrop-blur-md p-3 sm:p-4 rounded-xl shadow text-orange-700 placeholder-orange-700 outline-none text-sm sm:text-base"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="bg-white/50 backdrop-blur-md p-3 sm:p-4 rounded-xl shadow text-orange-700 placeholder-orange-700 outline-none text-sm sm:text-base"
              />
            </div>

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className="bg-white/50 backdrop-blur-md p-3 sm:p-4 rounded-xl shadow text-orange-700 placeholder-orange-700 outline-none w-full text-sm sm:text-base"
              required
            ></textarea>

            {/* Status messages */}
            {submitStatus === "success" && (
              <p className="text-green-600 text-sm sm:text-base">✓ Message sent successfully!</p>
            )}
            {submitStatus === "error" && (
              <p className="text-red-600 text-sm sm:text-base">✗ Something went wrong!</p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 sm:py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                "Submit"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;